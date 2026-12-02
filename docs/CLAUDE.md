# Claude.md — Engineering Standards & Best Practices
## Rust + Tauri 2 + React + TypeScript + Vite + shadcn/ui

**This project is intended to be a Rust explainator visually AND a Rust-Tauri-React-Shadcn's best practices explainator by source code and structure**.

**Document Type:** Engineering Standards & AI Development Instructions  
**Architecture:** Clean Architecture / Feature-Based Architecture  
**Application Type:** Desktop Application  
**Backend:** Rust  
**Desktop Runtime:** Tauri 2  
**Frontend:** React + TypeScript  
**Build Tool:** Vite  
**UI Framework:** shadcn/ui + Tailwind CSS  

---

# 1. Purpose and Scope

This document defines the mandatory architectural principles, coding standards, security requirements, development practices, and testing strategies for applications built using:

- Rust
- Tauri 2
- React
- TypeScript
- Vite
- shadcn/ui
- Tailwind CSS

These rules apply to:

1. AI coding assistants, including Claude Code.
2. Software engineers contributing to the project.
3. Code generation and refactoring.
4. Architecture and implementation decisions.
5. Code reviews and quality assurance.

## 1.1 Primary Objectives

The application must be:

- Secure by design.
- Modular and maintainable.
- Scalable as new features are introduced.
- Testable at every architectural layer.
- Efficient in memory and CPU utilization.
- Consistent in coding style.
- Independent of unnecessary framework coupling.
- Accessible and user-friendly.
- Reliable across supported desktop platforms.

## 1.2 Mandatory Engineering Principles

The following principles are non-negotiable:

1. Rust is the authoritative backend and owns all critical business logic.
2. React is responsible for presentation and user interaction.
3. Tauri is the controlled communication bridge between frontend and backend.
4. Business logic must never be implemented inside Tauri command handlers.
5. Frontend validation must never replace backend validation.
6. Sensitive information must never be exposed to the frontend.
7. Every feature must have clearly defined responsibilities.
8. Every important business operation must be independently testable.
9. All external inputs must be validated.
10. Security must be considered throughout the development lifecycle.

---

# 2. Technology Responsibilities

Each technology must have a clearly defined responsibility.

| Technology | Responsibility |
|---|---|
| Rust | Business logic, application services, security, processing, persistence |
| Tauri | Desktop runtime, IPC, native OS integration, permissions |
| React | UI composition, rendering, user interactions |
| TypeScript | Static typing and frontend contracts |
| Vite | Frontend development and production bundling |
| shadcn/ui | Reusable accessible UI components |
| Tailwind CSS | Styling and design system |
| Tokio | Asynchronous Rust execution when required |
| Serde | Serialization and deserialization |
| Tracing | Structured logging and diagnostics |
| Vitest | Frontend unit testing |

## 2.1 Separation of Responsibilities

The following responsibilities must never be mixed:

- React must not implement security-critical business rules.
- React must not directly access backend databases.
- Tauri command handlers must not contain complex business logic.
- Domain logic must not depend on Tauri.
- Domain logic must not depend on React.
- UI components must not directly implement persistence logic.
- Infrastructure implementations must not leak into the Domain layer.

---

# 3. Architecture: Clean Architecture

Use Clean Architecture or a lightweight layered architecture for the Rust backend.

The architecture must enforce dependency inversion.

## 3.1 Architectural Layers

### Domain Layer

Contains:

- Business entities.
- Value objects.
- Domain models.
- Domain services.
- Business rules.
- Domain errors.
- Domain invariants.

Rules:

- Must not depend on Tauri.
- Must not depend on React.
- Must not depend on database implementations.
- Must not depend on filesystem implementations.
- Must not depend on external infrastructure libraries unless absolutely necessary.
- Must remain independently testable.

### Application Layer

Contains:

- Use cases.
- Application services.
- Business operation orchestration.
- Repository and infrastructure ports.
- Application-level DTOs where appropriate.
- Application errors.

Rules:

- Depends on Domain.
- Defines interfaces required by application operations.
- Must not depend on Tauri commands.
- Must not directly instantiate infrastructure implementations.
- Must coordinate business operations.

### Infrastructure Layer

Contains:

- Database implementations.
- Filesystem implementations.
- Cryptographic libraries.
- External APIs.
- Hardware integration.
- Operating system integrations.
- Repository implementations.
- Persistence mechanisms.

Rules:

- Implements interfaces defined by Application.
- Must not contain presentation logic.
- Must not depend on React.
- Must not depend on Tauri command handlers.

