import { ReactNode } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { NormalQuiz } from "../../components/custom/normal-quiz";
import { MultipleChoiceQuiz } from "../../components/custom/multiple-choice-quiz";
import { ComparisonCard } from "../../components/custom/comparison-card";
import type { ExplainerStep } from "./dtos/types";

export function renderStep(
  step: ExplainerStep,
  currentStep: number,
  imgMap: Record<string, string>
): { trigger: ReactNode } {
  const nextButton = <Button>Next</Button>;

  if (step.type === "door") {
    return {
      trigger: <DialogTrigger render={<Button className="center-button" />}>α</DialogTrigger>,
    };
  }

  if (step.type === "comparison") {
    return {
      trigger: (
        <div className="flex justify-center">
          <ComparisonCard next={<DialogTrigger render={nextButton} />} />
        </div>
      ),
    };
  }

  if (step.type === "card") {
    return {
      trigger: (
        <Card className="w-[min(90vw,32rem)]">
          <img
            src={imgMap[step.image]}
            alt={step.image_alt}
            className="max-h-[60vh] w-full object-contain"
          />
          <CardHeader>
            <CardTitle>{step.title}</CardTitle>
            <CardDescription>{step.description}</CardDescription>
          </CardHeader>
          <CardFooter>
            <DialogTrigger render={nextButton} />
          </CardFooter>
        </Card>
      ),
    };
  }

  if (step.type === "quiz") {
    return {
      trigger: <NormalQuiz step={step} stepIndex={currentStep} next={<DialogTrigger render={nextButton} />} />,
    };
  }

  return {
    trigger: <MultipleChoiceQuiz step={step} stepIndex={currentStep} next={<DialogTrigger render={nextButton} />} />,
  };
}

export function DialogContent_({ step }: { step: ExplainerStep }) {
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{step.detail_title}</DialogTitle>
        <DialogDescription>{step.detail_description}</DialogDescription>
      </DialogHeader>
    </DialogContent>
  );
}
