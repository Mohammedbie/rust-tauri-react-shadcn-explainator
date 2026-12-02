use crate::models::{ExplainerStep, QuizValidationResponse};
use crate::data::get_steps;
use crate::validators_multiple::validate_multiple_choice_answer;
use crate::validators_normal::validate_normal_answer;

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
    validate_normal_answer(step_index, &user_answer)
}
