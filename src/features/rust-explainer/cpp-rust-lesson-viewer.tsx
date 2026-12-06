import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { CppRustLesson } from "./dtos/cpp-rust-learning";

export function CppRustLessonViewer({
  lessons,
  next,
}: {
  lessons: CppRustLesson[];
  next: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [linkError, setLinkError] = useState<string | null>(null);
  const lesson = lessons[index];

  return (
    <Card className="w-[min(90vw,48rem)]">
      <CardHeader>
        <CardDescription>Lesson {index + 1} of {lessons.length}</CardDescription>
        <CardTitle>{lesson.title}</CardTitle>
        <CardDescription>{lesson.concept}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <CodeExample title="C++" code={lesson.cpp_example} />
          <CodeExample title="Rust" code={lesson.rust_example} />
        </div>
        <p className="rounded-md bg-muted p-3">{lesson.key_takeaway}</p>
        <details className="rounded-md border p-3">
          <summary className="cursor-pointer font-medium">From the Rust Book</summary>
          <ScrollArea>
            <p className="mt-2 text-sm text-muted-foreground">{lesson.rust_book_excerpt}</p>
          </ScrollArea>
        </details>
        <p className="flex flex-wrap gap-4 text-sm">
          <SourceLink
            href={lesson.rust_book_url}
            label="Official Rust Book"
            onError={() => setLinkError("Could not open this link in your web browser.")}
          />
          <SourceLink
            href={lesson.cpp_reference_url}
            label="C++ reference"
            onError={() => setLinkError("Could not open this link in your web browser.")}
          />
        </p>
        {linkError && <p role="alert" className="text-sm text-destructive">{linkError}</p>}
      </CardContent>
      <CardFooter className="flex-wrap justify-between gap-2">
        <Button variant="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          <ChevronLeft /> Previous
        </Button>
        <Button variant="outline" disabled={index === lessons.length - 1} onClick={() => setIndex(index + 1)}>
          Next lesson <ChevronRight />
        </Button>
        {next}
      </CardFooter>
    </Card>
  );
}

function CodeExample({ title, code }: { title: string; code: string }) {
  return (
    <section className="min-w-0">
      <h3 className="mb-1 font-medium">{title}</h3>
      <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs"><code>{code}</code></pre>
    </section>
  );
}

function SourceLink({
  href,
  label,
  onError,
}: {
  href: string;
  label: string;
  onError: () => void;
}) {
  return (
    <a
      className="inline-flex items-center gap-1 underline underline-offset-4"
      href={href}
      onClick={(event) => {
        event.preventDefault();
        void openUrl(href).catch((error: unknown) => {
          console.error("Failed to open external link", error);
          onError();
        });
      }}
    >
      {label}<ExternalLink className="size-3" />
    </a>
  );
}
