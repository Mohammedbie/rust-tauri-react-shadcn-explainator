import { ReactNode } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function NormalQuizInput(): ReactNode {
  return <div>Input component</div>;
}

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
      <Alert variant={feedback.is_correct ? "default" : "destructive"}>
        <AlertDescription>{feedback.message}</AlertDescription>
      </Alert>
      {feedback.is_valid && next}
    </>
  );
}
