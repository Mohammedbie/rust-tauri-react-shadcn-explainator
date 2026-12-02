export type NormalQuizStep = {
  type: "quiz";
  question: string;
  correct_answer: string;
  correct_message: string;
  incorrect_message: string;
  detail_title: string;
  detail_description: string;
};

export type QuizChoice = {
  id: string;
  label: string;
};

export type MultipleChoiceQuizStep = {
  type: "multiple_choice_quiz";
  question: string;
  badge: string;
  choices: [QuizChoice, QuizChoice, QuizChoice];
  correct_message: string;
  incorrect_message: string;
  detail_title: string;
  detail_description: string;
};

export type ExplainerStepDoor = {
  type: "door";
  detail_title: string;
  detail_description: string;
};

export type ExplainerStepCard = {
  type: "card";
  image: string;
  image_alt: string;
  title: string;
  description: string;
  detail_title: string;
  detail_description: string;
};

export type ExplainerStep =
  | ExplainerStepDoor
  | ExplainerStepCard
  | NormalQuizStep
  | MultipleChoiceQuizStep;
