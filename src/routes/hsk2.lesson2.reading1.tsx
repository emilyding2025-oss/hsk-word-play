import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { RotateCcw, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import imgA from "@/assets/l2l2-r1-a-wakeup.jpg";
import imgB from "@/assets/l2l2-r1-b-run-group.jpg";
import imgC from "@/assets/l2l2-r1-c-busy-desk.jpg";
import imgD from "@/assets/l2l2-r1-d-basketball.jpg";
import imgE from "@/assets/l2l2-r1-e-pills.jpg";
import imgF from "@/assets/l2l2-r1-f-doctor-patient.jpg";

export const Route = createFileRoute("/hsk2/lesson2/reading1")({
  component: Reading1,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 2 · Reading Part 1 — Match the picture" },
      { name: "description", content: "HSK 2 Lesson 2 reading Part 1: match sentences to pictures." },
    ],
  }),
});

type Choice = { id: string; image: string; label: string };
type Question = { n: number; chinese: string; pinyin: string; english: string; correct: string };

const CHOICES: Choice[] = [
  { id: "A", image: imgA, label: "A" },
  { id: "B", image: imgB, label: "B" },
  { id: "C", image: imgC, label: "C" },
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
  { id: "F", image: imgF, label: "F" },
];

// Q16–20 answers F C B E A. D is the example (打篮球).
const QUESTIONS: Question[] = [
  { n: 16, chinese: "麦克先生最不喜欢住院。",           pinyin: "Màikè xiānsheng zuì bù xǐhuan zhù yuàn.",     english: "Mr. Mike hates being hospitalized most.",          correct: "F" },
  { n: 17, chinese: "爸爸每天工作很忙，星期六也不休息。", pinyin: "Bàba měi tiān gōngzuò hěn máng, xīngqīliù yě bù xiūxi.", english: "Dad's very busy at work every day and doesn't rest on Saturdays either.", correct: "C" },
  { n: 18, chinese: "我每天下午和同学一起去跑步。",     pinyin: "Wǒ měi tiān xiàwǔ hé tóngxué yìqǐ qù pǎobù.", english: "Every afternoon I go running with my classmates.", correct: "B" },
  { n: 19, chinese: "这是一个星期的药，每天早上吃。",   pinyin: "Zhè shì yí ge xīngqī de yào, měi tiān zǎoshang chī.", english: "This is a week's medicine — take it every morning.", correct: "E" },
  { n: 20, chinese: "妈妈每天早上七点前起床。",         pinyin: "Māma měi tiān zǎoshang qī diǎn qián qǐ chuáng.", english: "Mom gets up before 7 every morning.",             correct: "A" },
];

function Reading1() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [used, setUsed] = useState<string[]>(["D"]);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;
  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].correct).length, [answers]);
  const choose = (id: string) => { if (revealed) return; const n = [...answers]; n[i] = id; setAnswers(n); setUsed((u) => (u.includes(id) ? u : [...u, id])); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); setUsed(["D"]); };
  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link to="/hsk2/lesson2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 2
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 2 · Reading</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 1 — Match the picture</h1>
          <p className="mt-2 text-sm text-muted-foreground">Example: D — 每个星期六，我都去打篮球。 Now pick a picture for each sentence.</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {i + 1} <span className="text-muted-foreground">/ {total}</span></span>
              <div className="flex gap-1">
                {QUESTIONS.map((_, idx) => (
                  <span key={idx} className={`h-1.5 w-6 rounded-full ${
                    idx < i ? (answers[idx] === QUESTIONS[idx].correct ? "bg-emerald-500" : "bg-rose-500") : idx === i ? "bg-primary" : "bg-muted-foreground/20"
                  }`} />
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5 text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Question {q.n}</p>
                <p className="mt-2 text-sm text-muted-foreground">{q.pinyin}</p>
                <p className="mt-1 text-2xl font-bold">{q.chinese}</p>
                {revealed && (<p className="mt-2 text-xs italic text-muted-foreground">{q.english}</p>)}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CHOICES.map((c) => {
                  const isUsed = used.includes(c.id) && !(revealed && userAnswer === c.id);
                  const showCorrect = revealed && c.id === q.correct;
                  const showWrong = revealed && userAnswer === c.id && c.id !== q.correct;
                  const isExample = c.id === "D";
                  return (
                    <button key={c.id} type="button" disabled={revealed || isExample} onClick={() => choose(c.id)}
                      className={`group relative overflow-hidden rounded-xl border-2 bg-muted transition ${
                        showCorrect ? "border-emerald-500 ring-2 ring-emerald-400" : showWrong ? "border-rose-500 ring-2 ring-rose-400" : isUsed || isExample ? "border-muted-foreground/20 opacity-50" : "border-border hover:border-primary hover:shadow-md"
                      } ${revealed || isExample ? "cursor-default" : "cursor-pointer"}`}>
                      <img src={c.image} alt={`Choice ${c.label}`} width={1024} height={1024} loading="lazy" className="aspect-square w-full object-cover" />
                      <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-sm font-bold shadow">{c.label}</span>
                      {isExample && (<span className="absolute right-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-semibold shadow">Example</span>)}
                      {showCorrect && (<span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow"><Check className="h-4 w-4" /></span>)}
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : `✗ The answer is ${q.correct}.`}</p>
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
              <Link to="/hsk2/lesson2/reading2"><Button className="gap-2">Next: Reading Part 2 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
