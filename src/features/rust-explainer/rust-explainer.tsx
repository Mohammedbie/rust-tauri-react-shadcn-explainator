import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";

import {
  MultipleChoiceQuiz,
  type MultipleChoiceQuizStep,
} from "./multiple-choice-quiz";
import {
  NormalQuiz,
  type NormalQuizStep,
} from "./normal-quiz";
import rustImage from "@/assets/rambo-firing.gif";
import ownershipImage from "@/assets/shotten-man.gif";
import borrowingImage from "@/assets/key-handover.gif";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ExplainerStepDoor = {
  type: "door";
  detail_title: string;
  detail_description: string;
};

type ExplainerStepCard = {
  type: "card";
  image: string;
  image_alt: string;
  title: string;
  description: string;
  detail_title: string;
  detail_description: string;
};

type ExplainerStep =
  | ExplainerStepDoor
  | ExplainerStepCard
  | NormalQuizStep
  | MultipleChoiceQuizStep;

// Map image file names to imports
const imageMap: Record<string, string> = {
  "rambo-firing.gif": rustImage,
  "shotten-man.gif": ownershipImage,
  "key-handover.gif": borrowingImage,
};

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
    return <main className="explainer-shell">Loading...</main>;
  }

  if (error) {
    return <main className="explainer-shell">Error: {error}</main>;
  }

  if (steps.length === 0) {
    return <main className="explainer-shell">No steps available</main>;
  }

  const step = steps[currentStep];

  function showNextStep() {
    setCurrentStep((current) => (current + 1) % steps.length);
  }

  return (
    <main className="explainer-shell">
      <Dialog
        key={currentStep}
        onOpenChange={(open) => {
          if (!open) showNextStep();
        }}
      >
        {step.type === "door" ? (
          <DialogTrigger render={<Button className="center-button" />}>
            α
          </DialogTrigger>
        ) : step.type === "card" ? (
          <Card className="w-[min(90vw,32rem)]">
            <img
              src={imageMap[step.image]}
              alt={step.image_alt}
              className="max-h-[60vh] w-full object-contain"
            />
            <CardHeader>
              <CardTitle>{step.title}</CardTitle>
              <CardDescription>{step.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <DialogTrigger render={<Button />}>Next</DialogTrigger>
            </CardFooter>
          </Card>
        ) : step.type === "quiz" ? (
          <NormalQuiz
            step={step}
            stepIndex={currentStep}
            next={
              <DialogTrigger render={<Button className="w-full" />}>
                Next
              </DialogTrigger>
            }
          />
        ) : (
          <MultipleChoiceQuiz
            step={step}
            stepIndex={currentStep}
            next={
              <DialogTrigger render={<Button className="w-full" />}>
                Next
              </DialogTrigger>
            }
          />
        )}
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{step.detail_title}</DialogTitle>
            <DialogDescription>{step.detail_description}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </main>
  );
}

