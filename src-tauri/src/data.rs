use crate::domain::models::{ExplainerStep, QuizChoice};

pub fn get_steps() -> Vec<ExplainerStep> {
    vec![
        ExplainerStep::Door {
            detail_title: "Open the door!".to_string(),
            detail_description: "This action cannot be undone. This will permanently lock you down inside the Rusty world.".to_string(),
        },
        ExplainerStep::VideoCard {
            video_id: "5C_HPTJg5ek".to_string(),
            title: "Rust video".to_string(),
            description: "Watch this video about Rust.".to_string(),
            detail_title: "Video".to_string(),
            detail_description: "Watch this video about Rust.".to_string(),
        },
        ExplainerStep::Comparison {
            detail_title: "Rust Comparison".to_string(),
            detail_description: "Understand Rust's advantages and how it compares to other languages like C++.".to_string(),
        },
        ExplainerStep::CppRustLearning {
            detail_title: "C++ to Rust".to_string(),
            detail_description: "Compare familiar C++ syntax and concepts with Rust, using excerpts from the official Rust Book.".to_string(),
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
        ExplainerStep::MultipleChoiceQuiz {
            question: "Which statements about Rust references are true?".to_string(),
            badge: "Tricky".to_string(),
            choices: [
                QuizChoice {
                    id: "shared".to_string(),
                    label: "Multiple shared references to the same value can be used at the same time.".to_string(),
                },
                QuizChoice {
                    id: "mutable-and-shared".to_string(),
                    label: "A mutable reference and a shared reference to the same value can both be used at the same time.".to_string(),
                },
                QuizChoice {
                    id: "one-mutable".to_string(),
                    label: "Only one mutable reference to the same value can be used at a time.".to_string(),
                },
            ],
            correct_choices: vec!["shared".to_string(), "one-mutable".to_string()],
            correct_message: "Correct! Multiple shared references or one mutable reference may be used at a time.".to_string(),
            incorrect_message: "Not quite. Multiple shared references are allowed, but a mutable reference must have exclusive access while it is used.".to_string(),
            detail_title: "Borrowing Rules".to_string(),
            detail_description: "Rust allows multiple shared references or one mutable reference at a time. References must also always be valid.".to_string(),
        },
    ]
}
