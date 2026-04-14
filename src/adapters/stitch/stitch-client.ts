import { Stitch, StitchToolClient } from "@google/stitch-sdk";
import { readFile } from "node:fs/promises";
import path from "node:path";

export interface StitchAuthConfig {
  accessToken?: string;
  projectId?: string;
  apiKey?: string;
}

export interface StitchGenerateOptions {
  title: string;
  prompt: string;
  deviceType?: "MOBILE" | "DESKTOP" | "TABLET" | "AGNOSTIC";
}

export interface StitchScreenResult {
  provider: "stitch";
  projectId: string;
  screenId: string;
  htmlUrl: string;
  imageUrl: string;
  title: string;
  prompt: string;
  deviceType: string;
}

type OAuthCreds = {
  access_token?: string;
};

const DEFAULT_STITCH_BASE_URL = "https://stitch.googleapis.com/mcp";
const DEFAULT_GEMINI_OAUTH_PATH = path.join(process.env.HOME ?? "", ".gemini", "oauth_creds.json");

export async function loadDefaultStitchAuth(): Promise<StitchAuthConfig> {
  const apiKey = process.env.STITCH_API_KEY;
  if (apiKey) {
    return {
      apiKey,
      projectId: process.env.GOOGLE_CLOUD_PROJECT
    };
  }

  const accessToken = process.env.STITCH_ACCESS_TOKEN;
  const projectId = process.env.GOOGLE_CLOUD_PROJECT;
  if (accessToken && projectId) {
    return {
      accessToken,
      projectId
    };
  }

  const raw = await readFile(DEFAULT_GEMINI_OAUTH_PATH, "utf8");
  const creds = JSON.parse(raw) as OAuthCreds;
  if (!creds.access_token) {
    throw new Error("未找到可用的 Google access token，请先登录 Gemini 或配置 STITCH_API_KEY。");
  }

  return {
    accessToken: creds.access_token
  };
}

export async function listGoogleCloudProjects(accessToken: string): Promise<string[]> {
  const res = await fetch("https://cloudresourcemanager.googleapis.com/v1/projects", {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!res.ok) {
    throw new Error(`获取 Cloud project 失败: HTTP ${res.status}`);
  }

  const payload = (await res.json()) as { projects?: Array<{ projectId?: string; lifecycleState?: string }> };
  return (payload.projects ?? [])
    .filter((project) => project.lifecycleState === "ACTIVE" && typeof project.projectId === "string")
    .map((project) => project.projectId as string);
}

export async function ensureStitchApiEnabled(accessToken: string, projectId: string): Promise<void> {
  const enableRes = await fetch(`https://serviceusage.googleapis.com/v1/projects/${projectId}/services/stitch.googleapis.com:enable`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: "{}"
  });

  if (!enableRes.ok) {
    const text = await enableRes.text();
    if (enableRes.status === 401 && text.includes("ACCESS_TOKEN_TYPE_UNSUPPORTED")) {
      return;
    }
    throw new Error(`启用 Stitch API 失败: HTTP ${enableRes.status} ${text}`);
  }

  const operation = (await enableRes.json()) as { name?: string };
  if (!operation.name || operation.name === "DONE_OPERATION") {
    return;
  }

  for (let attempt = 0; attempt < 15; attempt += 1) {
    const opRes = await fetch(`https://serviceusage.googleapis.com/v1/${operation.name}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    if (!opRes.ok) {
      const text = await opRes.text();
      if (opRes.status === 400 && text.includes("DONE_OPERATION")) {
        return;
      }
      throw new Error(`查询 Stitch API 启用状态失败: HTTP ${opRes.status} ${text}`);
    }

    const payload = (await opRes.json()) as { done?: boolean; error?: { message?: string } };
    if (payload.error?.message) {
      throw new Error(`启用 Stitch API 失败: ${payload.error.message}`);
    }
    if (payload.done) {
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  throw new Error("等待 Stitch API 启用超时。");
}

export class StitchClient {
  constructor(private readonly auth: StitchAuthConfig) {}

  async resolveProjectId(explicitProjectId?: string): Promise<string> {
    if (explicitProjectId) {
      return explicitProjectId;
    }

    if (this.auth.projectId) {
      return this.auth.projectId;
    }

    if (!this.auth.accessToken) {
      throw new Error("缺少 Google Cloud project，请通过 --project 指定，或配置 GOOGLE_CLOUD_PROJECT。");
    }

    const projects = await listGoogleCloudProjects(this.auth.accessToken);
    if (projects.length === 0) {
      throw new Error("当前账号下没有可用的 Google Cloud project。");
    }

    const preferred = projects.find((projectId) => projectId.startsWith("gen-lang-client-"));
    return preferred ?? projects[0]!;
  }

  private createToolClient(projectId: string): StitchToolClient {
    return new StitchToolClient({
      apiKey: this.auth.apiKey,
      accessToken: this.auth.accessToken,
      projectId,
      baseUrl: DEFAULT_STITCH_BASE_URL,
      timeout: 300_000
    });
  }

  async generateScreen(options: StitchGenerateOptions, explicitProjectId?: string): Promise<StitchScreenResult> {
    const projectId = await this.resolveProjectId(explicitProjectId);

    if (this.auth.accessToken) {
      await ensureStitchApiEnabled(this.auth.accessToken, projectId);
    }

    const toolClient = this.createToolClient(projectId);
    const stitch = new Stitch(toolClient);

    try {
      const project = await stitch.createProject(options.title);
      const screen = await project.generate(options.prompt, options.deviceType ?? "MOBILE");

      return {
        provider: "stitch",
        projectId: project.projectId,
        screenId: screen.screenId,
        htmlUrl: await screen.getHtml(),
        imageUrl: await screen.getImage(),
        title: options.title,
        prompt: options.prompt,
        deviceType: options.deviceType ?? "MOBILE"
      };
    } finally {
      await toolClient.close().catch(() => undefined);
    }
  }
}
