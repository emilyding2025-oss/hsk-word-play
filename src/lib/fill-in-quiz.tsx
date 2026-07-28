import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type OptionKey = string;
type Option = { key: OptionKey; chinese: string; pinyin: string; english: string };
type Q = {
  n: number;
  before: string;
  after: string;
  fullChinese: string;
  fullPinyin: string;
  english: string;
  answer: OptionKey;
};

export type FillInProps = {
  routeId: string;
  crumb: string;
  title: string;
  intro: string;
  options: Option[];
  questions: Q[];
  backTo?: string;
  backLabel?: string;
  nextTo?: string;
  nextLabel?: string;
};

export function FillInQuiz({ options, questions, crumb, title, intro, backTo, backLabel, nextTo, nextLabel }: FillInProps) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(OptionKey | null)[]>(() =>
    questions.map(() => null),
  );
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = questions[i];
  const total = questions.length;
  const score = useMemo(
    () => answers.filter((a, idx) => a === questions[idx].answer).length,
    [answers, questions],
  );

  const choose = (key: OptionKey) => {
    if (revealed) return;
    const next = [...answers];
    next[i] = key;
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
    setAnswers(questions.map(() => null));
    setRevealed(false);
    setFinished(false);
  };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;
  const correct = options.find((o) => o.key === q.answer)!;
  const chosen = options.find((o) => o.key === userAnswer);

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          to={(backTo ?? "/hsk1/lesson9") as never}
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {backLabel ?? "Lesson 9"}
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {crumb}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{intro}</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">
                Question {i + 1} <span className="text-muted-foreground">/ {total}</span>
              </span>
              <div className="flex gap-1">
                {questions.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-6 rounded-full ${
                      idx < i
                        ? answers[idx] === questions[idx].answer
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
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-6 text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Question {q.n}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{q.fullPinyin}</p>
                <p className="mt-2 text-2xl font-bold leading-relaxed">
                  {q.before}
                  <span className="mx-1 inline-flex min-w-16 items-center justify-center rounded-md border-2 border-dashed border-primary/60 bg-background px-3 py-0.5 align-middle text-primary">
                    {revealed ? correct.chinese : "___"}
                  </span>
                  {q.after}
                </p>
                {revealed && (
                  <p className="mt-3 text-xs italic text-muted-foreground">{q.english}</p>
                )}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {options.map((o) => {
                  const isChosen = userAnswer === o.key;
                  const isRight = o.key === q.answer;
                  const showRight = revealed && isRight;
                  const showWrong = revealed && isChosen && !isRight;
                  return (
                    <button
                      key={o.key}
                      onClick={() => choose(o.key)}
                      disabled={revealed}
                      className={`rounded-lg border-2 p-3 text-center transition ${
                        showRight
                          ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40"
                          : showWrong
                            ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
                            : "border-border hover:border-primary/50 hover:bg-muted/40"
                      } ${revealed ? "cursor-default" : ""}`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-bold">
                          {o.key}
                        </span>
                        <span className="text-lg font-bold">{o.chinese}</span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{o.pinyin}</p>
                      {revealed && (
                        <p className="mt-0.5 text-[10px] italic text-muted-foreground">
                          {o.english}
                        </p>
                      )}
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
                    {isCorrect
                      ? "✓ Correct!"
                      : `✗ You picked ${chosen?.chinese ?? "—"}. Answer: ${correct.chinese}`}
                  </p>
                  <div className="mt-3 space-y-1">
                    <p className="text-lg font-bold">{q.fullChinese}</p>
                    <p className="text-sm opacity-80">{q.fullPinyin}</p>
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
              <Button onClick={restart} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" /> Try again
              </Button>
              {nextTo ? (
                <Link to={nextTo as never}>
                  <Button className="gap-2">Next: {nextLabel} →</Button>
                </Link>
              ) : (
                <Link to={(backTo ?? "/hsk1/lesson9/") as never}>
                  <Button className="gap-2">Back to {backLabel ?? "Lesson 9"} →</Button>
                </Link>
              )}
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
