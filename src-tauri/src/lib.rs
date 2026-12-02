mod commands;
mod explainer;

pub use commands::{get_explainer_steps, validate_multiple_choice_quiz, validate_quiz_answer};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() -> tauri::Result<()> {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_explainer_steps,
            validate_quiz_answer,
            validate_multiple_choice_quiz
        ])
        .run(tauri::generate_context!())
}
