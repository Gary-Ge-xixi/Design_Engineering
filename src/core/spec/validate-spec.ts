import { specDocumentSchema, type SpecDocumentInput } from "../../schemas/spec-schema.js";
import type { SpecDocument } from "./types.js";

export function validateSpec(input: SpecDocumentInput): SpecDocument {
  const result = specDocumentSchema.safeParse(input);
  if (result.success) {
    return result.data;
  }

  const details = result.error.issues
    .map((issue) => `${issue.path.join(".") || "<root>"}: ${issue.message}`)
    .join("; ");

  throw new Error(`Invalid spec document: ${details}`);
}
