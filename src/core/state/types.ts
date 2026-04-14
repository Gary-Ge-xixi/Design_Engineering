export type RunStatus = "pending" | "running" | "completed" | "failed";

export interface RunState {
  runId: string;
  status: RunStatus;
  currentStep?: string;
  completedSteps: string[];
  createdNodeIds: string[];
  mutatedNodeIds: string[];
  lastValidation?: Record<string, unknown>;
  lastError?: string;
}
