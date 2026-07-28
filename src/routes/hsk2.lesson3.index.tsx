import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Headphones, BookOpen, Mic } from "lucide-react";

export const Route = createFileRoute("/hsk2/lesson3/")({
  component: Lesson3,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 3 — The red one on the left is mine" },
      { name: "description", content: "Practice HSK 2 Lesson 3 (左边那个红色的是我的): listening, reading, and pronunciation." },
    ],
  }),
});

type PartTo =
  | "/hsk2/lesson3/listening1"
  | "/hsk2/lesson3/listening2"
  | "/hsk2/lesson3/listening3"
  | "/hsk2/lesson3/reading1"
  | "/hsk2/lesson3/reading2"
  | "/hsk2/lesson3/reading3"
  | "/hsk2/lesson3/reading4"
  | "/hsk2/lesson3/pronunciation1"
  | "/hsk2/lesson3/pronunciation2";

type Part = { to: PartTo; section: string; title: string; desc: string; icon: typeof Headphones; accent: string };

const PARTS: Part[] = [
  { to: "/hsk2/lesson3/listening1", section: "Listening · Part 1", title: "True or False (1–5)", desc: "Hear a sentence and judge whether the picture matches.", icon: Headphones, accent: "from-sky-500/20 to-sky-500/5" },
  { to: "/hsk2/lesson3/listening2", section: "Listening · Part 2", title: "Match the picture (6–10)", desc: "Listen to a dialogue, choose the matching picture.", icon: Headphones, accent: "from-emerald-500/20 to-emerald-500/5" },
  { to: "/hsk2/lesson3/listening3", section: "Listening · Part 3", title: "Choose the answer (11–15)", desc: "Listen to a dialogue and question, pick the right answer.", icon: Headphones, accent: "from-violet-500/20 to-violet-500/5" },
  { to: "/hsk2/lesson3/reading1", section: "Reading · Part 1", title: "Match the picture (16–20)", desc: "Read a sentence, choose the picture that matches.", icon: BookOpen, accent: "from-amber-500/20 to-amber-500/5" },
  { to: "/hsk2/lesson3/reading2", section: "Reading · Part 2", title: "Fill in the blank (21–25)", desc: "Pick the word that best completes the sentence.", icon: BookOpen, accent: "from-rose-500/20 to-rose-500/5" },
  { to: "/hsk2/lesson3/reading3", section: "Reading · Part 3", title: "True or False (26–30)", desc: "Read a passage and decide if the inference is correct.", icon: BookOpen, accent: "from-indigo-500/20 to-indigo-500/5" },
  { to: "/hsk2/lesson3/reading4", section: "Reading · Part 4", title: "Match Q & A (31–35)", desc: "Match each sentence with its correct reply.", icon: BookOpen, accent: "from-teal-500/20 to-teal-500/5" },
  { to: "/hsk2/lesson3/pronunciation1", section: "Pronunciation · Part 1", title: "Stress in idioms", desc: "Listen to four-syllable phrases and notice the stressed syllable.", icon: Mic, accent: "from-fuchsia-500/20 to-fuchsia-500/5" },
  { to: "/hsk2/lesson3/pronunciation2", section: "Pronunciation · Part 2", title: "Stress practice", desc: "Listen to word stress and repeat after the audio.", icon: Mic, accent: "from-orange-500/20 to-orange-500/5" },
];

function Lesson3() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link to="/hsk2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> HSK 2 lessons
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 3</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">左边那个红色的是我的</h1>
          <p className="mt-1 text-sm text-muted-foreground">Zuǒbian nàge hóngsè de shì wǒ de — The red one on the left is mine</p>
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
