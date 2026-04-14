import type { RegistryAdapter } from "../../adapters/figma/registry-adapter.js";
import { saveRegistrySnapshot } from "./registry-store.js";

export async function scanRegistry(fileKey: string, adapter: RegistryAdapter) {
  const snapshot = await adapter.scan(fileKey);
  return saveRegistrySnapshot(snapshot);
}
