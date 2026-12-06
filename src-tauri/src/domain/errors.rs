use std::fmt;

#[derive(Debug, Clone)]
pub enum DomainError {
    InvalidStepIndex,
    InvalidQuizStep,
    InvalidInput(String),
}

impl fmt::Display for DomainError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DomainError::InvalidStepIndex => write!(f, "Invalid step index"),
            DomainError::InvalidQuizStep => write!(f, "This step is not a quiz"),
            DomainError::InvalidInput(msg) => write!(f, "{}", msg),
        }
    }
}

impl std::error::Error for DomainError {}
