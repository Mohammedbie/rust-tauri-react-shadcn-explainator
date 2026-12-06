use crate::comparison::get_comparison_data as get_comparison_data_impl;
use crate::models::ComparisonData;

#[tauri::command]
pub fn get_comparison_data() -> ComparisonData {
    get_comparison_data_impl()
}
