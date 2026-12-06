# Rust Explainator

A desktop application built with Rust, Tauri 2, React, TypeScript, Vite,
Tailwind CSS, and shadcn/ui. The frontend presents a short interactive
introduction to Rust ownership and borrowing.
The explainer includes a multiple-choice borrowing quiz; select all applicable
answers and submit them for validation before continuing.
It also includes a C++-to-Rust learning card with navigable syntax examples.
The card loads official Rust Book excerpts over the network through the Rust
backend, so an internet connection is required to load its lessons.

## Project structure

- `src/app` contains application composition.
- `src/features/rust-explainer` owns the Rust explainer UI and IPC services.
- `src/components/ui` contains reusable shadcn/ui component implementations.
- `src/components/custom` contains application-specific components composed from
  those shared UI components.
- `src/styles` contains global design tokens and styles.
- `src-tauri/src` contains the explainer content, quiz validation, and Tauri
  runtime entry points. Add backend layers
  when application behavior requires them; do not put business logic in
  commands.

## shadcn/ui components used

The application uses these components in its feature and custom components:

- **Alert** and **AlertDescription** for quiz feedback.
- **Badge**, **Checkbox**, and **Label** for multiple-choice quiz answers.
- **Button**, **Card** (including its header, content, title, description, and
  footer), **Dialog** (including its trigger and content), and **Spinner**
  throughout the explainer and learning cards.
- **Input** for the normal quiz answer.
- **ScrollArea** for lesson examples.
- **Select** for choosing a comparison view.
- **Table** for Rust and C++ comparison data.

This list reflects components used by the application, not every implementation
present in `src/components/ui`.

## Development

Install dependencies with `npm install`, then start the frontend with
`npm run dev` or the desktop application with `npm run tauri dev`.

Run the TypeScript check and production build with `npm run build`.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
