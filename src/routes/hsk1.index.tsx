import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Lock } from "lucide-react";

export const Route = createFileRoute("/hsk1/")({
  component: HSK1,
  head: () => ({
    meta: [
      { title: "HSK 1 — Lessons" },
      { name: "description", content: "HSK 1 workbook lessons with listening and reading quizzes." },
    ],
  }),
});

const READY_LESSONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const;

const LESSONS = Array.from({ length: 15 }, (_, i) => {
  const n = i + 1;
  return { n, ready: (READY_LESSONS as readonly number[]).includes(n) };
});

const LESSON_PATH: Record<number, "/hsk1/lesson1" | "/hsk1/lesson2" | "/hsk1/lesson3" | "/hsk1/lesson4" | "/hsk1/lesson5" | "/hsk1/lesson6" | "/hsk1/lesson7" | "/hsk1/lesson8" | "/hsk1/lesson9" | "/hsk1/lesson10" | "/hsk1/lesson11" | "/hsk1/lesson12" | "/hsk1/lesson13" | "/hsk1/lesson14" | "/hsk1/lesson15"> = {
  1: "/hsk1/lesson1",
  2: "/hsk1/lesson2",
  3: "/hsk1/lesson3",
  4: "/hsk1/lesson4",
  5: "/hsk1/lesson5",
  6: "/hsk1/lesson6",
  7: "/hsk1/lesson7",
  8: "/hsk1/lesson8",
  9: "/hsk1/lesson9",
  10: "/hsk1/lesson10",
  11: "/hsk1/lesson11",
  12: "/hsk1/lesson12",
  13: "/hsk1/lesson13",
  14: "/hsk1/lesson14",
  15: "/hsk1/lesson15",
};



function HSK1() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All levels
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Choose a lesson
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Each lesson includes listening and reading practice from the HSK 1 workbook.
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {LESSONS.map((l) => {
            const card = (
              <Card
                className={`relative h-full p-4 transition ${
                  l.ready
                    ? "cursor-pointer border-2 bg-gradient-to-br from-primary/15 to-primary/5 hover:-translate-y-0.5 hover:shadow-lg"
                    : "border-dashed opacity-60"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {l.ready ? (
                    <BookOpen className="h-4 w-4" />
                  ) : (
                    <Lock className="h-3.5 w-3.5" />
                  )}
                  Lesson
                </div>
                <p className="mt-1 text-2xl font-bold">L{l.n}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {l.ready ? "Open →" : "Coming soon"}
                </p>
              </Card>
            );
            return l.ready ? (
              <Link key={l.n} to={LESSON_PATH[l.n]} className="block">
                {card}
              </Link>

            ) : (
              <div key={l.n}>{card}</div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
