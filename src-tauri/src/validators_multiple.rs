use crate::models::{ExplainerStep, QuizValidationResponse};
use crate::data::get_steps;

pub fn validate_multiple_choice_answer(
    step_index: usize,
    selected_choices: &[String],
) -> QuizValidationResponse {
    let steps = get_steps();
    let Some(ExplainerStep::MultipleChoiceQuiz {
        choices,
        correct_choices,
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

    if selected_choices.is_empty()
        || selected_choices.len() > choices.len()
        || selected_choices.iter().enumerate().any(|(index, id)| {
            !choices.iter().any(|choice| &choice.id == id) || selected_choices[..index].contains(id)
        })
    {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Select one or more valid choices.".to_string(),
        };
    }

    let is_correct = selected_choices.len() == correct_choices.len()
        && selected_choices
            .iter()
            .all(|id| correct_choices.contains(id));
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
