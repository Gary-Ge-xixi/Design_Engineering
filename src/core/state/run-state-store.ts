import path from "node:path";
import { readTextFile, writeTextFile } from "../../utils/fs.js";
import type { RunState } from "./types.js";

function runStatePath(runId: string): string {
  return path.join(process.cwd(), "runs", `${runId}.json`);
}

export async function saveRunState(state: RunState): Promise<string> {
  const filePath = runStatePath(state.runId);
  await writeTextFile(filePath, JSON.stringify(state, null, 2));
  return filePath;
}

export async function loadRunState(runId: string): Promise<RunState | null> {
  try {
    const content = await readTextFile(runStatePath(runId));
    return JSON.parse(content) as RunState;
  } catch {
    return null;
  }
}
