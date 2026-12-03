mod excerpt;
mod fetch;
mod models;

pub use models::CppRustLesson;

const LESSONS_JSON: &str = include_str!("cpp_rust_learning/lessons.json");

pub async fn get_cpp_rust_lessons_impl() -> Result<Vec<CppRustLesson>, String> {
    let mut lessons: Vec<CppRustLesson> = serde_json::from_str(LESSONS_JSON)
        .map_err(|error| format!("Could not read C++ to Rust lesson data: {error}"))?;
    let excerpts = fetch::fetch_excerpts().await?;

    for lesson in &mut lessons {
        lesson.rust_book_excerpt = excerpts
            .get(&lesson.source_page)
            .cloned()
            .ok_or_else(|| format!("No Rust Book source found for {}", lesson.title))?;
    }

    Ok(lessons)
}

#[cfg(test)]
mod tests {
    use super::{CppRustLesson, LESSONS_JSON};

    #[test]
    fn bundled_lessons_match_the_ipc_contract() {
        let lessons: Vec<CppRustLesson> = serde_json::from_str(LESSONS_JSON).unwrap();
        let serialized = serde_json::to_value(&lessons).unwrap();

        assert_eq!(lessons.len(), 6);
        assert!(serialized[0].get("source_page").is_none());
        assert!(serialized[0].get("rust_book_excerpt").is_some());
    }
}
