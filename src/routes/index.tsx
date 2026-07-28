import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { BookOpen, Lock } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "HSK Workbook Quiz — Practice all 6 levels" },
      {
        name: "description",
        content:
          "Interactive HSK workbook quizzes: listening and reading practice for HSK 1 through HSK 6.",
      },
    ],
  }),
});

const LEVELS = [
  { level: 1, to: "/hsk1", ready: true, desc: "Beginner — 150 words" },
  { level: 2, to: "/hsk2", ready: true, desc: "Elementary — 300 words" },
  { level: 3, to: "/hsk1", ready: false, desc: "Intermediate — 600 words" },
  { level: 4, to: "/hsk1", ready: false, desc: "Upper intermediate — 1200 words" },
  { level: 5, to: "/hsk1", ready: false, desc: "Advanced — 2500 words" },
  { level: 6, to: "/hsk1", ready: false, desc: "Mastery — 5000+ words" },
] as const;

function Index() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK Workbook Quiz
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Choose your level
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Pick your HSK level to see available lessons and practice sections.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVELS.map((l) => {
            const card = (
              <Card
                className={`relative h-full overflow-hidden border-2 p-6 transition ${
                  l.ready
                    ? "cursor-pointer bg-gradient-to-br from-primary/15 to-primary/5 shadow-sm hover:-translate-y-0.5 hover:shadow-lg"
                    : "border-dashed opacity-60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background shadow-sm">
                    {l.ready ? (
                      <BookOpen className="h-5 w-5" />
                    ) : (
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Level {l.level}
                  </p>
                </div>
                <h3 className="mt-4 text-2xl font-bold">HSK {l.level}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{l.desc}</p>
                <p className="mt-6 text-sm font-medium text-primary">
                  {l.ready ? "Open →" : "Coming soon"}
                </p>
              </Card>
            );
            return l.ready ? (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <Link key={l.level} to={l.to as any} className="block">
                {card}
              </Link>
            ) : (
              <div key={l.level}>{card}</div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
