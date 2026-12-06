import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { getCppRustLessons } from "../services/cpp-rust-learning-service";
import { CppRustLessonViewer } from "./cpp-rust-lesson-viewer";
import type { CppRustLesson } from "../types/cpp-rust-learning";

export function CppRustLearningCard({ next }: { next: ReactNode }) {
  const [lessons, setLessons] = useState<CppRustLesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getCppRustLessons()
      .then((result) => active && setLessons(result))
      .catch((reason: unknown) => {
        if (active) {
          setError(reason instanceof Error ? reason.message : String(reason));
        }
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [attempt]);

  if (loading) {
    return (
      <Card className="w-[min(90vw,48rem)]">
        <CardHeader>
          <Spinner className="size-6" />
          <CardTitle>C++ to Rust lessons</CardTitle>
          <CardDescription>Loading from the official Rust Book...</CardDescription>
        </CardHeader>
        <CardFooter>{next}</CardFooter>
      </Card>
    );
  }
  if (error) {
    return (
      <Card className="w-[min(90vw,48rem)]">
        <CardHeader>
          <CardTitle>Could not load lessons</CardTitle>
          <CardDescription>{error}</CardDescription>
          <Button onClick={() => setAttempt((value) => value + 1)}>Retry</Button>
        </CardHeader>
        <CardFooter>{next}</CardFooter>
      </Card>
    );
  }
  if (lessons.length === 0) {
    return (
      <Card className="w-[min(90vw,48rem)]">
        <CardHeader>
          <CardTitle>No lessons available</CardTitle>
        </CardHeader>
        <CardFooter>{next}</CardFooter>
      </Card>
    );
  }

  return <CppRustLessonViewer lessons={lessons} next={next} />;
}
