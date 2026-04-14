export interface SemanticMapping {
  semanticRole: string;
  component: string;
  variant?: string;
  textSlots?: Record<string, string>;
}

export interface AssetMapping {
  component: string;
  componentSetKey?: string;
  componentKey?: string;
  sourcePage?: string;
  sourceName?: string;
  instanceStrategy?: "instance" | "component_set" | "fallback";
  matchHint?: string;
  defaultVariant?: string;
  styleKeys?: string[];
  variableKeys?: string[];
}

export interface MappingDocument {
  designSystem: string;
  platform: string;
  semanticMappings: Record<string, SemanticMapping>;
  assetMappings: Record<string, AssetMapping>;
}

export interface ResolvedMappingResult {
  semanticRole: string;
  component: string;
  variant?: string;
  textSlots: Record<string, string>;
  asset?: AssetMapping;
  warnings: string[];
  fallbacks: string[];
}
