import { invoke } from "@tauri-apps/api/core";
import type { ComparisonData, ExplainerStep } from "../types";

export function getExplainerSteps(): Promise<ExplainerStep[]> {
  return invoke<ExplainerStep[]>("get_explainer_steps");
}

export function getComparisonData(): Promise<ComparisonData> {
  return invoke<ComparisonData>("get_comparison_data");
}
