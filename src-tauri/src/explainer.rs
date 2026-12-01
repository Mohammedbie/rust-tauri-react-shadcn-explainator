use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type")]
pub enum ExplainerStep {
    #[serde(rename = "door")]
    Door {
        detail_title: String,
        detail_description: String,
    },
    #[serde(rename = "card")]
    Card {
        image: String,
        image_alt: String,
        title: String,
        description: String,
        detail_title: String,
        detail_description: String,
    },
    #[serde(rename = "quiz")]
    Quiz {
        question: String,
        correct_answer: String,
        correct_message: String,
        incorrect_message: String,
        detail_title: String,
        detail_description: String,
    },
}

pub fn get_steps() -> Vec<ExplainerStep> {
    vec![
        ExplainerStep::Door {
            detail_title: "Open the door!".to_string(),
            detail_description: "This action cannot be undone. This will permanently lock you down inside the Rusty world.".to_string(),
        },
        ExplainerStep::Card {
            image: "rambo-firing.gif".to_string(),
            image_alt: "Rambo firing".to_string(),
            title: "Rust".to_string(),
            description: "A powerful language built for performance and safety but with a steep learning curve because it is strict about safety.".to_string(),
            detail_title: "Ownership".to_string(),
            detail_description: "Ownership is a key concept in Rust that ensures memory safety by enforcing strict rules on how values are accessed and modified.".to_string(),
        },
        ExplainerStep::Card {
            image: "shotten-man.gif".to_string(),
            image_alt: "Shotten man".to_string(),
            title: "Rust Ownership".to_string(),
            description: "Rust ownership simply means if you own it, then I can't own it unless you lost it.".to_string(),
            detail_title: "Borrowing".to_string(),
            detail_description: "Borrowing allows you to temporarily use a value without taking ownership, ensuring safe access while respecting Rust's ownership rules.".to_string(),
        },
        ExplainerStep::Quiz {
            question: "Can two variables own a single resource or value?".to_string(),
            correct_answer: "No".to_string(),
            correct_message: "Bravo! Correct Answer.".to_string(),
            incorrect_message: "Not true! they can't. Only one owner at a time.".to_string(),
            detail_title: "Ownership Rules".to_string(),
            detail_description: "In Rust, every value can have exactly one owner at a time. This is a fundamental rule that prevents data races and ensures memory safety.".to_string(),
        },
        ExplainerStep::Card {
            image: "key-handover.gif".to_string(),
            image_alt: "Key handover".to_string(),
            title: "Rust Borrowing".to_string(),
            description: "Borrowing simply means I can borrow a value without taking ownership then return it after use.".to_string(),
            detail_title: "Borrowing".to_string(),
            detail_description: "Borrowing allows you to temporarily use a value without taking ownership, ensuring safe access while respecting Rust's ownership rules.".to_string(),
        },
    ]
}
