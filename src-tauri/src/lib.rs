mod explainer;
mod commands;

pub use commands::get_explainer_steps;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() -> tauri::Result<()> {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_explainer_steps])
        .run(tauri::generate_context!())
}
