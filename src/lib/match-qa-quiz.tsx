import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export type QAOptionKey = string;
export type QAOption = { key: QAOptionKey; chinese: string; pinyin: string; english: string };
export type QAQuestion = { n: number; chinese: string; pinyin: string; english: string; answer: QAOptionKey };

type Props = {
  crumb: string;
  title: string;
  subtitle?: string;
  options: QAOption[];
  questions: QAQuestion[];
  backTo: string;
  backLabel: string;
  nextTo: string;
  nextLabel: string;
};

export function MatchQAQuiz({ crumb, title, subtitle, options, questions, backTo, backLabel, nextTo, nextLabel }: Props) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(QAOptionKey | null)[]>(() => questions.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const q = questions[i];
  const total = questions.length;
  const score = useMemo(() => answers.filter((a, idx) => a === questions[idx].answer).length, [answers, questions]);
  const choose = (k: QAOptionKey) => { if (revealed) return; const n = [...answers]; n[i] = k; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(questions.map(() => null)); setRevealed(false); setFinished(false); };
  const ua = answers[i];
  const isCorrect = revealed && ua === q.answer;
  const correct = options.find((o) => o.key === q.answer)!;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to={backTo as never} className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to {backLabel}
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{crumb}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
        </header>
        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {i + 1} <span className="text-muted-foreground">/ {total}</span></span>
              <div className="flex gap-1">
                {questions.map((_, idx) => (
                  <span key={idx} className={`h-1.5 w-6 rounded-full ${idx < i ? (answers[idx] === questions[idx].answer ? "bg-emerald-500" : "bg-rose-500") : idx === i ? "bg-primary" : "bg-muted-foreground/20"}`} />
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5 text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Question {q.n}</p>
                <p className="mt-2 text-sm text-muted-foreground">{q.pinyin}</p>
                <p className="mt-1 text-2xl font-bold">{q.chinese}</p>
                {revealed && <p className="mt-2 text-xs italic text-muted-foreground">{q.english}</p>}
              </div>
              <div className="mt-6 space-y-2">
                {options.map((o) => {
                  const isChosen = ua === o.key;
                  const isRight = o.key === q.answer;
                  const showRight = revealed && isRight;
                  const showWrong = revealed && isChosen && !isRight;
                  return (
                    <button key={o.key} onClick={() => choose(o.key)} disabled={revealed}
                      className={`flex w-full items-start gap-3 rounded-lg border-2 p-3 text-left transition ${showRight ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40" : showWrong ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40" : "border-border hover:border-primary/50 hover:bg-muted/40"} ${revealed ? "cursor-default" : ""}`}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted font-bold">{o.key}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">{o.pinyin}</span>
                        <span className="block text-base font-medium">{o.chinese}</span>
                        {revealed && <span className="mt-1 block text-xs italic text-muted-foreground">{o.english}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : `✗ The answer is ${q.answer}.`}</p>
                  <div className="mt-3 space-y-1">
                    <p className="text-lg font-bold">{correct.chinese}</p>
                    <p className="text-sm opacity-80">{correct.pinyin}</p>
                    <p className="text-sm opacity-70">{correct.english}</p>
                  </div>
                  <Button onClick={nextQ} className="mt-4" size="sm">{i + 1 < total ? "Next question →" : "See results"}</Button>
                </div>
              )}
            </div>
          </Card>
        ) : (
          <Card className="p-8 text-center shadow-lg">
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Your score</p>
            <p className="mt-2 text-6xl font-bold tracking-tight">{score}<span className="text-2xl text-muted-foreground"> / {total}</span></p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button onClick={restart} variant="outline" className="gap-2"><RotateCcw className="h-4 w-4" /> Try again</Button>
              <Link to={nextTo as never}><Button className="gap-2">Next: {nextLabel} →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