### Commands Layer

Contains:

- Tauri command handlers.
- IPC request and response handling.
- Input deserialization.
- Application service invocation.
- Application error conversion.

Rules:

- Commands must remain thin.
- Commands must not implement business rules.
- Commands must not directly access databases.
- Commands must validate or delegate validation of incoming data.
- Commands must return predictable response structures.

### State Layer

Contains:

- Shared application state.
- Application service registration.
- Runtime configuration.
- Managed service instances.

Rules:

- Avoid unnecessary global mutable state.
- Use appropriate synchronization primitives.
- Do not expose internal state directly to the frontend.

## 3.2 Dependency Direction

The expected dependency direction is:

    Tauri Commands
          |
          v
      Application
          |
          v
        Domain

    Infrastructure
          |
          +---- Implements Application interfaces

Infrastructure must not become a dependency of Domain.

## 3.3 Recommended Rust Project Structure

    src-tauri/
    ├── Cargo.toml
    ├── build.rs
    ├── tauri.conf.json
    │
    ├── capabilities/
    │   └── default.json
    │
    └── src/
        ├── main.rs
        ├── lib.rs
        │
        ├── commands/
        │   ├── mod.rs
        │   ├── user_commands.rs
        │   └── settings_commands.rs
        │
        ├── domain/
        │   ├── mod.rs
        │   ├── entities/
        │   ├── value_objects/
        │   ├── services/
        │   └── errors/
        │
        ├── application/
        │   ├── mod.rs
        │   ├── use_cases/
        │   ├── services/
        │   ├── ports/
        │   ├── dto/
        │   └── errors/
        │
        ├── infrastructure/
        │   ├── mod.rs
        │   ├── database/
        │   ├── filesystem/
        │   ├── crypto/
        │   ├── repositories/
        │   └── external_services/
        │
        └── state/
            ├── mod.rs
            └── app_state.rs

This structure is a starting point, not a requirement to create empty folders. Add modules as actual requirements emerge.

---

# 4. Rust Coding Standards

## 4.1 General Rules

- Follow official Rust conventions.
- Use meaningful module, function, variable, and type names.
- Prefer explicit types where they improve readability.
- Avoid unnecessary cloning.
- Avoid unnecessary allocations.
- Prefer ownership and borrowing over shared mutable state.
- Use `Result<T, E>` for recoverable errors.
- Avoid `unwrap()` and `expect()` in production execution paths.
- Avoid unnecessary `unsafe` blocks.
- Document public APIs.
- Keep functions focused and reasonably small.
- **Maximum file size: 80 lines** — Rust files must not exceed 80 lines of code. Split larger modules into focused submodules. This ensures readability, testability, and adherence to single responsibility principle.

## 4.2 Error Handling

Use:

- `thiserror` for structured application and domain errors.
- `anyhow` where flexible error context is appropriate, particularly at application boundaries.
- Explicit error mapping between architectural layers.

Never expose raw internal errors or stack traces to the frontend.

Use a standardized error representation:

    {
      "code": "VALIDATION_ERROR",
      "message": "The supplied input is invalid.",
      "details": null
    }

Suggested error codes:

- VALIDATION_ERROR
- NOT_FOUND
- ALREADY_EXISTS
- PERMISSION_DENIED
- UNAUTHORIZED
- OPERATION_FAILED
- DATABASE_ERROR
- CRYPTOGRAPHIC_ERROR
- DEVICE_ERROR
- TIMEOUT
- INTERNAL_ERROR

Error messages shown to users must be safe and understandable.

Detailed diagnostics should be written to application logs.

## 4.3 Asynchronous Programming

Use Tokio when asynchronous execution is required.

Rules:

- Use async operations for appropriate I/O-bound workloads.
- Never block the UI while performing lengthy operations.
- Do not perform expensive CPU operations on asynchronous executor threads.
- Use `spawn_blocking` or dedicated worker threads for appropriate CPU-intensive work.
- Avoid holding standard mutex guards across `.await`.
- Prefer message passing when shared mutable state becomes complicated.

Do not introduce asynchronous complexity into simple synchronous operations without justification.

## 4.4 Shared State

Use synchronization primitives appropriately:

| Primitive | Appropriate use |
|---|---|
| Arc | Shared ownership |
| Mutex | Exclusive access |
| RwLock | Multiple readers and occasional writers |
| tokio::sync::Mutex | Asynchronous locking requirements |
| Atomic types | Simple atomic state |

