import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Headphones, BookOpen, Mic } from "lucide-react";

export const Route = createFileRoute("/hsk1/lesson11/")({
  component: Lesson11,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 11 — What's the time now?" },
      {
        name: "description",
        content:
          "Practice HSK 1 Lesson 11 (现在几点): listening, reading, and pronunciation exercises.",
      },
    ],
  }),
});

type PartTo =
  | "/hsk1/lesson11/listening1"
  | "/hsk1/lesson11/listening2"
  | "/hsk1/lesson11/listening3"
  | "/hsk1/lesson11/reading1"
  | "/hsk1/lesson11/reading2"
  | "/hsk1/lesson11/reading3"
  | "/hsk1/lesson11/pronunciation1";

type Part = { to: PartTo; section: string; title: string; desc: string; icon: typeof Headphones; accent: string };

const PARTS: Part[] = [
  { to: "/hsk1/lesson11/listening1", section: "Listening · Part 1", title: "True or False", desc: "Listen to a word or phrase and decide if it matches the picture.", icon: Headphones, accent: "from-sky-500/20 to-sky-500/5" },
  { to: "/hsk1/lesson11/listening2", section: "Listening · Part 2", title: "Match the picture", desc: "Listen to a short dialogue and pick the matching picture.", icon: Headphones, accent: "from-emerald-500/20 to-emerald-500/5" },
  { to: "/hsk1/lesson11/listening3", section: "Listening · Part 3", title: "Choose the answer", desc: "Listen to a sentence and question, then choose the right answer.", icon: Headphones, accent: "from-violet-500/20 to-violet-500/5" },
  { to: "/hsk1/lesson11/reading1", section: "Reading · Part 1", title: "True or False", desc: "Look at a picture and word — decide if they match.", icon: BookOpen, accent: "from-amber-500/20 to-amber-500/5" },
  { to: "/hsk1/lesson11/reading2", section: "Reading · Part 2", title: "Match Q & A", desc: "Read a question and pick the correct reply.", icon: BookOpen, accent: "from-rose-500/20 to-rose-500/5" },
  { to: "/hsk1/lesson11/reading3", section: "Reading · Part 3", title: "Fill in the blank", desc: "Pick the right word to complete each sentence.", icon: BookOpen, accent: "from-indigo-500/20 to-indigo-500/5" },
  { to: "/hsk1/lesson11/pronunciation1", section: "Pronunciation · Part 1", title: "Pick the syllable", desc: "Listen and choose the syllable you hear — focus on tones and the neutral tone.", icon: Mic, accent: "from-fuchsia-500/20 to-fuchsia-500/5" },
];

function Lesson11() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link to="/hsk1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> HSK 1 lessons
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 11</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">现在几点</h1>
          <p className="mt-1 text-sm text-muted-foreground">Xiànzài jǐ diǎn — What's the time now?</p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {PARTS.map((p) => {
            const Icon = p.icon;
            return (
              <Link key={p.to} to={p.to} className="group block">
                <Card className={`relative h-full overflow-hidden border-2 bg-gradient-to-br p-6 shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-lg ${p.accent}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.section}</p>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <p className="mt-6 text-sm font-medium text-primary">Start →</p>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
