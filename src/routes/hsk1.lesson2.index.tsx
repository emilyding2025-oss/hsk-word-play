import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Headphones, BookOpen } from "lucide-react";

export const Route = createFileRoute("/hsk1/lesson2/")({
  component: Lesson2,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 — Xièxie nǐ (Pronunciation)" },
      { name: "description", content: "HSK 1 Lesson 2: pinyin drills, initials, finals, tones, and everyday courtesy dialogues." },
    ],
  }),
});

type Section = {
  path:
    | "/hsk1/lesson2/pronunciation1"
    | "/hsk1/lesson2/pronunciation2"
    | "/hsk1/lesson2/match-words"
    | "/hsk1/lesson2/initials"
    | "/hsk1/lesson2/finals"
    | "/hsk1/lesson2/tones"
    | "/hsk1/lesson2/dialogues";
  n: number;
  kind: "pron" | "quiz";
  title: string;
  desc: string;
};

const SECTIONS: Section[] = [
  { path: "/hsk1/lesson2/pronunciation1", n: 1, kind: "pron", title: "Read monosyllables", desc: "zhī zhí zhǐ zhì, chuāng chuáng…" },
  { path: "/hsk1/lesson2/pronunciation2", n: 2, kind: "pron", title: "Read disyllables", desc: "rènzhēn, xǐ zǎo, yǐqián, yǐhòu…" },
  { path: "/hsk1/lesson2/match-words", n: 3, kind: "quiz", title: "Match pictures to words", desc: "hànbǎo · xiāngbīn · màikèfēng · qiǎokèlì · shāfā" },
  { path: "/hsk1/lesson2/initials", n: 4, kind: "quiz", title: "Hear it — pick the initial", desc: "Focus on z / c / s vs. zh / ch / sh / r." },
  { path: "/hsk1/lesson2/finals", n: 5, kind: "quiz", title: "Hear it — pick the final", desc: "Nasal finals: an, ang, en, eng, in, ing…" },
  { path: "/hsk1/lesson2/tones", n: 6, kind: "quiz", title: "Hear it — pick the tone", desc: "Listen and choose tone 1, 2, 3 or 4." },
  { path: "/hsk1/lesson2/dialogues", n: 7, kind: "quiz", title: "Match dialogues to pictures", desc: "Xièxie · Zàijiàn · Duìbuqǐ · Nǐ hǎo" },
];

function Lesson2() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link to="/hsk1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All lessons
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1 · Lesson 2
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Xièxie nǐ 谢谢你
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Lesson 2 continues pinyin practice with tougher initials (zh / ch / sh / r) and adds everyday courtesy phrases. Start from Part 1.
          </p>
        </header>
        <div className="grid gap-3 sm:grid-cols-2">
          {SECTIONS.map((s) => (
            <Link key={s.path} to={s.path} className="block">
              <Card className="h-full cursor-pointer p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {s.kind === "pron" ? <Headphones className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                  Part {s.n}
                </div>
                <p className="mt-2 text-lg font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