Avoid unnecessary global state.

Prefer dependency injection and explicit ownership.

## 4.5 Recommended Rust Libraries

Choose libraries based on actual requirements.

| Requirement | Library |
|---|---|
| Serialization | serde |
| JSON | serde_json |
| Async runtime | tokio |
| Structured errors | thiserror |
| Flexible error context | anyhow |
| Logging | tracing |
| Logging subscriber | tracing-subscriber |
| Temporary secret handling | zeroize |
| UUID | uuid |
| Time handling | time or chrono |
| Validation | validator |
| Async traits | async-trait, when needed |

Do not introduce dependencies simply because they are popular.

Evaluate maintenance status, security, compatibility, and license before introducing a new dependency.

---

# 5. Tauri 2 Best Practices

## 5.1 Tauri Responsibilities

Tauri must act as the desktop application runtime and communication boundary.

Use it for:

- Application lifecycle.
- Window management.
- Native dialogs.
- Filesystem integration.
- IPC communication.
- Notifications.
- OS integrations.
- Plugin management.

Do not use Tauri as the location for business logic.

## 5.2 IPC Communication

Use Tauri commands for request/response operations.

Use Tauri events for asynchronous notifications.

Use Tauri Channels when streaming data or progress updates is more appropriate.

### Commands

Examples:

- get_user
- create_user
- delete_user
- validate_document
- sign_document
- get_application_settings

### Events

Examples:

- operation_started
- operation_progress
- operation_completed
- operation_failed
- device_disconnected

Do not use events as a replacement for normal request/response communication.

## 5.3 Command Handler Rules

Every command must:

1. Accept explicitly defined arguments.
2. Validate external input.
3. Delegate to an Application use case or service.
4. Convert errors into a standardized representation.
5. Return a predictable response.
6. Avoid exposing internal application state.

Example:

    #[tauri::command]
    pub async fn get_user(
        id: String,
        service: tauri::State<'_, UserService>,
    ) -> Result<UserDto, AppError> {
        service.get_user(id).await
    }

The service must own the actual application operation.

## 5.4 IPC DTO Contracts

Use dedicated DTOs rather than exposing Domain entities.

Rules:

- Use Serde serialization.
- Use consistent camelCase JSON properties.
- Keep request and response models explicit.
- Avoid leaking infrastructure implementation details.
- Document breaking contract changes.
- Avoid unbounded payload sizes.
- Validate all incoming data in Rust.

Frontend TypeScript types must correspond to actual backend contracts.

Do not assume that a TypeScript interface provides runtime validation.

Use Zod or another runtime validator where appropriate.

For larger projects, consider generating TypeScript bindings from Rust types using an appropriate maintained Tauri-compatible solution.

## 5.5 Tauri Managed State

Register shared services through Tauri managed state.

Examples:

- Application services.
- Database connection pools.
- Configuration providers.
- Device managers.

Do not store large application datasets in global mutable state when a repository or dedicated service is more appropriate.

---

# 6. Tauri Security Standards

Security is a mandatory architectural requirement.

## 6.1 Least Privilege

Every Tauri capability must grant only the permissions required by its intended functionality.

Rules:

- Never grant unrestricted filesystem access unnecessarily.
- Never enable unnecessary shell execution permissions.
- Avoid unrestricted process execution.
- Restrict window capabilities.
- Review every installed Tauri plugin.
- Remove unused permissions.
- Keep permissions explicit and documented.

## 6.2 Capabilities

Use Tauri 2 capability configuration.

Example:

    {
      "$schema": "../gen/schemas/desktop-schema.json",
      "identifier": "default",
      "description": "Application default permissions",
      "windows": ["main"],
      "permissions": [
        "core:default",
        "dialog:default"
      ]
    }

This is illustrative. The actual permission list must match application requirements.

Never add broad permissions just to make an implementation work.

## 6.3 Content Security Policy

Configure a restrictive Content Security Policy.

Rules:

- Avoid wildcard resource policies.
- Avoid `unsafe-eval`.
- Avoid unnecessary `unsafe-inline`.
- Restrict external connections.
- Avoid remote scripts and CDN dependencies.
- Allow only required resource origins.
- Review CSP changes during code review.

Do not disable CSP to fix development or production problems.

## 6.4 Secret Management

Never expose the following to React:

- Private keys.
- Passwords.
- Authentication tokens.
- Database credentials.
- Cryptographic secrets.
- Sensitive hardware credentials.

Keep sensitive operations and secrets inside Rust.

