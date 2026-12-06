import type { ReactNode } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { QuizChoice } from "../types";

export function MultipleChoiceOptions({
  choices,
  selectedChoices,
  onToggle,
  disabled,
  questionId,
}: {
  choices: [QuizChoice, QuizChoice, QuizChoice];
  selectedChoices: string[];
  onToggle: (id: string, checked: boolean) => void;
  disabled: boolean;
  questionId: string;
}) {
  return (
    <fieldset aria-labelledby={questionId} className="space-y-4 text-left">
      {choices.map((choice, index) => {
        const choiceId = `${questionId}-${index}`;
        return (
          <div key={choice.id} className="flex items-start gap-3">
            <Checkbox
              id={choiceId}
              checked={selectedChoices.includes(choice.id)}
              disabled={disabled}
              onCheckedChange={(checked) => onToggle(choice.id, Boolean(checked))}
            />
            <Label htmlFor={choiceId} className="leading-normal">
              {choice.label}
            </Label>
          </div>
        );
      })}
    </fieldset>
  );
}

export function MultipleChoiceResult({
  feedback,
  isSubmitting,
  onSubmit,
  next,
}: {
  feedback: { is_valid: boolean; is_correct: boolean | null; message: string } | null;
  isSubmitting: boolean;
  onSubmit: () => void;
  next: ReactNode;
}) {
  if (!feedback) {
    return (
      <Button onClick={onSubmit} className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Validating..." : "Submit"}
      </Button>
    );
  }

  return (
    <>
      <Alert
        variant={feedback.is_correct ? "default" : "destructive"}
        className={feedback.is_correct ? "quiz-correct-answer" : "quiz-wrong-answer"}
      >
        <AlertDescription>{feedback.message}</AlertDescription>
      </Alert>
      {feedback.is_valid && next}
    </>
  );
}
