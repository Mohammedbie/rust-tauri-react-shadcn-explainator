pub fn extract_excerpt(markdown: &str) -> String {
    let mut started = false;
    let mut in_code = false;
    let mut excerpt = String::new();

    for line in markdown.lines() {
        let line = line.trim();
        if line.starts_with("```") {
            in_code = !in_code;
            continue;
        }
        if in_code || line.is_empty() || line.starts_with('#') || line.starts_with('[') {
            continue;
        }
        started = true;
        let cleaned = line.replace(['`', '*'], "");
        if !excerpt.is_empty() {
            excerpt.push(' ');
        }
        excerpt.push_str(&cleaned);
        if excerpt.chars().count() >= 500 {
            break;
        }
    }

    if !started {
        return "Read the official Rust Book section for this topic.".to_string();
    }
    excerpt.chars().take(500).collect()
}

#[cfg(test)]
mod tests {
    use super::extract_excerpt;

    #[test]
    fn extracts_prose_without_markdown_code() {
        let source =
            "# Lesson\n\nUse `let` for a binding.\n\n```rust\nlet x = 1;\n```\n\nMore detail.";
        assert_eq!(
            extract_excerpt(source),
            "Use let for a binding. More detail."
        );
    }
}
