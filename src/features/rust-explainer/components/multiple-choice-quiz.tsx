import { useId, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  validateMultipleChoiceQuiz,
  type QuizValidationResponse,
} from "../services/rust-explainer-validation";
import type { MultipleChoiceQuizStep } from "../types";
import {
  MultipleChoiceOptions,
  MultipleChoiceResult,
} from "./multiple-choice-quiz-parts";

export function MultipleChoiceQuiz({
  step,
  stepIndex,
  next,
}: {
  step: MultipleChoiceQuizStep;
  stepIndex: number;
  next: ReactNode;
}) {
  const questionId = useId();
  const [selectedChoices, setSelectedChoices] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<QuizValidationResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitAnswer() {
    setIsSubmitting(true);
    try {
      setFeedback(await validateMultipleChoiceQuiz(stepIndex, selectedChoices));
    } catch {
      setFeedback({
        is_valid: false,
        is_correct: null,
        message: "Unable to validate your answer. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-[min(90vw,32rem)]">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle id={questionId}>{step.question}</CardTitle>
          <Badge>{step.badge}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <MultipleChoiceOptions
          choices={step.choices}
          selectedChoices={selectedChoices}
          disabled={isSubmitting || Boolean(feedback?.is_valid)}
          questionId={questionId}
          onToggle={(id, checked) => {
            setSelectedChoices((current) =>
              checked ? [...current, id] : current.filter((choice) => choice !== id)
            );
            setFeedback(null);
          }}
        />
        <MultipleChoiceResult
          feedback={feedback}
          isSubmitting={isSubmitting}
          onSubmit={submitAnswer}
          next={next}
        />
      </CardContent>
    </Card>
  );
}
