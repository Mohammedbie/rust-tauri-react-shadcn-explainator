import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Dialog } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { DialogContent_ } from "./step-renderer";
import { renderStep } from "./step-renderer";
import { assets } from "./dtos/assets";
import type { ExplainerStep } from "./dtos/types";

export function RustExplainer() {
  const [steps, setSteps] = useState<ExplainerStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadSteps() {
      try {
        const stepsData = await invoke<ExplainerStep[]>("get_explainer_steps");
        setSteps(stepsData);
        setIsLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load explainer steps"
        );
        setIsLoading(false);
      }
    }
    loadSteps();
  }, []);

  if (isLoading) {
    return (
      <main className="explainer-shell flex items-center justify-center">
        <Spinner className="size-8" />
      </main>
    );
  }
  if (error) return <main className="explainer-shell">Error: {error}</main>;
  if (steps.length === 0) return <main className="explainer-shell">No steps</main>;

  const step = steps[currentStep];
  const { trigger } = renderStep(step, currentStep, assets);

  return (
    <main className="explainer-shell">
      <Dialog
        key={currentStep}
        onOpenChange={(open) => {
          if (!open) setCurrentStep((current) => (current + 1) % steps.length);
        }}
      >
        {trigger}
        <DialogContent_ step={step} />
      </Dialog>
    </main>
  );
}

