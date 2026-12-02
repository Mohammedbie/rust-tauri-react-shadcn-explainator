import { invoke } from "@tauri-apps/api/core";

export type QuizValidationResponse = {
  is_valid: boolean;
  is_correct: boolean | null;
  message: string;
};

export function validateQuizAnswer(
  stepIndex: number,
  userAnswer: string
): Promise<QuizValidationResponse> {
  return invoke<QuizValidationResponse>("validate_quiz_answer", {
    stepIndex: stepIndex,
    userAnswer: userAnswer,
  });
}

export function validateMultipleChoiceQuiz(
  stepIndex: number,
  selectedChoices: string[]
): Promise<QuizValidationResponse> {
  return invoke<QuizValidationResponse>("validate_multiple_choice_quiz", {
    stepIndex,
    selectedChoices,
  });
}
