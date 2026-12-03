use crate::comparison::get_comparison_data as get_comparison_data_impl;
use crate::cpp_rust_learning::{CppRustLesson, get_cpp_rust_lessons_impl};
use crate::data::get_steps;
use crate::models::{ComparisonData, ExplainerStep, QuizValidationResponse};
use crate::validators_multiple::validate_multiple_choice_answer;
use crate::validators_normal::validate_normal_answer;

#[tauri::command]
pub fn get_explainer_steps() -> Vec<ExplainerStep> {
    get_steps()
}

#[tauri::command]
pub fn get_comparison_data() -> ComparisonData {
    get_comparison_data_impl()
}

#[tauri::command]
pub async fn get_cpp_rust_lessons() -> Result<Vec<CppRustLesson>, String> {
    get_cpp_rust_lessons_impl().await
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
