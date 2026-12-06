import { useId, useState, type ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  validateQuizAnswer,
  type QuizValidationResponse,
} from "../services/rust-explainer-validation";
import type { NormalQuizStep } from "../types";
import { NormalQuizFeedback } from "./normal-quiz-parts";

export function NormalQuiz({
  step,
  stepIndex,
  next,
}: {
  step: NormalQuizStep;
  stepIndex: number;
  next: ReactNode;
}) {
  const questionId = useId();
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<QuizValidationResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitAnswer() {
    setIsSubmitting(true);
    try {
      setFeedback(await validateQuizAnswer(stepIndex, userAnswer));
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

  function handleKeyPress(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !feedback?.is_valid && !isSubmitting) {
      submitAnswer();
    }
  }

  return (
    <Card className="w-[min(90vw,32rem)]">
      <CardHeader>
        <CardTitle id={questionId}>{step.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="Yes or No"
          value={userAnswer}
          onChange={(e) => {
            setUserAnswer(e.target.value);
            setFeedback(null);
          }}
          onKeyPress={handleKeyPress}
          disabled={isSubmitting || feedback?.is_valid}
          autoFocus
        />
        <NormalQuizFeedback
          feedback={feedback}
          isSubmitting={isSubmitting}
          onSubmit={submitAnswer}
          next={next}
        />
      </CardContent>
    </Card>
  );
}
