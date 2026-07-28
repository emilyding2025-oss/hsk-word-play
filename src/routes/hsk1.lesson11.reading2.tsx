import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/hsk1/lesson11/reading2")({
  component: Reading2,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 11 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 11 reading Part 2: match each question with the right reply." },
    ],
  }),
});

type OptionKey = "A" | "B" | "C" | "D" | "E" | "F";
type Option = { key: OptionKey; chinese: string; pinyin: string; english: string };

const OPTIONS: Option[] = [
  { key: "A", chinese: "不去学校，我在家。", pinyin: "Bú qù xuéxiào, wǒ zài jiā.", english: "I'm not going to school — I'm at home." },
  { key: "B", chinese: "我不去，没有时间。", pinyin: "Wǒ bú qù, méiyǒu shíjiān.", english: "I'm not going, I don't have time." },
  { key: "C", chinese: "不工作，你12点来吧。", pinyin: "Bù gōngzuò, nǐ shí'èr diǎn lái ba.", english: "I'm not working — come at 12." },
  { key: "D", chinese: "星期五前。", pinyin: "Xīngqī wǔ qián.", english: "Before Friday." },
  { key: "E", chinese: "他不想去。", pinyin: "Tā bù xiǎng qù.", english: "He doesn't want to go." },
  { key: "F", chinese: "好的，谢谢！", pinyin: "Hǎo de, xièxie!", english: "OK, thanks!" },
];

type Q = { n: number; chinese: string; pinyin: string; english: string; answer: OptionKey };

const QUESTIONS: Q[] = [
  { n: 21, chinese: "下午三点你去学校吗？", pinyin: "Xiàwǔ sān diǎn nǐ qù xuéxiào ma?", english: "Are you going to school at 3pm?", answer: "A" },
  { n: 22, chinese: "你什么时候回北京？", pinyin: "Nǐ shénme shíhou huí Běijīng?", english: "When are you going back to Beijing?", answer: "D" },
  { n: 23, chinese: "中午你工作吗？", pinyin: "Zhōngwǔ nǐ gōngzuò ma?", english: "Do you work at noon?", answer: "C" },
  { n: 24, chinese: "你中午去吃饭吗？", pinyin: "Nǐ zhōngwǔ qù chī fàn ma?", english: "Are you going to eat at noon?", answer: "B" },
  { n: 25, chinese: "大卫去看电影吗？", pinyin: "Dàwèi qù kàn diànyǐng ma?", english: "Is David going to see a movie?", answer: "E" },
];

function Reading2() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(OptionKey | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = QUESTIONS[i];
  const total = QUESTIONS.length;
  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length, [answers]);

  const choose = (key: OptionKey) => { if (revealed) return; const n = [...answers]; n[i] = key; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;
  const correct = OPTIONS.find((o) => o.key === q.answer)!;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk1/lesson11" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 11
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 11 · Reading</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 2 — Match Q & A</h1>
          <p className="mt-2 text-sm text-muted-foreground">Read each question and pick the answer that best replies to it.</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {i + 1} <span className="text-muted-foreground">/ {total}</span></span>
              <div className="flex gap-1">
                {QUESTIONS.map((_, idx) => (
                  <span key={idx} className={`h-1.5 w-6 rounded-full ${
                    idx < i ? (answers[idx] === QUESTIONS[idx].answer ? "bg-emerald-500" : "bg-rose-500") : idx === i ? "bg-primary" : "bg-muted-foreground/20"
                  }`} />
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
                {OPTIONS.map((o) => {
                  const isChosen = userAnswer === o.key;
                  const isRight = o.key === q.answer;
                  const showRight = revealed && isRight;
                  const showWrong = revealed && isChosen && !isRight;
                  return (
                    <button key={o.key} onClick={() => choose(o.key)} disabled={revealed}
                      className={`flex w-full items-start gap-3 rounded-lg border-2 p-3 text-left transition ${
                        showRight ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40"
                        : showWrong ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
                        : "border-border hover:border-primary/50 hover:bg-muted/40"
                      } ${revealed ? "cursor-default" : ""}`}>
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
              <Link to="/hsk1/lesson11/reading3"><Button className="gap-2">Next: Reading Part 3 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
