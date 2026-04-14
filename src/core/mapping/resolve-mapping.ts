import type { MappingDocument, ResolvedMappingResult } from "./types.js";

export interface ResolveMappingInput {
  semanticRole: string;
  mapping: MappingDocument;
}

export async function resolveMapping(input: ResolveMappingInput): Promise<ResolvedMappingResult> {
  const { semanticRole, mapping } = input;
  const semantic = mapping.semanticMappings[semanticRole];

  if (!semantic) {
    throw new Error(`Missing semantic mapping for role: ${semanticRole}`);
  }

  const asset = mapping.assetMappings[semantic.component];
  const warnings: string[] = [];
  const fallbacks: string[] = [];

  if (!asset) {
    warnings.push(`No asset mapping found for component: ${semantic.component}`);
  }

  if (!semantic.variant && asset?.defaultVariant) {
    fallbacks.push(`Using asset default variant for ${semantic.component}`);
  }

  return {
    semanticRole,
    component: semantic.component,
    variant: semantic.variant ?? asset?.defaultVariant,
    textSlots: semantic.textSlots ?? {},
    asset,
    warnings,
    fallbacks
  };
}
