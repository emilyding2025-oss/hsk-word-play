import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/hsk2/lesson2/reading4")({
  component: Reading4,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 2 · Reading Part 4 — Match Q & A" },
      { name: "description", content: "HSK 2 Lesson 2 reading Part 4: match sentences to make dialogues." },
    ],
  }),
});

type Option = { key: "A" | "B" | "C" | "D" | "E" | "F"; chinese: string; pinyin: string; english: string };

const OPTIONS: Option[] = [
  { key: "A", chinese: "他儿子今年八岁了。",                           pinyin: "Tā érzi jīnnián bā suì le.",                                 english: "His son is eight years old this year." },
  { key: "B", chinese: "星期六也不休息，你工作累不累？",               pinyin: "Xīngqīliù yě bù xiūxi, nǐ gōngzuò lèi bu lèi?",              english: "You don't rest on Saturdays either — isn't your work tiring?" },
  { key: "C", chinese: "我不喜欢早上运动，我喜欢下午和朋友一起踢足球。", pinyin: "Wǒ bù xǐhuan zǎoshang yùndòng, wǒ xǐhuan xiàwǔ hé péngyou yìqǐ tī zúqiú.", english: "I don't like exercising in the morning — I like playing soccer with friends in the afternoon." },
  { key: "D", chinese: "医生说他不能出院。",                           pinyin: "Yīshēng shuō tā bù néng chū yuàn.",                          english: "The doctor said he can't be discharged." },
  { key: "E", chinese: "他在哪儿呢？你看见他了吗？",                   pinyin: "Tā zài nǎr ne? Nǐ kànjiàn tā le ma?",                       english: "Where is he? Have you seen him?" },
  { key: "F", chinese: "你每天什么时候睡觉？",                         pinyin: "Nǐ měi tiān shénme shíhou shuì jiào?",                       english: "What time do you go to bed every day?" },
];

type Q = { n: number; chinese: string; pinyin: string; english: string; answer: Option["key"] };

// Q31–35 answers D C A B F. Example (他还在教室里学习。) matches E.
const QUESTIONS: Q[] = [
  { n: 31, chinese: "什么？已经三天了，为什么？",           pinyin: "Shénme? Yǐjīng sān tiān le, wèi shénme?",           english: "What? It's already three days — why?",              answer: "D" },
  { n: 32, chinese: "我也不喜欢，我早上没时间。",           pinyin: "Wǒ yě bù xǐhuan, wǒ zǎoshang méi shíjiān.",         english: "I don't like it either — I have no time in the morning.", answer: "C" },
  { n: 33, chinese: "是啊，已经一米四了。",                 pinyin: "Shì a, yǐjīng yì mǐ sì le.",                         english: "Yeah, he's already 1.4 m.",                          answer: "A" },
  { n: 34, chinese: "没关系，星期天我有不少时间休息。",     pinyin: "Méi guānxi, xīngqītiān wǒ yǒu bù shǎo shíjiān xiūxi.", english: "It's fine — I have plenty of time to rest on Sunday.", answer: "B" },
  { n: 35, chinese: "九点多吧，很早。我早上起床也很早。",   pinyin: "Jiǔ diǎn duō ba, hěn zǎo. Wǒ zǎoshang qǐ chuáng yě hěn zǎo.", english: "Just after nine — quite early. I also get up early in the morning.", answer: "F" },
];

function Reading4() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(Option["key"] | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;
  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length, [answers]);
  const choose = (k: Option["key"]) => { if (revealed) return; const n = [...answers]; n[i] = k; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };
  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;
  const correct = OPTIONS.find((o) => o.key === q.answer)!;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk2/lesson2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 2
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 2 · Reading</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 4 — Match Q & A</h1>
          <p className="mt-2 text-sm text-muted-foreground">For each reply, pick the sentence above that it best answers.</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {q.n} <span className="text-muted-foreground">({i + 1} / {total})</span></span>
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
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Reply {q.n}</p>
                <p className="mt-2 text-sm text-muted-foreground">{q.pinyin}</p>
                <p className="mt-1 text-2xl font-bold">{q.chinese}</p>
                {revealed && (<p className="mt-2 text-xs italic text-muted-foreground">{q.english}</p>)}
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
                        showRight ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40" : showWrong ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40" : "border-border hover:border-primary/50 hover:bg-muted/40"
                      } ${revealed ? "cursor-default" : ""}`}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted font-bold">{o.key}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">{o.pinyin}</span>
                        <span className="block text-base font-medium">{o.chinese}</span>
                        {revealed && (<span className="mt-1 block text-xs italic text-muted-foreground">{o.english}</span>)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : `✗ The answer is ${q.answer}.`}</p>
                  <div className="mt-3 space-y-1">
                    <p className="text-base font-bold">{correct.chinese}</p>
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
              <Link to="/hsk2/lesson2/pronunciation1"><Button className="gap-2">Next: Pronunciation Part 1 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
