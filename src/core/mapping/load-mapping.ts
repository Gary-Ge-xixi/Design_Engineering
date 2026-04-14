import path from "node:path";
import { readTextFile } from "../../utils/fs.js";
import type { MappingDocument } from "./types.js";

export async function loadMapping(filePath: string): Promise<MappingDocument> {
  const absolutePath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
  const content = await readTextFile(absolutePath);
  return JSON.parse(content) as MappingDocument;
}