Use operating-system credential storage when appropriate.

For sensitive temporary memory:

- Minimize secret lifetime.
- Avoid unnecessary copies.
- Use zeroization where applicable.
- Never log secret values.
- Understand that zeroization does not guarantee complete removal of all copies from process memory.

## 6.5 Input Validation

Frontend validation is for usability.

Backend validation is mandatory for security and correctness.

Validate:

- Data types.
- Input length.
- File sizes.
- File formats.
- Paths.
- Identifiers.
- Permissions.
- Operation parameters.
- External device responses.

Never trust a frontend-provided file path or authorization decision without backend verification.

## 6.6 Dependency Security

- Audit Rust dependencies.
- Audit npm dependencies.
- Review Tauri plugin permissions.
- Keep dependencies updated.
- Avoid abandoned libraries.
- Pin and lock production dependencies.
- Review transitive dependencies.
- Do not introduce untrusted binaries.

---

# 7. React + TypeScript Architecture

## 7.1 Feature-Based Architecture

Organize frontend code by application feature.

Avoid organizing the entire application exclusively by file type.

Recommended structure:

    src/
    ├── app/
    │   ├── App.tsx
    │   ├── router.tsx
    │   └── providers.tsx
    │
    ├── components/
    │   ├── ui/
    │   └── shared/
    │
    ├── features/
    │   ├── authentication/
    │   │   ├── components/
    │   │   ├── hooks/
    │   │   ├── services/
    │   │   ├── types/
    │   │   └── index.ts
    │   │
    │   ├── dashboard/
    │   ├── settings/
    │   └── users/
    │
    ├── hooks/
    ├── lib/
    ├── services/
    │   └── tauri/
    ├── stores/
    ├── types/
    └── styles/

Each feature must own its relevant:

- Components.
- Hooks.
- Services.
- Types.
- Feature-specific utilities.

Shared functionality should be placed in shared modules only when it is genuinely reusable.

## 7.2 Component Design

React components must:

- Have a single clear responsibility.
- Prefer composition over complicated inheritance-like patterns.
- Avoid unnecessarily large components.
- Avoid mixing presentation with persistence.
- Use descriptive names.
- Keep props explicit and typed.
- Handle loading, error, empty, and success states.
- Remain reusable where appropriate.
- **Maximum file size: 80 lines** — React component files must not exceed 80 lines. Extract sub-components, hooks, and utilities into separate files. This maintains component clarity and testability.

Do not create abstractions for hypothetical future requirements.

## 7.3 TypeScript Standards

Enable strict TypeScript.

Recommended compiler settings:

    {
      "compilerOptions": {
        "strict": true,
        "noUnusedLocals": true,
        "noUnusedParameters": true,
        "noFallthroughCasesInSwitch": true
      }
    }

Rules:

- Avoid `any`.
- Prefer `unknown` for values of uncertain types.
- Use explicit interfaces or types for important contracts.
- Avoid unsafe type assertions.
- Avoid unnecessary non-null assertions.
- Keep backend DTOs and frontend types synchronized.
- Use discriminated unions for complex state and error types.

## 7.4 State Management

Choose the simplest suitable solution.

| Requirement | Recommended tool |
|---|---|
| Local component state | useState |
| Complex local state | useReducer |
| Shared UI state | Zustand |
| Backend asynchronous state | TanStack Query |
| Form management | React Hook Form |
| Form validation | Zod |

Rules:

- Avoid unnecessary global state.
- Do not duplicate backend state unnecessarily.
- Do not store derived data if it can be calculated.
- Keep temporary UI state local.
- Keep server/backend state separate from UI state.
- Avoid introducing multiple overlapping state management libraries.

## 7.5 Service Layer

Never put IPC communication directly into every UI component.

Centralize Tauri communication.

Example:

    // services/tauri/user-service.ts

    import { invoke } from "@tauri-apps/api/core";

    export interface UserDto {
      id: string;
      username: string;
    }

    export async function getUser(
      id: string
    ): Promise<UserDto> {
      return invoke<UserDto>("get_user", { id });
    }

Components should consume services through hooks or application-level abstractions.

## 7.6 React Performance

- Avoid unnecessary component re-rendering.
- Use memoization when profiling justifies it.
- Use pagination for large datasets.
- Use virtualization for large lists.
- Avoid expensive calculations during every render.
- Clean up subscriptions and event listeners.
- Avoid unnecessary state duplication.

Do not use `useMemo` and `useCallback` everywhere without a reason.

---

