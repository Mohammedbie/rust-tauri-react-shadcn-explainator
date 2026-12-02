use crate::models::{ExplainerStep, QuizValidationResponse};
use crate::data::get_steps;

pub fn validate_normal_answer(
    step_index: usize,
    user_answer: &str,
) -> QuizValidationResponse {
    let steps = get_steps();
    let Some(ExplainerStep::Quiz {
        correct_answer,
        correct_message,
        incorrect_message,
        ..
    }) = steps.get(step_index)
    else {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Invalid quiz step.".to_string(),
        };
    };

    let trimmed_input = user_answer.trim();

    if trimmed_input.is_empty()
        || (trimmed_input.to_lowercase() != "yes" && trimmed_input.to_lowercase() != "no")
    {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Invalid input! please write Yes or No.".to_string(),
        };
    }

    let is_correct = trimmed_input.to_lowercase() == correct_answer.to_lowercase();
    QuizValidationResponse {
        is_valid: true,
        is_correct: Some(is_correct),
        message: if is_correct {
            correct_message.clone()
        } else {
            incorrect_message.clone()
        },
    }
}
