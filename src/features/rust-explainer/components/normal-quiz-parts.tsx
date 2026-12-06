import type { ReactNode } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function NormalQuizFeedback({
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
