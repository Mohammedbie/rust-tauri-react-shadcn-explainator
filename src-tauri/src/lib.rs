mod commands;
mod comparison;
mod cpp_rust_learning;
mod data;
mod explainer;
mod models;
mod validators_multiple;
mod validators_normal;

pub use commands::{
    get_comparison_data, get_cpp_rust_lessons, get_explainer_steps, validate_multiple_choice_quiz,
    validate_quiz_answer,
};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() -> tauri::Result<()> {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            get_explainer_steps,
            get_comparison_data,
            get_cpp_rust_lessons,
            validate_quiz_answer,
            validate_multiple_choice_quiz
        ])
        .run(tauri::generate_context!())
}
