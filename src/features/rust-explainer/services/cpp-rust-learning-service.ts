import { invoke } from "@tauri-apps/api/core";
import type { CppRustLesson } from "../types/cpp-rust-learning";

export function getCppRustLessons(): Promise<CppRustLesson[]> {
  return invoke<CppRustLesson[]>("get_cpp_rust_lessons");
}
