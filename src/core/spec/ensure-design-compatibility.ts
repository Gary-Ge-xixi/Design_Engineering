import type { DesignGuidance } from "./load-design-guidance.js";
import type { SpecDocument } from "./types.js";

export function ensureDesignCompatibility(spec: SpecDocument, design: DesignGuidance): void {
  if (spec.designSystem !== design.designSystem) {
    throw new Error(`DESIGN.md designSystem mismatch: spec=${spec.designSystem}, design=${design.designSystem}`);
  }

  if (spec.platform !== design.platform) {
    throw new Error(`DESIGN.md platform mismatch: spec=${spec.platform}, design=${design.platform}`);
  }
}
