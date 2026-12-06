use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ComparisonRow {
    pub label: String,
    pub rust_pros: Option<String>,
    pub rust_cons: Option<String>,
    pub cpp_value: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ComparisonData {
    pub advantages_disadvantages: Vec<ComparisonRow>,
    pub rust_vs_cpp: Vec<ComparisonRow>,
}
