use crate::domain::errors::DomainError;
use crate::domain::models::ExplainerStep;

pub trait ExplainerService {
    fn get_steps(&self) -> Vec<ExplainerStep>;
}

pub trait QuizValidator {
    fn validate_normal_answer(
        &self,
        step_index: usize,
        user_answer: &str,
    ) -> Result<(bool, String), DomainError>;

    fn validate_multiple_choice(
        &self,
        step_index: usize,
        selected_choices: &[String],
    ) -> Result<(bool, String), DomainError>;
}
