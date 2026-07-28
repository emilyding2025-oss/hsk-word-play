import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Volume2, Loader2, Check, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fetchAudio } from "@/lib/tts-client";
import { PINYIN_INSTRUCTIONS } from "@/lib/pinyin-tts";

export type ListenChoiceItem = {
  /** Chinese character(s) sent to TTS. */
  audio: string;
  /** Pinyin to show in feedback (with tone marks). */
  pinyin: string;
  /** English gloss for feedback (optional). */
  meaning?: string;
  /** Question prompt shown above the choices, e.g. "___āi". */
  prompt: string;
  /** Choice labels. */
  choices: string[];
  /** Value of the correct choice (must appear in `choices`). */
  correct: string;
};

type Props = {
  title: string;
  subtitle: string;
  items: ListenChoiceItem[];
  backTo: string;
  backLabel?: string;
  crumb?: string;
  nextTo: string;
  nextLabel: string;
  /** Text label for the choice group, e.g. "Choose the initial". */
  choicesLabel: string;
};

export function ListenChoiceQuiz({ title, subtitle, items, backTo, backLabel = "Lesson", crumb = "HSK 1", nextTo, nextLabel, choicesLabel }: Props) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => items.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const q = items[i];
  const total = items.length;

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
    () => answers.filter((a, idx) => a === items[idx].correct).length,
    [answers, items],
  );

  const choose = (v: string) => {
    if (revealed) return;
    const next = [...answers];
    next[i] = v;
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
    setAnswers(items.map(() => null));
    setRevealed(false);
    setFinished(false);
  };

  const user = answers[i];
  const isCorrect = revealed && user === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <Link to={backTo as any} className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to {backLabel}
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {crumb}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">{subtitle}</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">
                Question {i + 1} <span className="text-muted-foreground">/ {total}</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {items.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-4 rounded-full transition-colors ${
                      idx < i
                        ? answers[idx] === items[idx].correct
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
              <div className="flex flex-col items-center gap-6">
                <Button size="lg" variant="secondary" disabled={playing} onClick={play} className="gap-2 rounded-full px-6">
                  {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  {playing ? "Playing..." : "Play audio"}
                </Button>

                <div className="w-full text-center">
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {choicesLabel}
                  </p>
                  <p className="mt-2 text-4xl font-bold tracking-wider">{q.prompt}</p>
                </div>

                <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
                  {q.choices.map((c) => {
                    const showCorrect = revealed && c === q.correct;
                    const showWrong = revealed && user === c && c !== q.correct;
                    return (
                      <button
                        key={c}
                        type="button"
                        disabled={revealed}
                        onClick={() => choose(c)}
                        className={`rounded-xl border-2 py-4 text-xl font-semibold transition ${
                          showCorrect
                            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                            : showWrong
                              ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                              : "border-border bg-background hover:border-primary hover:shadow-sm"
                        } ${revealed ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <span className="flex items-center justify-center gap-2">
                          {c}
                          {showCorrect && <Check className="h-4 w-4 text-emerald-600" />}
                          {showWrong && <X className="h-4 w-4 text-rose-600" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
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
                    {isCorrect ? "✓ Correct!" : `✗ The answer is "${q.correct}".`}
                  </p>
                  <div className="mt-2 space-y-0.5">
                    <p className="text-2xl font-bold">{q.audio}</p>
                    <p className="text-base italic opacity-90">{q.pinyin}</p>
                    {q.meaning && <p className="text-sm opacity-70">{q.meaning}</p>}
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
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Link to={nextTo as any}>

                <Button className="gap-2">{nextLabel} →</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
