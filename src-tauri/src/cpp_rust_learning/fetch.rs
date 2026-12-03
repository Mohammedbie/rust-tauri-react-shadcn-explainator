use std::collections::HashMap;
use std::time::Duration;

use reqwest::Client;

use super::excerpt::extract_excerpt;

const BOOK_SOURCE: &str = "https://raw.githubusercontent.com/rust-lang/book/main/src/";
const MAX_SOURCE_BYTES: u64 = 100_000;

pub async fn fetch_excerpts() -> Result<HashMap<String, String>, String> {
    let client = Client::builder()
        .timeout(Duration::from_secs(12))
        .user_agent("RustExplainator/0.1")
        .build()
        .map_err(|error| format!("Could not prepare Rust Book request: {error}"))?;

    let (variables, functions, ownership, borrowing, enums, errors) = tokio::try_join!(
        fetch_excerpt(&client, "ch03-01-variables-and-mutability.md"),
        fetch_excerpt(&client, "ch03-03-how-functions-work.md"),
        fetch_excerpt(&client, "ch04-01-what-is-ownership.md"),
        fetch_excerpt(&client, "ch04-02-references-and-borrowing.md"),
        fetch_excerpt(&client, "ch06-01-defining-an-enum.md"),
        fetch_excerpt(&client, "ch09-02-recoverable-errors-with-result.md"),
    )?;

    Ok([
        ("ch03-01-variables-and-mutability.md", variables),
        ("ch03-03-how-functions-work.md", functions),
        ("ch04-01-what-is-ownership.md", ownership),
        ("ch04-02-references-and-borrowing.md", borrowing),
        ("ch06-01-defining-an-enum.md", enums),
        ("ch09-02-recoverable-errors-with-result.md", errors),
    ]
    .into_iter()
    .map(|(page, excerpt)| (page.to_string(), excerpt))
    .collect())
}

async fn fetch_excerpt(client: &Client, page: &str) -> Result<String, String> {
    let response = client
        .get(format!("{BOOK_SOURCE}{page}"))
        .send()
        .await
        .and_then(reqwest::Response::error_for_status)
        .map_err(|error| format!("Could not load the official Rust Book ({page}): {error}"))?;

    if response.content_length().unwrap_or(0) > MAX_SOURCE_BYTES {
        return Err(format!("Rust Book source is unexpectedly large ({page})"));
    }

    let source = response
        .text()
        .await
        .map_err(|error| format!("Could not read the official Rust Book ({page}): {error}"))?;
    if source.len() as u64 > MAX_SOURCE_BYTES {
        return Err(format!("Rust Book source is unexpectedly large ({page})"));
    }

    Ok(extract_excerpt(&source))
}
