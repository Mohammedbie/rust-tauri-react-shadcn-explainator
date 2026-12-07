use crate::infrastructure::cpp_rust_learning::{CppRustLesson, get_cpp_rust_lessons_impl};

#[tauri::command]
pub async fn get_cpp_rust_lessons() -> Result<Vec<CppRustLesson>, String> {
    get_cpp_rust_lessons_impl().await
}
