import path from "node:path";
import { writeTextFile } from "../../utils/fs.js";
import type { RegistrySnapshot } from "./types.js";

export interface SavedRegistrySnapshot {
  path: string;
  snapshot: RegistrySnapshot;
}

export async function saveRegistrySnapshot(snapshot: RegistrySnapshot): Promise<SavedRegistrySnapshot> {
  const fileName = `${snapshot.fileKey}-${snapshot.scannedAt.replaceAll(":", "-")}.json`;
  const outputPath = path.join(process.cwd(), "runs", "registry", fileName);

  await writeTextFile(outputPath, JSON.stringify(snapshot, null, 2));

  return {
    path: outputPath,
    snapshot
  };
}
