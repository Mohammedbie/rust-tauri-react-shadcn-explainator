import { useId, useState, type ReactNode } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  validateMultipleChoiceQuiz,
  type QuizValidationResponse,
} from "../../features/rust-explainer/rust-explainer-validation";
import type { MultipleChoiceQuizStep } from "../../features/rust-explainer/dtos/types";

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
        <fieldset aria-labelledby={questionId} className="space-y-4">
          {step.choices.map((choice, idx) => {
            const choiceId = `${questionId}-${idx}`;
            return (
              <div key={choice.id} className="flex items-start gap-3">
                <Checkbox
                  id={choiceId}
                  checked={selectedChoices.includes(choice.id)}
                  disabled={isSubmitting || feedback?.is_valid}
                  onCheckedChange={(checked) => {
                    setSelectedChoices((current) =>
                      checked
                        ? [...current, choice.id]
                        : current.filter((id) => id !== choice.id)
                    );
                    setFeedback(null);
                  }}
                />
                <Label htmlFor={choiceId}>{choice.label}</Label>
              </div>
            );
          })}
        </fieldset>
        {feedback && (
          <Alert
            variant={feedback.is_correct ? "default" : "destructive"}
            className={feedback.is_correct ? "quiz-correct-answer" : "quiz-wrong-answer"}
          >
            <AlertDescription>{feedback.message}</AlertDescription>
          </Alert>
        )}
        {feedback?.is_valid ? (
          next
        ) : (
          <Button onClick={submitAnswer} className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Validating..." : "Submit"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