# 8. Vite Best Practices

Vite is responsible for frontend development and production bundling.

Rules:

1. Use the official React + TypeScript integration.
2. Configure the `@/` path alias consistently.
3. Keep frontend configuration separate from Rust configuration.
4. Keep development and production behavior explicit.
5. Run TypeScript checks independently of the Vite build.
6. Use environment variables only for non-sensitive frontend configuration.
7. Avoid unnecessary Vite plugins.

## 8.1 Environment Variables

Example:

    VITE_APP_NAME=MyDesktopApp

Never expose secrets through `VITE_` environment variables.

Vite exposes these values to frontend code and they must be treated as public.

Sensitive configuration belongs in Rust.

## 8.2 Build Validation

The frontend build must be accompanied by TypeScript checking.

Remember that Vite transpilation does not replace TypeScript type checking.

Use:

    npx tsc --noEmit
    npm run build

---

# 9. shadcn/ui and Tailwind CSS Standards

## 9.1 Design System

Use shadcn/ui as the foundation of the application's component design system.

Rules:

- Prefer existing shadcn components.
- Keep shared UI components in `components/ui`.
- Keep application-specific components in `components/shared` or feature folders.
- Customize existing components when necessary.
- Avoid unnecessary duplication.
- Use consistent spacing and typography.
- Use semantic design tokens.
- Support light and dark themes.
- Maintain accessibility.

## 9.2 Component Organization

    components/
    ├── ui/
    │   ├── button.tsx
    │   ├── input.tsx
    │   ├── dialog.tsx
    │   ├── dropdown-menu.tsx
    │   ├── table.tsx
    │   └── ...
    │
    └── shared/
        ├── app-sidebar.tsx
        ├── app-header.tsx
        ├── page-container.tsx
        ├── confirm-dialog.tsx
        └── loading-state.tsx

## 9.3 Common Components

Use components according to their intended purpose.

| Component | Purpose |
|---|---|
| Button | Actions |
| Card | Grouped information |
| Dialog | Forms and confirmations |
| Alert Dialog | Destructive confirmations |
| Input | Text entry |
| Select | Selection |
| Form | Data entry |
| Table | Tabular data |
| Tabs | Section navigation |
| Tooltip | Additional information |
| Sonner | Notifications |
| Sheet | Side panels |
| Command | Command palette |
| Skeleton | Loading states |
| Badge | Status indicators |

## 9.4 Accessibility

Every interactive component must consider:

- Keyboard navigation.
- Focus management.
- Visible focus indicators.
- Screen reader compatibility.
- Semantic HTML.
- Appropriate ARIA attributes.
- Accessible validation messages.
- Sufficient contrast.

Do not sacrifice accessibility for visual appearance.

## 9.5 Styling

Use Tailwind CSS and shared design tokens.

Avoid:

- Excessive inline styles.
- Repeated arbitrary values.
- Duplicated CSS.
- Inconsistent colors.
- Inconsistent spacing.
- Hardcoded theme colors when semantic tokens are available.

---

# 10. Error Handling and Logging

## 10.1 Structured Logging

Use Rust `tracing` and `tracing-subscriber`.

Recommended levels:

| Level | Purpose |
|---|---|
| ERROR | Unexpected failures |
| WARN | Recoverable problems |
| INFO | Important application events |
| DEBUG | Diagnostic information |
| TRACE | Detailed execution information |

Logs should contain useful contextual information without exposing sensitive data.

## 10.2 Error Handling Across Layers

Errors must be handled consistently.

Expected flow:

    Infrastructure Error
           |
           v
    Application Error
           |
           v
    Tauri Command Error
           |
           v
    Frontend Error Handler
           |
           v
    User-Friendly Message

Never display raw database errors, stack traces, private paths, or cryptographic internals directly to users.

## 10.3 Security Logging

Never log:

- Passwords.
- Private keys.
- Authentication tokens.
- Full sensitive documents.
- Database credentials.
- Secret cryptographic material.

Security-sensitive operations should generate appropriate audit records when required by the application.

Audit logging and diagnostic logging must remain conceptually separate.

---

# 11. Testing Strategy

Every architectural layer must be independently testable.

## 11.1 Testing Levels

| Layer | Testing | Recommended tools |
|---|---|---|
| Domain | Unit tests | Rust built-in tests |
| Application | Unit tests | Rust built-in tests |
| Infrastructure | Integration tests | cargo test |
| Tauri Commands | Command integration tests | Tauri testing utilities |
| React Components | Component tests | Vitest + Testing Library |
| Frontend Logic | Unit tests | Vitest |
| Desktop Application | E2E tests | WebdriverIO / supported Tauri driver |

