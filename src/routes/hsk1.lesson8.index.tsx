import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Headphones, BookOpen, Mic } from "lucide-react";

export const Route = createFileRoute("/hsk1/lesson8/")({
  component: Lesson8,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 8 — I want to drink tea" },
      { name: "description", content: "HSK 1 Lesson 8 (我想喝茶): listening, reading, and pronunciation practice." },
    ],
  }),
});

type PartTo =
  | "/hsk1/lesson8/listening1"
  | "/hsk1/lesson8/listening2"
  | "/hsk1/lesson8/listening3"
  | "/hsk1/lesson8/reading1"
  | "/hsk1/lesson8/reading2"
  | "/hsk1/lesson8/reading3"
  | "/hsk1/lesson8/pronunciation1";
type Part = { to: PartTo; section: string; title: string; desc: string; icon: typeof Headphones; accent: string };

const PARTS: Part[] = [
  { to: "/hsk1/lesson8/listening1", section: "Listening · Part 1", title: "True or False", desc: "Listen to a word or phrase and decide if it matches the picture.", icon: Headphones, accent: "from-sky-500/20 to-sky-500/5" },
  { to: "/hsk1/lesson8/listening2", section: "Listening · Part 2", title: "Match the picture", desc: "Listen to a short dialogue and pick the matching picture.", icon: Headphones, accent: "from-emerald-500/20 to-emerald-500/5" },
  { to: "/hsk1/lesson8/listening3", section: "Listening · Part 3", title: "Choose the answer", desc: "Listen to a sentence and question, then pick the right answer.", icon: Headphones, accent: "from-violet-500/20 to-violet-500/5" },
  { to: "/hsk1/lesson8/reading1", section: "Reading · Part 1", title: "True or False", desc: "Look at a picture and word — decide if they match.", icon: BookOpen, accent: "from-amber-500/20 to-amber-500/5" },
  { to: "/hsk1/lesson8/reading2", section: "Reading · Part 2", title: "Match Q & A", desc: "Read a question and pick the correct reply.", icon: BookOpen, accent: "from-rose-500/20 to-rose-500/5" },
  { to: "/hsk1/lesson8/reading3", section: "Reading · Part 3", title: "Fill in the blank", desc: "Pick the right word to complete each sentence.", icon: BookOpen, accent: "from-indigo-500/20 to-indigo-500/5" },
  { to: "/hsk1/lesson8/pronunciation1", section: "Pronunciation", title: "Read after the audio", desc: "Warm up on 8 single words and 8 similar-sound pairs.", icon: Mic, accent: "from-fuchsia-500/20 to-fuchsia-500/5" },
];

function Lesson8() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link to="/hsk1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> HSK 1 lessons</Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 8</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">我想喝茶</h1>
          <p className="mt-1 text-sm text-muted-foreground">Wǒ xiǎng hē chá — I want to drink tea</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2">
          {PARTS.map((p) => { const Icon = p.icon; return (
            <Link key={p.to} to={p.to} className="group block">
              <Card className={`relative h-full overflow-hidden border-2 bg-gradient-to-br p-6 shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-lg ${p.accent}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background shadow-sm"><Icon className="h-5 w-5" /></div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.section}</p>
                </div>
                <h3 className="mt-4 text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <p className="mt-6 text-sm font-medium text-primary">Start →</p>
              </Card>
            </Link>
          ); })}
        </div>
      </div>
    </main>
  );
}
