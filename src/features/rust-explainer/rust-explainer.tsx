import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";

import { validateQuizAnswer } from "./rust-explainer-validation";
import {
  MultipleChoiceQuiz,
  type MultipleChoiceQuizStep,
} from "./multiple-choice-quiz";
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
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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

type ExplainerStepQuiz = {
  type: "quiz";
  question: string;
  correct_answer: string;
  correct_message: string;
  incorrect_message: string;
  detail_title: string;
  detail_description: string;
};

type ExplainerStep =
  | ExplainerStepDoor
  | ExplainerStepCard
  | ExplainerStepQuiz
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
  const [quizInput, setQuizInput] = useState("");
  const [quizFeedback, setQuizFeedback] = useState<{
    message: string;
    isCorrect: boolean;
    isValid: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    setQuizInput("");
    setQuizFeedback(null);
  }

  async function handleQuizSubmit() {
    if (step.type !== "quiz") return;

    setIsSubmitting(true);
    try {
      const response = await validateQuizAnswer(currentStep, quizInput);

      setQuizFeedback({
        message: response.message,
        isCorrect: response.is_correct ?? false,
        isValid: response.is_valid,
      });
    } catch (err) {
      setQuizFeedback({
        message: `Error validating answer. Please try again. ${err instanceof Error ? err.message : err}`,
        isCorrect: false,
        isValid: false,
      });
    } finally {
      setIsSubmitting(false);
    }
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
        ) : step.type === "multiple_choice_quiz" ? (
          <MultipleChoiceQuiz
            step={step}
            stepIndex={currentStep}
            next={
              <DialogTrigger render={<Button className="w-full" />}>
                Next
              </DialogTrigger>
            }
          />
        ) : (
          <Card className="w-[min(90vw,32rem)]">
            <CardHeader>
              <CardTitle>{step.question}</CardTitle>
            </CardHeader>
            <div className="px-6 space-y-4">
              <Input
                placeholder="Yes or No"
                value={quizInput}
                onChange={(e) => setQuizInput(e.target.value)}
                onKeyPress={(e) => {
                  if (
                    e.key === "Enter" &&
                    !quizFeedback?.isValid &&
                    !isSubmitting
                  ) {
                    handleQuizSubmit();
                  }
                }}
                disabled={quizFeedback?.isValid}
              />
              {!quizFeedback?.isValid && (
                <Button
                  onClick={handleQuizSubmit}
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Validating..." : "Submit"}
                </Button>
              )}
              {quizFeedback && (
                <>
                  <Alert
                    variant={
                      quizFeedback.isValid && quizFeedback.isCorrect
                        ? "default"
                        : "destructive"
                    }
                  >
                    <AlertTitle>
                      {quizFeedback.isValid && quizFeedback.isCorrect
                        ? "✓"
                        : "✗"}
                    </AlertTitle>
                    <AlertDescription>{quizFeedback.message}</AlertDescription>
                  </Alert>
                  {quizFeedback.isValid && (
                    <DialogTrigger render={<Button className="w-full" />}>
                      Next
                    </DialogTrigger>
                  )}
                  {!quizFeedback.isValid && (
                    <Button
                      onClick={() => {
                        setQuizFeedback(null);
                        setQuizInput("");
                      }}
                      className="w-full"
                      variant="outline"
                    >
                      Try Again
                    </Button>
                  )}
                </>
              )}
            </div>
          </Card>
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