## 11.2 Mandatory Testing Rules

- Test business rules independently of Tauri.
- Test application services using mocked dependencies.
- Test infrastructure integrations.
- Test IPC success and failure scenarios.
- Test invalid input.
- Test permission boundaries.
- Test application startup and shutdown.
- Test important user workflows.
- Test supported operating systems.

## 11.3 Test Quality

Tests must:

- Be deterministic.
- Avoid unnecessary external dependencies.
- Have meaningful assertions.
- Cover error conditions.
- Avoid depending on execution order.
- Use realistic test fixtures.

Do not write tests merely to increase coverage percentages.

The objective is to verify actual application behavior.

---

# 12. Performance and Resource Management

The application must avoid unnecessary CPU, memory, and I/O consumption.

Rules:

1. Avoid blocking the main UI thread.
2. Avoid expensive synchronous operations in asynchronous execution contexts.
3. Avoid unnecessary serialization of large datasets.
4. Use pagination for large result sets.
5. Use streaming when appropriate.
6. Avoid unnecessary cloning.
7. Use efficient data structures.
8. Release resources when no longer required.
9. Clean up event subscriptions.
10. Avoid excessive background threads.

Performance optimizations must be based on measurement rather than assumptions.

---

# 13. Dependency Management

## 13.1 Rust Dependencies

- Use Cargo for dependency management.
- Commit `Cargo.lock`.
- Use compatible dependency versions.
- Audit dependency security.
- Review licenses.
- Avoid unnecessary dependencies.
- Prefer actively maintained libraries.
- Avoid untrusted binary dependencies.

## 13.2 JavaScript Dependencies

- Use npm or the project's established package manager consistently.
- Commit the appropriate lockfile.
- Use reproducible installation commands.
- Audit dependencies.
- Avoid unnecessary runtime packages.
- Avoid abandoned UI libraries.
- Prefer official integrations.

Never introduce a new dependency without understanding why it is needed.

---

# 14. Code Quality and Formatting

## 14.0 Maximum File Size Rule

**All code files must not exceed 80 lines of code.** This is a mandatory constraint that ensures:

- **Readability**: Smaller files are easier to understand at a glance
- **Testability**: Focused files have fewer dependencies and are easier to test
- **Maintainability**: Clear boundaries between responsibilities reduce bugs
- **Single Responsibility**: Forces proper module decomposition
- **Code Review**: Easier and faster to review during PR process

**How to comply:**

- **For Rust**: Split modules into separate files using `mod` declarations. Each validator, service, or domain type should be in its own file.
- **For React**: Extract components, hooks, and utilities into separate files. Use barrel exports (index.ts) for clean imports.
- **For TypeScript**: Use separate files for types, utils, services, and constants.

**Exceptions (rare):**

- Generated code
- Auto-formatted configuration files
- Files exclusively containing test code (keep tests close to implementation)

**Enforcement:**

Code review checklist:
- [ ] Does this file exceed 80 lines?
- [ ] Can any functions or components be extracted to separate files?
- [ ] Are there multiple responsibilities in this file?

## 14.1 Rust

Mandatory checks:

    cargo fmt --all -- --check

    cargo clippy --all-targets --all-features -- -D warnings

    cargo test --workspace

All new Rust code must pass formatting, linting, and applicable tests.

## 14.2 Frontend

Recommended checks:

    npx prettier --check .

    npx eslint .

    npx tsc --noEmit

    npx vitest run

    npm run build

Adapt commands to the scripts actually defined in `package.json`.

## 14.3 Code Review Standards

Every code change must be reviewed for:

- Architectural consistency.
- Correct dependency direction.
- Security implications.
- Error handling.
- Type safety.
- Resource management.
- Test coverage.
- Naming and readability.
- Performance implications.
- Backward compatibility.

---

# 15. CI/CD Standards

Automated quality checks must run before merging changes.

Recommended pipeline:

    Pull Request
         |
         v
    Dependency Validation
         |
         v
    Rust Formatting
         |
         v
    Rust Clippy
         |
         v
    Rust Tests
         |
         v
    Frontend Formatting
         |
         v
    ESLint
         |
         v
    TypeScript Check
         |
         v
    Frontend Tests
         |
         v
    Production Build
         |
         v
    Security / Dependency Audit
         |
         v
    Merge Approval

Production releases must:

