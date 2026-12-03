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
pub struct ComparisonRow {
    pub label: String,
    pub rust_pros: Option<String>,
    pub rust_cons: Option<String>,
    pub cpp_value: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ComparisonData {
    pub advantages_disadvantages: Vec<ComparisonRow>,
    pub rust_vs_cpp: Vec<ComparisonRow>,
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
    #[serde(rename = "comparison")]
    Comparison {
        detail_title: String,
        detail_description: String,
    },
    #[serde(rename = "cpp_rust_learning")]
    CppRustLearning {
        detail_title: String,
        detail_description: String,
    },
}
