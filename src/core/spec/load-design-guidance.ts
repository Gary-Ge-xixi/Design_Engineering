import matter from "gray-matter";
import YAML from "yaml";
import { z } from "zod";
import { readTextFile } from "../../utils/fs.js";

const pageContractSchema = z.object({
  contentWidth: z.number().int().positive(),
  sectionGap: z.number().int().positive(),
  sectionStack: z.enum(["single_column"]),
  disallowHorizontalOverflow: z.boolean(),
  bottomNavigation: z.enum(["pinned"])
});

const designGuidanceSchema = z.object({
  designSystem: z.string().min(1),
  platform: z.enum(["mobile", "web"]),
  pageContract: pageContractSchema
});

export type DesignGuidance = z.infer<typeof designGuidanceSchema>;

function extractYamlBlock(content: string, sectionLabel: string): Record<string, unknown> {
  const pattern = new RegExp(`##\\s+${sectionLabel}\\s*([\\s\\S]*?)(?=\\n##\\s|\\s*$)`, "i");
  const match = content.match(pattern);

  if (!match) {
    throw new Error(`Missing ## ${sectionLabel} section`);
  }

  const yamlMatch = match[1].match(/```ya?ml\s*([\s\S]*?)```/i);
  if (!yamlMatch) {
    throw new Error(`Missing YAML block for ## ${sectionLabel}`);
  }

  const parsed = YAML.parse(yamlMatch[1]);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Invalid YAML block for ## ${sectionLabel}`);
  }

  return parsed as Record<string, unknown>;
}

export async function loadDesignGuidance(filePath: string): Promise<DesignGuidance> {
  const source = await readTextFile(filePath);
  const parsed = matter(source);
  const frontmatter = parsed.data as Record<string, unknown>;
  const pageContract = extractYamlBlock(parsed.content, "Page Contract");

  const result = designGuidanceSchema.safeParse({
    designSystem: String(frontmatter.designSystem),
    platform: frontmatter.platform,
    pageContract
  });

  if (result.success) {
    return result.data;
  }

  const details = result.error.issues
    .map((issue) => `${issue.path.join(".") || "<root>"}: ${issue.message}`)
    .join("; ");

  throw new Error(`Invalid design guidance: ${details}`);
}
