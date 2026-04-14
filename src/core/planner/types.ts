export interface ViewportContract {
  width: number;
  minHeight: number;
  paddingX: number;
  flow: "vertical";
  safeTop: number;
  safeBottom: number;
}

export interface PageContract {
  contentWidth: number;
  sectionGap: number;
  sectionStack: "single_column";
  disallowHorizontalOverflow: boolean;
  bottomNavigation: "pinned";
}

export type PlanStepType =
  | "create_wrapper"
  | "create_section"
  | "validate_structure"
  | "validate_visual";

export interface PlanStep {
  id: string;
  type: PlanStepType;
  sectionId?: string;
  component?: string;
  viewport?: ViewportContract;
  pageContract?: PageContract;
  checkpoint: boolean;
}

export interface ExecutionPlan {
  runId: string;
  specRef?: string;
  designRef?: string;
  mappingRef?: string;
  steps: PlanStep[];
  checkpoints: string[];
}
