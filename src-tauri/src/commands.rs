use crate::explainer::{
    ExplainerStep, QuizValidationResponse, get_steps, validate_multiple_choice_answer,
};

#[tauri::command]
pub fn get_explainer_steps() -> Vec<ExplainerStep> {
    get_steps()
}

#[tauri::command]
pub fn validate_multiple_choice_quiz(
    step_index: usize,
    selected_choices: Vec<String>,
) -> QuizValidationResponse {
    validate_multiple_choice_answer(step_index, &selected_choices)
}

#[tauri::command]
pub fn validate_quiz_answer(step_index: usize, user_answer: String) -> QuizValidationResponse {
    let steps = get_steps();
    if step_index >= steps.len() {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Invalid step index".to_string(),
        };
    }

    let step = &steps[step_index];

    match step {
        ExplainerStep::Quiz {
            correct_answer,
            correct_message,
            incorrect_message,
            ..
        } => {
            let trimmed_input = user_answer.trim();

            if trimmed_input.is_empty()
                || (trimmed_input.to_lowercase() != "yes" && trimmed_input.to_lowercase() != "no")
            {
                QuizValidationResponse {
                    is_valid: false,
                    is_correct: None,
                    message: "Invalid input! please write Yes or No.".to_string(),
                }
            } else {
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
        }
        _ => QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "This step is not a quiz".to_string(),
        },
    }
}