- Use reproducible builds.
- Use controlled versioning.
- Sign production binaries where applicable.
- Protect release credentials.
- Preserve build artifacts.
- Include release notes.
- Be tested on supported platforms.

---

# 16. Git and Development Workflow

Use a consistent Git workflow.

Recommended branch naming:

- `main`
- `develop`
- `feature/<feature-name>`
- `fix/<issue-name>`
- `refactor/<module-name>`
- `hotfix/<issue-name>`

Commit messages should be descriptive.

Examples:

    feat(authentication): implement user login

    fix(crypto): handle invalid certificate

    refactor(database): separate repository implementation

    test(authentication): add login failure tests

    docs(architecture): update dependency rules

Never commit:

- Secrets.
- Private keys.
- Passwords.
- Local machine configuration.
- Temporary build artifacts.
- Unnecessary generated files.

---

# 17. Recommended Complete Project Structure

Use the following structure as the default starting point for medium-to-large applications.

    my-desktop-app/
    │
    ├── src/
    │   ├── app/
    │   ├── components/
    │   │   ├── ui/
    │   │   └── shared/
    │   ├── features/
    │   ├── hooks/
    │   ├── lib/
    │   ├── services/
    │   │   └── tauri/
    │   ├── stores/
    │   ├── types/
    │   └── styles/
    │
    ├── src-tauri/
    │   ├── capabilities/
    │   ├── permissions/
    │   ├── icons/
    │   ├── src/
    │   │   ├── commands/
    │   │   ├── domain/
    │   │   ├── application/
    │   │   ├── infrastructure/
    │   │   ├── state/
    │   │   ├── lib.rs
    │   │   └── main.rs
    │   ├── Cargo.toml
    │   └── tauri.conf.json
    │
    ├── tests/
    │   ├── e2e/
    │   └── fixtures/
    │
    ├── docs/
    │   ├── architecture.md
    │   ├── security.md
    │   └── development.md
    │
    ├── .github/
    │   └── workflows/
    │
    ├── components.json
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── Cargo.lock
    └── README.md

Do not create unnecessary modules or empty directories. Adapt the structure as the application evolves while preserving architectural boundaries.

---

# 18. Mandatory Instructions for Claude Code / AI Coding Agents

The following rules apply whenever an AI coding assistant works on this repository.

## 18.1 Before Implementing Anything

The AI assistant MUST:

1. Inspect the existing repository structure.
2. Read `Cargo.toml` and `package.json`.
3. Inspect the Tauri configuration.
4. Understand the existing architectural layers.
5. Identify existing reusable components and services.
6. Check the existing coding conventions.
7. Understand the requested feature before changing code.
8. Identify affected modules and dependencies.

Do not assume the project is a blank application.

Do not introduce an entirely new architecture without first understanding the existing one.

## 18.2 During Implementation

The AI assistant MUST:

- Follow the architectural boundaries.
- Reuse existing functionality.
- Avoid unnecessary dependencies.
- Keep changes focused.
- Use strict TypeScript.
- Follow Rust conventions.
- Handle errors explicitly.
- Validate external inputs.
- Preserve existing functionality.
- Add or update appropriate tests.
- Update documentation when necessary.
- Avoid unrelated refactoring.

Never bypass security restrictions to make a feature work.

Never implement business rules in React merely because it is easier.

Never expose sensitive data through IPC.

## 18.3 Before Completing a Task

The AI assistant MUST:

1. Review all modified files.
2. Check for architectural violations.
3. Run applicable Rust formatting and linting.
4. Run relevant Rust tests.
5. Run frontend linting.
6. Run TypeScript checks.
7. Run relevant frontend tests.
8. Run production builds when appropriate.
9. Report any checks that could not be completed.
10. Summarize implementation decisions and important limitations.

Never claim that a test passed if it was not actually executed.

Never silently ignore compilation or test failures.

## 18.4 Handling Uncertainty

When requirements are ambiguous:

- Do not invent critical business rules.
- Ask for clarification when a decision affects security or correctness.
- Prefer the simplest solution that satisfies the documented requirements.
- Document assumptions.
- Avoid unnecessary abstractions.
- Do not change existing behavior without justification.

## 18.5 Existing Code Protection

Before modifying an existing feature:

- Understand its current behavior.
- Identify its dependencies.
- Preserve public contracts unless a breaking change is explicitly required.
- Avoid modifying unrelated modules.
- Add regression tests when changing existing behavior.

---

# 19. Anti-Patterns: Strictly Avoid

