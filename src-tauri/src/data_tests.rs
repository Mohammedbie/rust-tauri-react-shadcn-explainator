use crate::domain::models::ExplainerStep;

#[test]
fn video_card_follows_door_step() {
    let steps = crate::get_explainer_steps();

    assert!(matches!(steps.get(0), Some(ExplainerStep::Door { .. })));
    assert!(matches!(
        steps.get(1),
        Some(ExplainerStep::VideoCard { video_id, .. }) if video_id == "5C_HPTJg5ek"
    ));
}
