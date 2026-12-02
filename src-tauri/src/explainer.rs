use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct QuizChoice {
    pub id: String,
    pub label: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct QuizValidationResponse {
    pub is_valid: bool,
    pub is_correct: Option<bool>,
    pub message: String,
}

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
    #[serde(rename = "multiple_choice_quiz")]
    MultipleChoiceQuiz {
        question: String,
        badge: String,
        choices: [QuizChoice; 3],
        #[serde(skip_serializing)]
        correct_choices: Vec<String>,
        correct_message: String,
        incorrect_message: String,
        detail_title: String,
        detail_description: String,
    },
}

pub fn validate_multiple_choice_answer(
    step_index: usize,
    selected_choices: &[String],
) -> QuizValidationResponse {
    let steps = get_steps();
    let Some(ExplainerStep::MultipleChoiceQuiz {
        choices,
        correct_choices,
        correct_message,
        incorrect_message,
        ..
    }) = steps.get(step_index)
    else {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Invalid quiz step.".to_string(),
        };
    };

    if selected_choices.is_empty()
        || selected_choices.len() > choices.len()
        || selected_choices.iter().enumerate().any(|(index, id)| {
            !choices.iter().any(|choice| &choice.id == id) || selected_choices[..index].contains(id)
        })
    {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Select one or more valid choices.".to_string(),
        };
    }

    let is_correct = selected_choices.len() == correct_choices.len()
        && selected_choices
            .iter()
            .all(|id| correct_choices.contains(id));
    QuizValidationResponse {
        is_valid: true,
        is_correct: Some(is_correct),
        message: if is_correct {
            correct_message.clone()
        } else {
            incorrect_message.clone()
        },
    }
}

pub fn validate_normal_answer(
    step_index: usize,
    user_answer: &str,
) -> QuizValidationResponse {
    let steps = get_steps();
    let Some(ExplainerStep::Quiz {
        correct_answer,
        correct_message,
        incorrect_message,
        ..
    }) = steps.get(step_index)
    else {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Invalid quiz step.".to_string(),
        };
    };

    let trimmed_input = user_answer.trim();

    if trimmed_input.is_empty()
        || (trimmed_input.to_lowercase() != "yes" && trimmed_input.to_lowercase() != "no")
    {
        return QuizValidationResponse {
            is_valid: false,
            is_correct: None,
            message: "Invalid input! please write Yes or No.".to_string(),
        };
    }

    let is_correct = trimmed_input.to_lowercase() == correct_answer.to_lowercase();
    QuizValidationResponse {
        is_valid: true,
        is_correct: Some(is_correct),
        message: if is_correct {
            correct_message.clone()
        } else {
            incorrect_message.clone()
        },
    }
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

#[cfg(test)]
mod tests {
    use super::*;

    fn quiz_index() -> usize {
        get_steps()
            .iter()
            .position(|step| matches!(step, ExplainerStep::MultipleChoiceQuiz { .. }))
            .expect("multiple choice quiz exists")
    }

    #[test]
    fn accepts_correct_choices_in_any_order() {
        let result =
            validate_multiple_choice_answer(quiz_index(), &["one-mutable".into(), "shared".into()]);
        assert!(result.is_valid);
        assert_eq!(result.is_correct, Some(true));
    }

    #[test]
    fn marks_partial_and_wrong_answers_incorrect() {
        for choices in [
            vec!["shared".into()],
            vec!["shared".into(), "mutable-and-shared".into()],
        ] {
            let result = validate_multiple_choice_answer(quiz_index(), &choices);
            assert!(result.is_valid);
            assert_eq!(result.is_correct, Some(false));
        }
    }

    #[test]
    fn rejects_empty_unknown_duplicate_and_wrong_step() {
        for choices in [
            vec![],
            vec!["unknown".into()],
            vec!["shared".into(), "shared".into()],
        ] {
            let result = validate_multiple_choice_answer(quiz_index(), &choices);
            assert!(!result.is_valid);
            assert_eq!(result.is_correct, None);
        }
        assert!(!validate_multiple_choice_answer(0, &["shared".into()]).is_valid);
        assert!(!validate_multiple_choice_answer(usize::MAX, &["shared".into()]).is_valid);
    }

    #[test]
    fn quiz_serialization_does_not_expose_correct_choices() {
        let steps = get_steps();
        let quiz = serde_json::to_value(&steps[quiz_index()]).expect("quiz serializes");
        assert_eq!(quiz["choices"].as_array().map(Vec::len), Some(3));
        assert!(quiz.get("correct_choices").is_none());
    }
}
