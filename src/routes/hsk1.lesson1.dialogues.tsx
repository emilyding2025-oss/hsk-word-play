import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { playSequence, type Speaker } from "@/lib/tts-client";
import imgNiHao from "@/assets/l1-d-nihao.jpg";
import imgNinHao from "@/assets/l1-d-ninhao.jpg";
import imgNimen from "@/assets/l1-d-nimen.jpg";
import imgSorry from "@/assets/l1-d-sorry.jpg";

export const Route = createFileRoute("/hsk1/lesson1/dialogues")({
  component: Part7,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 1 · Part 7 — Match greetings to pictures" },
      { name: "description", content: "Listen to a short greeting dialogue and pick the picture that matches." },
    ],
  }),
});

type Choice = { id: string; image: string; label: string };
const CHOICES: Choice[] = [
  { id: "A", image: imgNiHao, label: "A" },
  { id: "B", image: imgNinHao, label: "B" },
  { id: "C", image: imgNimen, label: "C" },
  { id: "D", image: imgSorry, label: "D" },
];

type Question = {
  dialogue: { speaker: Speaker; text: string }[];
  transcript: string;
  pinyin: string;
  english: string;
  correct: string;
};

const QUESTIONS: Question[] = [
  {
    dialogue: [
      { speaker: "F", text: "你好！" },
      { speaker: "M", text: "你好！" },
    ],
    transcript: "A: 你好！  B: 你好！",
    pinyin: "A: Nǐ hǎo!  B: Nǐ hǎo!",
    english: "Hi! — Hi!  (casual, between peers)",
    correct: "A",
  },
  {
    dialogue: [
      { speaker: "M", text: "您好！" },
      { speaker: "F", text: "你好！" },
    ],
    transcript: "A: 您好！  B: 你好！",
    pinyin: "A: Nín hǎo!  B: Nǐ hǎo!",
    english: "Hello (respectful) — Hello.  (young person greeting an elder)",
    correct: "B",
  },
  {
    dialogue: [
      { speaker: "F", text: "您好！" },
      { speaker: "M", text: "你们好！" },
    ],
    transcript: "A: 您好！  B: 你们好！",
    pinyin: "A: Nín hǎo!  B: Nǐmen hǎo!",
    english: "Hello! — Hello everyone!  (one person greeting a group)",
    correct: "C",
  },
  {
    dialogue: [
      { speaker: "M", text: "对不起！" },
      { speaker: "F", text: "没关系！" },
    ],
    transcript: "A: 对不起！  B: 没关系！",
    pinyin: "A: Duìbuqǐ!  B: Méi guānxi!",
    english: "Sorry! — It's okay!",
    correct: "D",
  },
];

function Part7() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const controllerRef = useRef<{ stop: () => void } | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  const play = () => {
    if (controllerRef.current) controllerRef.current.stop();
    setPlaying(true);
    const ctrl = playSequence(q.dialogue.map((d) => ({ text: d.text, speaker: d.speaker })));
    controllerRef.current = ctrl;
    ctrl.promise.finally(() => setPlaying(false));
  };

  useEffect(() => {
    if (finished) return;
    const t = setTimeout(() => play(), 300);
    return () => {
      clearTimeout(t);
      if (controllerRef.current) controllerRef.current.stop();
      setPlaying(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished]);

  const score = useMemo(
    () => answers.filter((a, idx) => a === QUESTIONS[idx].correct).length,
    [answers],
  );

  const choose = (id: string) => {
    if (revealed) return;
    const next = [...answers];
    next[i] = id;
    setAnswers(next);
    setRevealed(true);
  };

  const nextQ = () => {
    setRevealed(false);
    if (i + 1 < total) setI(i + 1);
    else setFinished(true);
  };

  const restart = () => {
    setI(0);
    setAnswers(QUESTIONS.map(() => null));
    setRevealed(false);
    setFinished(false);
  };

  const user = answers[i];
  const isCorrect = revealed && user === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk1/lesson1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 1
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1 · Lesson 1
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Part 7 — Match greetings to pictures
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Listen to the greeting exchange and pick the picture that matches.
          </p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">
                Question {i + 1} <span className="text-muted-foreground">/ {total}</span>
              </span>
              <div className="flex gap-1">
                {QUESTIONS.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-6 rounded-full transition-colors ${
                      idx < i
                        ? answers[idx] === QUESTIONS[idx].correct
                          ? "bg-emerald-500"
                          : "bg-rose-500"
                        : idx === i
                          ? "bg-primary"
                          : "bg-muted-foreground/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex justify-center">
                <Button size="lg" variant="secondary" disabled={playing} onClick={play} className="gap-2 rounded-full px-6">
                  {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  {playing ? "Playing..." : "Play audio"}
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {CHOICES.map((c) => {
                  const showCorrect = revealed && c.id === q.correct;
                  const showWrong = revealed && user === c.id && c.id !== q.correct;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => choose(c.id)}
                      className={`overflow-hidden rounded-xl border-2 bg-background transition ${
                        showCorrect
                          ? "border-emerald-500 ring-2 ring-emerald-300"
                          : showWrong
                            ? "border-rose-500 ring-2 ring-rose-300"
                            : "border-border hover:border-primary hover:shadow-md"
                      } ${revealed ? "cursor-default" : "cursor-pointer"}`}
                    >
                      <div className="relative aspect-square">
                        <img src={c.image} alt="" width={1024} height={1024} loading="lazy" className="h-full w-full object-cover" />
                        <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-xs font-bold text-foreground shadow">
                          {c.label}
                        </span>
                        {showCorrect && (
                          <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <div
                  className={`mt-6 rounded-lg border p-5 text-center ${
                    isCorrect
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"
                  }`}
                >
                  <p className="text-sm font-semibold">
                    {isCorrect ? "✓ Correct!" : `✗ The answer is ${q.correct}.`}
                  </p>
                  <div className="mt-2 space-y-0.5">
                    <p className="text-base font-medium">{q.transcript}</p>
                    <p className="text-sm italic opacity-80">{q.pinyin}</p>
                    <p className="text-sm opacity-70">{q.english}</p>
                  </div>
                  <Button onClick={nextQ} className="mt-4" size="sm">
                    {i + 1 < total ? "Next question →" : "See results"}
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ) : (
          <Card className="p-8 text-center shadow-lg">
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Your score
            </p>
            <p className="mt-2 text-6xl font-bold tracking-tight">
              {score}
              <span className="text-2xl text-muted-foreground"> / {total}</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">You finished Lesson 1!</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={restart} className="gap-2">
                <RotateCcw className="h-4 w-4" /> Try again
              </Button>
              <Link to="/hsk1">
                <Button className="gap-2">Back to lessons →</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
