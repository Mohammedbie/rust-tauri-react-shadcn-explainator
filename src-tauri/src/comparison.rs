use crate::models::{ComparisonData, ComparisonRow};

pub fn get_comparison_data() -> ComparisonData {
    ComparisonData {
        advantages_disadvantages: vec![
            ComparisonRow {
                label: "Memory Safety".to_string(),
                rust_pros: Some("Compile-time memory safety without garbage collection".to_string()),
                rust_cons: Some("Steep learning curve due to ownership and borrow checker".to_string()),
                cpp_value: None,
            },
            ComparisonRow {
                label: "Performance".to_string(),
                rust_pros: Some("Zero-cost abstractions, no runtime overhead".to_string()),
                rust_cons: Some("Compilation times are slower than C++".to_string()),
                cpp_value: None,
            },
            ComparisonRow {
                label: "Concurrency".to_string(),
                rust_pros: Some("Race condition prevention at compile time".to_string()),
                rust_cons: Some("Async ecosystem is still maturing".to_string()),
                cpp_value: None,
            },
            ComparisonRow {
                label: "Ecosystem".to_string(),
                rust_pros: Some("Growing ecosystem with excellent package manager (Cargo)".to_string()),
                rust_cons: Some("Smaller ecosystem compared to established languages".to_string()),
                cpp_value: None,
            },
            ComparisonRow {
                label: "Development Speed".to_string(),
                rust_pros: Some("Strong static typing catches errors early".to_string()),
                rust_cons: Some("Compiler strictness slows initial development".to_string()),
                cpp_value: None,
            },
            ComparisonRow {
                label: "Null Safety".to_string(),
                rust_pros: Some("No null pointer exceptions (Option/Result types)".to_string()),
                rust_cons: None,
                cpp_value: None,
            },
        ],
        rust_vs_cpp: vec![
            ComparisonRow {
                label: "Memory Safety".to_string(),
                rust_pros: Some("Compile-time memory safety".to_string()),
                rust_cons: None,
                cpp_value: Some("Manual memory management, vulnerable to errors".to_string()),
            },
            ComparisonRow {
                label: "Learning Curve".to_string(),
                rust_pros: Some("Steeper initially, but rewarding".to_string()),
                rust_cons: None,
                cpp_value: Some("Easier to start, harder to master safely".to_string()),
            },
            ComparisonRow {
                label: "Compilation Speed".to_string(),
                rust_pros: None,
                rust_cons: Some("Slower due to strict checking".to_string()),
                cpp_value: Some("Generally faster compilation".to_string()),
            },
            ComparisonRow {
                label: "Runtime Performance".to_string(),
                rust_pros: Some("Comparable to C++".to_string()),
                rust_cons: None,
                cpp_value: Some("Maximum control over performance".to_string()),
            },
            ComparisonRow {
                label: "Ecosystem Maturity".to_string(),
                rust_pros: Some("Growing rapidly (web, systems, embedded)".to_string()),
                rust_cons: None,
                cpp_value: Some("Mature with many libraries".to_string()),
            },
            ComparisonRow {
                label: "Package Management".to_string(),
                rust_pros: Some("Excellent (Cargo with centralized registry)".to_string()),
                rust_cons: None,
                cpp_value: Some("Fragmented (vcpkg, conan, manual)".to_string()),
            },
            ComparisonRow {
                label: "Use Cases".to_string(),
                rust_pros: Some("Systems, web backends, CLI, embedded, blockchain".to_string()),
                rust_cons: None,
                cpp_value: Some("Games, high-performance systems, legacy codebases".to_string()),
            },
            ComparisonRow {
                label: "Concurrency Model".to_string(),
                rust_pros: Some("Safe concurrency (no data races at compile time)".to_string()),
                rust_cons: None,
                cpp_value: Some("Manual thread safety, prone to data races".to_string()),
            },
        ],
    }
}
