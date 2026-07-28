import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, Check, X, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import q1 from "@/assets/l10-l1-sitting.jpg";
import q2 from "@/assets/l10-l1-table.jpg";
import q3 from "@/assets/l10-l1-mom-daughter.jpg";
import q4 from "@/assets/l10-tea.jpg";
import { fetchAudio } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk1/lesson10/listening1")({
  component: Part1,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 10 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 10 listening Part 1: listen and judge true or false." },
    ],
  }),
});

type Question = {
  image: string;
  audio: string;
  answer: boolean;
  pinyin: string;
  english: string;
};

const QUESTIONS: Question[] = [
  { image: q1, audio: "坐", answer: true, pinyin: "zuò", english: "to sit" },
  { image: q2, audio: "桌子", answer: true, pinyin: "zhuōzi", english: "table" },
  { image: q3, audio: "爸爸和女儿", answer: false, pinyin: "bàba hé nǚ'ér", english: "dad and daughter" },
  { image: q4, audio: "请喝茶", answer: true, pinyin: "qǐng hē chá", english: "please drink tea" },
];

async function speak(text: string) {
  const url = await fetchAudio(text, "F");
  const audio = new Audio(url);
  await audio.play();
}

function Part1() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(() =>
    QUESTIONS.map(() => null),
  );
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);

  const currentAudio = useRef<HTMLAudioElement | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  useEffect(() => {
    if (finished) return;
    let cancelled = false;
    setPlaying(true);
    const t = setTimeout(async () => {
      try {
        const url = await fetchAudio(q.audio, "F");
        if (cancelled) return;
        const audio = new Audio(url);
        currentAudio.current = audio;
        audio.addEventListener("ended", () => setPlaying(false));
        audio.addEventListener("error", () => setPlaying(false));
        await audio.play();
      } catch {
        if (!cancelled) setPlaying(false);
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(t);
      if (currentAudio.current) {
        currentAudio.current.pause();
        currentAudio.current = null;
      }
      setPlaying(false);
    };
  }, [i, q.audio, finished]);

  const score = useMemo(
    () => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length,
    [answers],
  );

  const choose = (val: boolean) => {
    if (revealed) return;
    const next = [...answers];
    next[i] = val;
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

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/hsk1/lesson10"
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 10
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1 · Lesson 10 · Listening
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Part 1 — True or False
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Listen to the audio and decide whether it matches the picture.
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
                        ? answers[idx] === QUESTIONS[idx].answer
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
              <div className="relative overflow-hidden rounded-xl border bg-muted">
                <img
                  src={q.image}
                  alt="Listening prompt"
                  width={1024}
                  height={1024}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="mt-6 flex justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  disabled={playing}
                  onClick={async () => {
                    setPlaying(true);
                    try {
                      await speak(q.audio);
                    } finally {
                      setPlaying(false);
                    }
                  }}
                  className="gap-2 rounded-full px-6"
                >
                  {playing ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Volume2 className="h-5 w-5" />
                  )}
                  {playing ? "Playing..." : "Play audio"}
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Button
                  size="lg"
                  variant={
                    revealed
                      ? q.answer === true
                        ? "default"
                        : userAnswer === true
                          ? "destructive"
                          : "outline"
                      : "outline"
                  }
                  disabled={revealed}
                  onClick={() => choose(true)}
                  className="h-16 gap-2 text-lg"
                >
                  <Check className="h-6 w-6" />
                  对 (True)
                </Button>
                <Button
                  size="lg"
                  variant={
                    revealed
                      ? q.answer === false
                        ? "default"
                        : userAnswer === false
                          ? "destructive"
                          : "outline"
                      : "outline"
                  }
                  disabled={revealed}
                  onClick={() => choose(false)}
                  className="h-16 gap-2 text-lg"
                >
                  <X className="h-6 w-6" />
                  错 (False)
                </Button>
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
                    {isCorrect ? "✓ Correct!" : "✗ Not quite."}
                  </p>
                  <div className="mt-3 space-y-1">
                    <p className="text-2xl font-bold">{q.audio}</p>
                    <p className="text-base font-medium opacity-80">{q.pinyin}</p>
                    <p className="text-sm opacity-70">{q.english}</p>
                  </div>
                  <p className="mt-2 text-xs opacity-60">
                    Answer: {q.answer ? "对" : "错"}
                  </p>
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
            <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2">
              {QUESTIONS.map((qq, idx) => {
                const ok = answers[idx] === qq.answer;
                return (
                  <div
                    key={idx}
                    className={`rounded-md border p-2 text-xs ${
                      ok
                        ? "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40"
                        : "border-rose-300 bg-rose-50 dark:bg-rose-950/40"
                    }`}
                  >
                    <div className="font-semibold">Q{idx + 1}</div>
                    <div className="opacity-70">{qq.audio}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button onClick={restart} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" /> Try again
              </Button>
              <Link to="/hsk1/lesson10/listening2">
                <Button className="gap-2">
                  Next: Listening Part 2 →
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
