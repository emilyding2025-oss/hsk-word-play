import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fetchAudio } from "@/lib/tts-client";
import { PINYIN_INSTRUCTIONS } from "@/lib/pinyin-tts";
import imgHamburger from "@/assets/l2-w-hamburger.jpg";
import imgChampagne from "@/assets/l2-w-champagne.jpg";
import imgMicrophone from "@/assets/l2-w-microphone.jpg";
import imgChocolate from "@/assets/l2-w-chocolate.jpg";
import imgSofa from "@/assets/l2-w-sofa.jpg";

export const Route = createFileRoute("/hsk1/lesson2/match-words")({
  component: Part3,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 · Part 3 — Match pictures to words" },
      { name: "description", content: "Listen and tap the matching picture: qiǎokèlì, shāfā, xiāngbīn, màikèfēng, hànbǎo." },
    ],
  }),
});

type Choice = { id: string; image: string; label: string };
const CHOICES: Choice[] = [
  { id: "A", image: imgChocolate,  label: "A" },
  { id: "B", image: imgSofa,       label: "B" },
  { id: "C", image: imgChampagne,  label: "C" },
  { id: "D", image: imgMicrophone, label: "D" },
  { id: "E", image: imgHamburger,  label: "E" },
];

type Question = { audio: string; pinyin: string; english: string; correct: string };

const QUESTIONS: Question[] = [
  { audio: "汉堡",   pinyin: "hànbǎo",     english: "hamburger",  correct: "E" },
  { audio: "香槟",   pinyin: "xiāngbīn",   english: "champagne",  correct: "C" },
  { audio: "麦克风", pinyin: "màikèfēng",  english: "microphone", correct: "D" },
  { audio: "巧克力", pinyin: "qiǎokèlì",   english: "chocolate",  correct: "A" },
  { audio: "沙发",   pinyin: "shāfā",      english: "sofa",       correct: "B" },
];

function Part3() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  const play = async () => {
    if (playing) return;
    setPlaying(true);
    try {
      const url = await fetchAudio(q.audio, "F", PINYIN_INSTRUCTIONS);
      if (audioRef.current) audioRef.current.pause();
      const a = new Audio(url);
      audioRef.current = a;
      await new Promise<void>((resolve) => {
        a.addEventListener("ended", () => resolve());
        a.addEventListener("error", () => resolve());
        a.play().catch(() => resolve());
      });
    } finally {
      setPlaying(false);
    }
  };

  useEffect(() => {
    if (finished) return;
    const t = setTimeout(() => void play(), 250);
    return () => {
      clearTimeout(t);
      if (audioRef.current) audioRef.current.pause();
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
        <Link to="/hsk1/lesson2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 2
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1 · Lesson 2
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Part 3 — Match the picture
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Listen to the word and tap the picture that matches.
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

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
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
                    <p className="text-2xl font-bold">{q.audio}</p>
                    <p className="text-base italic opacity-90">{q.pinyin}</p>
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
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={restart} className="gap-2">
                <RotateCcw className="h-4 w-4" /> Try again
              </Button>
              <Link to="/hsk1/lesson2/initials">
                <Button className="gap-2">Next: Part 4 initials →</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
