use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize)]
pub struct CppRustLesson {
    pub title: String,
    pub concept: String,
    pub cpp_example: String,
    pub rust_example: String,
    pub key_takeaway: String,
    pub rust_book_excerpt: String,
    pub rust_book_url: String,
    pub cpp_reference_url: String,
    #[serde(skip_serializing)]
    pub source_page: String,
}
