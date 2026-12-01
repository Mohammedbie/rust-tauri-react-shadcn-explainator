use crate::explainer::{get_steps, ExplainerStep};

#[tauri::command]
pub fn get_explainer_steps() -> Vec<ExplainerStep> {
    get_steps()
}
