use crate::data::get_steps as get_steps_impl;
use crate::domain::models::ExplainerStep;

pub fn get_steps() -> Vec<ExplainerStep> {
    get_steps_impl()
}
