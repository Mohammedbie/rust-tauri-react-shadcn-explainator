# Architecture Diagram - Clean Architecture Implementation

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                      FRONTEND (React/TypeScript)                    │
│                   - User interactions                               │
│                   - UI rendering                                    │
│                   - Form validation (optional)                      │
└─────────────────────────────────────┬───────────────────────────────┘
                                      │
                        Tauri IPC Bridge (JSON)
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    TAURI APPLICATION WINDOW                         │
└─────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│          COMMANDS LAYER (Thin Tauri Command Handlers)               │
│                      (commands/)                                    │
│                                                                     │
│    get_explainer_steps()  ──────┐                                  │
│    validate_quiz_answer()  ─────┼──→ Delegate to Application      │
│    validate_multiple_choice_quiz()  │                             │
│    get_comparison_data()   ──────┤                                │
│    get_cpp_rust_lessons()  ──────┘                                │
│                                                                     │
│  Pattern: @[tauri::command] pub fn handler() {                     │
│               service_function(params)   // 1-2 lines only         │
│           }                                                         │
└─────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│       APPLICATION LAYER (Business Logic & Coordination)             │
│                   (application/)                                    │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ validate_normal_answer(step_index, user_answer)             │  │
│  │  - Input validation                                         │  │
│  │  - Business logic (check correctness)                       │  │
│  │  - Return QuizValidationResponse                            │  │
│  │  - Independently testable                                   │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ validate_multiple_choice_answer(step_index, choices)        │  │
│  │  - Input validation                                         │  │
│  │  - Business logic (check correctness)                       │  │
│  │  - Return QuizValidationResponse                            │  │
│  │  - Independently testable                                   │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ get_steps() - Wrapper to data layer                         │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  Rules:                                                             │
│  ✓ No Tauri imports                                               │
│  ✓ Pure business logic                                            │
│  ✓ Reusable functions                                             │
│  ✓ Each function independently testable                           │
│  ✓ Clear error propagation                                        │
└─────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│        DOMAIN LAYER (Business Entities & Rules)                     │
│                 (domain/)                                           │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Models (models.rs)                                         │   │
│  │  - ExplainerStep enum (all step types)                     │   │
│  │  - QuizChoice struct                                       │   │
│  │  - QuizValidationResponse struct                           │   │
│  │  - All types Serialize/Deserialize for IPC                │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Errors (errors.rs) - Future extensibility                 │   │
│  │  - DomainError enum                                        │   │
│  │  - Custom error types for domain concerns                 │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Traits (explainer.rs) - Future extensibility              │   │
│  │  - ExplainerService                                        │   │
│  │  - QuizValidator                                           │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Rules:                                                             │
│  ✓ No Tauri imports                                               │
│  ✓ No React imports                                               │
│  ✓ Pure data types and business rules                             │
│  ✓ Independently testable                                         │
│  ✓ Core business logic only                                       │
└─────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│    INFRASTRUCTURE & DATA LAYER (External Resources)                 │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ data.rs - Quiz and step data (bundled in binary)            │  │
│  │  - get_steps() → Vec<ExplainerStep>                         │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ comparison.rs - Comparison data                             │  │
│  │  - get_comparison_data() → ComparisonData                   │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ cpp_rust_learning/ - Educational content                   │  │
│  │  - Lessons data + Rust Book excerpts                        │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  Rules:                                                             │
│  ✓ Provides data to application/domain layers                     │
│  ✓ No business logic - purely data sources                        │
│  ✓ Future: Migrate to external services                           │
└─────────────────────────────────────────────────────────────────────┘
```

## Module Dependency Graph

```
Tauri IPC
   │
   └──→ commands/mod.rs (re-exports)
         │
         ├─→ commands/explainer_commands.rs ──→ Application
         ├─→ commands/comparison_commands.rs ──→ Infrastructure
         └─→ commands/cpp_rust_commands.rs ───→ Infrastructure
         
Application (application/mod.rs)
   │
   ├─→ application/quiz_validation.rs ──→ Domain + Data
   ├─→ application/explainer_provider.rs ─→ Data
   
Domain (domain/mod.rs - central hub)
   │
   ├─→ domain/models.rs ───────── (Business entities)
   ├─→ domain/errors.rs ───────── (Error types)
   └─→ domain/explainer.rs ────── (Traits for future)

Data/Infrastructure
   │
   ├─→ data.rs (bundled quiz data)
   ├─→ comparison.rs (comparison data)
   └─→ cpp_rust_learning/ (learning data)
