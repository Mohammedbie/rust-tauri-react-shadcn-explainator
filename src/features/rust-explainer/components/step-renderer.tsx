import { ReactNode } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";
import { NormalQuiz } from "./normal-quiz";
import { MultipleChoiceQuiz } from "./multiple-choice-quiz";
import { ComparisonCard } from "./comparison-card";
import { CppRustLearningCard } from "./cpp-rust-learning-card";
import { VideoCard } from "./video-card";
import type { ExplainerStep } from "../types";

export { DialogContent_ } from "./explainer-dialog-content";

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

  if (step.type === "comparison" || step.type === "cpp_rust_learning") {
    const StepCard =
      step.type === "comparison" ? ComparisonCard : CppRustLearningCard;
    return {
      trigger: (
        <div className="flex justify-center">
          <StepCard next={<DialogTrigger render={nextButton} />} />
        </div>
      ),
    };
  }

  if (step.type === "video_card")
    return {
      trigger: <VideoCard step={step} next={<DialogTrigger render={nextButton} />} />,
    };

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
