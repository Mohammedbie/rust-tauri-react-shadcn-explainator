use crate::models::ExplainerStep;
use crate::data::get_steps;
use crate::validators_multiple::validate_multiple_choice_answer;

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
        }
    }
}