The following practices are prohibited unless there is a documented and justified exception.

| Anti-pattern | Why it is prohibited |
|---|---|
| Business logic inside Tauri commands | Violates separation of concerns |
| Business logic inside React | Violates backend authority |
| Database access from React | Exposes architectural internals |
| Exposing secrets through IPC | Security risk |
| Unrestricted Tauri permissions | Excessive attack surface |
| Using `unwrap()` throughout production code | Uncontrolled failures |
| Using `any` excessively | Defeats TypeScript safety |
| Giant React components | Difficult maintenance |
| Giant Rust modules | Difficult maintenance |
| Excessive global state | Tight coupling |
| Duplicated UI components | Inconsistent design |
| Unnecessary dependencies | Increased complexity |
| Blocking long-running operations | Poor responsiveness |
| Ignoring errors | Unreliable application |
| Skipping tests | Increased regression risk |
| Disabling CSP to fix issues | Weakens security |
| Hardcoding secrets | Credential exposure |
| Blind dependency upgrades | Compatibility and security risks |

---

# 20. Definition of Done

A feature is not considered complete until all applicable requirements are satisfied.

## Architecture

- [ ] Correct architectural layer.
- [ ] Dependency direction preserved.
- [ ] No unnecessary coupling.
- [ ] Existing functionality preserved.

## Rust

- [ ] Appropriate error handling.
- [ ] Input validation.
- [ ] No unnecessary cloning.
- [ ] No unnecessary blocking operations.
- [ ] Rust formatting passes.
- [ ] Clippy passes.
- [ ] Relevant tests pass.

## Tauri

- [ ] IPC contract is explicit.
- [ ] Commands are thin.
- [ ] Permissions are minimal.
- [ ] Capabilities are reviewed.
- [ ] Sensitive data remains protected.
- [ ] Errors are safely serialized.

## React / TypeScript

- [ ] Components have clear responsibilities.
- [ ] Types are explicit.
- [ ] No unnecessary `any`.
- [ ] Loading, error, and empty states handled.
- [ ] IPC communication uses services.
- [ ] TypeScript checks pass.
- [ ] ESLint passes.

## UI / UX

- [ ] shadcn/ui components reused appropriately.
- [ ] Design tokens followed.
- [ ] Responsive layout where applicable.
- [ ] Keyboard accessibility considered.
- [ ] Light and dark themes supported where required.
- [ ] User feedback provided for important operations.

## Testing and Documentation

- [ ] Relevant unit tests added or updated.
- [ ] Relevant integration tests added or updated.
- [ ] Frontend tests pass.
- [ ] Production build passes.
- [ ] Documentation updated where necessary.
- [ ] Limitations and assumptions documented.

---

# 21. Official Technical References

Use official documentation as the primary source of truth.

## Rust

- Rust Book: https://doc.rust-lang.org/book/
- Rust Standard Library: https://doc.rust-lang.org/std/
- Cargo: https://doc.rust-lang.org/cargo/
- Clippy: https://doc.rust-lang.org/clippy/

## Tauri 2

- Official Documentation: https://v2.tauri.app/
- Security: https://v2.tauri.app/security/
- Calling Rust from Frontend: https://v2.tauri.app/develop/calling-rust/
- Capabilities: https://v2.tauri.app/security/capabilities/
- State Management: https://v2.tauri.app/develop/state-management/

## React and TypeScript

- React: https://react.dev/
- TypeScript: https://www.typescriptlang.org/docs/

## Vite

- Official Documentation: https://vite.dev/guide/

## shadcn/ui

- Official Documentation: https://ui.shadcn.com/

## Tailwind CSS

- Official Documentation: https://tailwindcss.com/docs

## Testing

- Vitest: https://vitest.dev/
- Testing Library: https://testing-library.com/docs/
- Tokio: https://tokio.rs/
- Tracing: https://docs.rs/tracing/latest/tracing/

---

# 22. Final Engineering Philosophy

The primary objective is not simply to make the application work.

The objective is to build an application that is:

- Correct.
- Secure.
- Maintainable.
- Testable.
- Efficient.
- Extensible.
- Understandable by other developers.

Always prioritize:

**Security > Correctness > Maintainability > Performance > Convenience**

Do not sacrifice architectural integrity for short-term implementation speed.

Do not introduce complexity without a clear requirement.

Do not duplicate functionality when a suitable abstraction already exists.

Every implementation decision should have a clear technical justification.

**Build a professional desktop application, not just a collection of Rust commands and React components.**
