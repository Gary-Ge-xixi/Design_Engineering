import type { ExecutionPlan, PlanStep } from "./types.js";

export interface BuildPlanInput {
  runId?: string;
  viewport: {
    width: number;
    minHeight: number;
    paddingX: number;
    flow: "vertical";
    safeTop: number;
    safeBottom: number;
  };
  pageContract?: {
    contentWidth: number;
    sectionGap: number;
    sectionStack: "single_column";
    disallowHorizontalOverflow: boolean;
    bottomNavigation: "pinned";
  };
  sections: Array<{ id: string; component: string }>;
  specRef?: string;
  designRef?: string;
  mappingRef?: string;
}

export async function buildPlan(input: BuildPlanInput): Promise<ExecutionPlan> {
  const steps: PlanStep[] = [
    {
      id: "create-wrapper",
      type: "create_wrapper",
      viewport: input.viewport,
      pageContract: input.pageContract,
      checkpoint: true
    }
  ];

  for (const section of input.sections) {
    steps.push({
      id: `create-${section.id}`,
      type: "create_section",
      sectionId: section.id,
      component: section.component,
      checkpoint: false
    });
    steps.push({
      id: `validate-structure-${section.id}`,
      type: "validate_structure",
      sectionId: section.id,
      checkpoint: true
    });
  }

  steps.push({
    id: "validate-visual-final",
    type: "validate_visual",
    checkpoint: true
  });

  return {
    runId: input.runId ?? `run-${Date.now()}`,
    specRef: input.specRef,
    designRef: input.designRef,
    mappingRef: input.mappingRef,
    steps,
    checkpoints: steps.filter((step) => step.checkpoint).map((step) => step.id)
  };
}