```

## Interaction Flow

### Quiz Validation Flow

```
Frontend (React)
   │
   ├─ User enters answer
   │
   └─→ invoke("validate_quiz_answer", { stepIndex, userAnswer })
         │
         ▼ (IPC Bridge - JSON serialization)
         │
   Commands Layer (commands/explainer_commands.rs)
   ┌─────────────────────────────────────────────────────────┐
   │ #[tauri::command]                                       │
   │ pub fn validate_quiz_answer(                            │
   │     step_index: usize,                                  │
   │     user_answer: String                                 │
   │ ) -> QuizValidationResponse {                           │
   │     validate_normal_answer(step_index, &user_answer)    │
   │ }                                                       │
   └─────────────────────────────────────────────────────────┘
         │
         ▼
   Application Layer (application/quiz_validation.rs)
   ┌─────────────────────────────────────────────────────────┐
   │ pub fn validate_normal_answer(                          │
   │     step_index: usize,                                  │
   │     user_answer: &str                                   │
   │ ) -> QuizValidationResponse {                           │
   │                                                         │
   │   // 1. Get steps from data layer                       │
   │   let steps = get_steps();                              │
   │                                                         │
   │   // 2. Extract quiz step from domain                   │
   │   let Some(ExplainerStep::Quiz {                        │
   │       correct_answer,                                   │
   │       correct_message,                                  │
   │       incorrect_message,                                │
   │   }) = steps.get(step_index) else {                     │
   │       return error_response;                            │
   │   };                                                    │
   │                                                         │
   │   // 3. Validate input                                  │
   │   let trimmed = user_answer.trim();                     │
   │   if !is_valid_input(trimmed) {                         │
   │       return invalid_input_response;                    │
   │   }                                                     │
   │                                                         │
   │   // 4. Check correctness (business logic)              │
   │   let is_correct = trimmed.to_lowercase()               │
   │       == correct_answer.to_lowercase();                 │
   │                                                         │
   │   // 5. Return response                                 │
   │   QuizValidationResponse {                              │
   │       is_valid: true,                                   │
   │       is_correct: Some(is_correct),                     │
   │       message: if is_correct {                          │
   │           correct_message.clone()                       │
   │       } else {                                          │
   │           incorrect_message.clone()                     │
   │       },                                                │
   │   }                                                     │
   │ }                                                       │
   └─────────────────────────────────────────────────────────┘
         │
         ├─→ Calls: get_steps() (from data.rs)
         │
         └─→ Uses: ExplainerStep, QuizValidationResponse (domain)
                      │
                      ▼ (IPC Bridge - JSON serialization)
                      │
      Frontend (React)
      └─ Render result + feedback message
```

## File Size & Complexity

```
Domain Layer:
  ├─ models.rs ................... 60 lines (business entities)
  ├─ errors.rs ................... 30 lines (error types)
  ├─ explainer.rs ................ 25 lines (traits)
  └─ TOTAL DOMAIN ................ 115 lines

Application Layer:
  ├─ quiz_validation.rs .......... 155 lines (logic + tests)
  │  ├─ validate_normal_answer() ......... 40 lines
  │  ├─ validate_multiple_choice_answer() 35 lines
  │  └─ tests ........................... 80 lines
  ├─ explainer_provider.rs ....... 5 lines (wrapper)
  └─ TOTAL APPLICATION ........... 160 lines

Commands Layer:
  ├─ explainer_commands.rs ....... 20 lines (3 thin wrappers)
  ├─ comparison_commands.rs ...... 10 lines (1 wrapper)
  ├─ cpp_rust_commands.rs ........ 10 lines (1 wrapper)
  └─ TOTAL COMMANDS .............. 40 lines

Data Layer:
  ├─ data.rs ..................... 70 lines (bundled data)
  ├─ comparison.rs ............... 150+ lines (comparison data)
  └─ cpp_rust_learning/ .......... 150+ lines (learning data)

TOTAL REFACTORED CODE ........... ~400 lines
  │
  └─ Organized into 3 logical layers
  └─ All business logic independently testable
  └─ All files follow 80-line guideline (except those with tests)
```

## Layer Interaction Examples

### Adding a New Quiz Type (Future)

```
1. Domain Layer (domain/models.rs)
   └─ Add NewQuizStep variant to ExplainerStep enum

2. Application Layer (application/quiz_validation.rs)
   └─ Add validate_new_quiz() function

3. Commands Layer (commands/explainer_commands.rs)
   └─ Add command handler:
      #[tauri::command]
      pub fn validate_new_quiz(...) {
          validate_new_quiz(...)  // ← 1 line delegation
      }

4. No changes needed to:
   ✓ Frontend code
   ✓ Domain models (except the new variant)
   ✓ Infrastructure
```

### Scaling to External Services (Future)

```
Current:
  Application → data.rs (bundled data)

Future:
  Application → Infrastructure Layer (new)
                 ├─ Database Repositories
                 ├─ API Clients
                 └─ External Services
                   
  Domain stays pure, Application stays reusable
```

## Quality Characteristics

### Separation of Concerns ✅
- Commands: Handle Tauri IPC only
- Application: Orchestrate business logic
- Domain: Define entities and rules
- Infrastructure: Provide data/services

### Testability ✅
- Domain: Testable (no dependencies)
- Application: Testable (no Tauri)
- Commands: Thin (little to test)
- Infrastructure: Mockable

### Maintainability ✅
- Each layer has single responsibility
- Clear module boundaries
- Explicit imports show dependencies
- Functions are reusable

### Scalability ✅
- Easy to add new services
- Easy to migrate infrastructure
- Easy to add error handling
- Easy to extend with logging
