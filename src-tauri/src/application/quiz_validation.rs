use crate::domain::models::{ExplainerStep, QuizValidationResponse};
use crate::data::get_steps;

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

#[cfg(test)]
mod tests {
    use super::*;

    fn normal_quiz_index() -> usize {
        get_steps()
            .iter()
            .position(|step| matches!(step, ExplainerStep::Quiz { .. }))
            .expect("quiz exists")
    }

    fn multiple_choice_index() -> usize {
        get_steps()
            .iter()
            .position(|step| matches!(step, ExplainerStep::MultipleChoiceQuiz { .. }))
            .expect("multiple choice quiz exists")
    }

    #[test]
    fn accepts_yes_answer() {
        let result = validate_normal_answer(normal_quiz_index(), "Yes");
        assert!(result.is_valid);
        assert_eq!(result.is_correct, Some(false));
    }

    #[test]
    fn accepts_no_answer() {
        let result = validate_normal_answer(normal_quiz_index(), "No");
        assert!(result.is_valid);
        assert_eq!(result.is_correct, Some(true));
    }

    #[test]
    fn accepts_correct_choices_in_any_order() {
        let result =
            validate_multiple_choice_answer(multiple_choice_index(), &["one-mutable".into(), "shared".into()]);
        assert!(result.is_valid);
        assert_eq!(result.is_correct, Some(true));
    }

    #[test]
    fn marks_partial_and_wrong_answers_incorrect() {
        for choices in [
            vec!["shared".into()],
            vec!["shared".into(), "mutable-and-shared".into()],
        ] {
            let result = validate_multiple_choice_answer(multiple_choice_index(), &choices);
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
            let result = validate_multiple_choice_answer(multiple_choice_index(), &choices);
            assert!(!result.is_valid);
        }
    }
}
