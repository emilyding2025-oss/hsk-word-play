import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, X, RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/hsk2/lesson3/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 3 · Reading Part 3 — True or False" },
      { name: "description", content: "HSK 2 Lesson 3 reading Part 3: judge whether inferences are true or false." },
    ],
  }),
});

type Q = {
  n: number;
  passage: string;
  passagePinyin: string;
  passageEnglish: string;
  inference: string;
  inferencePinyin: string;
  inferenceEnglish: string;
  answer: boolean;
};

// Q26–30 answers √ √ × √ ×
const QUESTIONS: Q[] = [
  {
    n: 26,
    passage: "这个房间是丽丽的，她喜欢粉色的房间。",
    passagePinyin: "Zhège fángjiān shì Lìli de, tā xǐhuan fěnsè de fángjiān.",
    passageEnglish: "This room is Lili's — she likes a pink room.",
    inference: "★ 丽丽的房间是粉色的。",
    inferencePinyin: "Lìli de fángjiān shì fěnsè de.",
    inferenceEnglish: "Lili's room is pink.",
    answer: true,
  },
  {
    n: 27,
    passage: "桌子上的报纸是昨天的，今天送报纸的没来。",
    passagePinyin: "Zhuōzi shang de bàozhǐ shì zuótiān de, jīntiān sòng bàozhǐ de méi lái.",
    passageEnglish: "The newspaper on the table is yesterday's — today's delivery didn't come.",
    inference: "★ 桌子上的报纸不是今天的。",
    inferencePinyin: "Zhuōzi shang de bàozhǐ bú shì jīntiān de.",
    inferenceEnglish: "The newspaper on the table is not today's.",
    answer: true,
  },
  {
    n: 28,
    passage: "你的药在房间里，这是爸爸的。",
    passagePinyin: "Nǐ de yào zài fángjiān lǐ, zhè shì bàba de.",
    passageEnglish: "Your medicine is in the room; this one is dad's.",
    inference: "★ 房间里的药是爸爸的。",
    inferencePinyin: "Fángjiān lǐ de yào shì bàba de.",
    inferenceEnglish: "The medicine in the room is dad's.",
    answer: false,
  },
  {
    n: 29,
    passage: "这块手表是昨天买的，我很喜欢。",
    passagePinyin: "Zhè kuài shǒubiǎo shì zuótiān mǎi de, wǒ hěn xǐhuan.",
    passageEnglish: "This watch was bought yesterday, and I really like it.",
    inference: "★ 我昨天买了一块手表。",
    inferencePinyin: "Wǒ zuótiān mǎi le yí kuài shǒubiǎo.",
    inferenceEnglish: "I bought a watch yesterday.",
    answer: true,
  },
  {
    n: 30,
    passage: "小王，你喜欢哪个颜色的杯子？给你一个。",
    passagePinyin: "Xiǎo Wáng, nǐ xǐhuan nǎge yánsè de bēizi? Gěi nǐ yí ge.",
    passageEnglish: "Xiao Wang, which color cup do you like? I'll give you one.",
    inference: "★ 他要给小王一个红色杯子。",
    inferencePinyin: "Tā yào gěi Xiǎo Wáng yí ge hóngsè bēizi.",
    inferenceEnglish: "He wants to give Xiao Wang a red cup.",
    answer: false,
  },
];

function Reading3() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;
  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length, [answers]);
  const choose = (v: boolean) => { if (revealed) return; const n = [...answers]; n[i] = v; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };
  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk2/lesson3" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 3
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 3 · Reading</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 3 — True or False</h1>
          <p className="mt-2 text-sm text-muted-foreground">Read the passage, then decide if the ★ inference is correct.</p>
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
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Passage</p>
                <p className="mt-2 text-xl font-semibold leading-relaxed">{q.passage}</p>
                <p className="mt-2 text-sm italic text-muted-foreground">{q.passagePinyin}</p>
              </div>

              <div className="mt-4 rounded-xl border-2 border-dashed border-amber-500/40 bg-amber-500/5 p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Inference</p>
                <p className="mt-2 text-lg font-semibold leading-relaxed">{q.inference}</p>
                <p className="mt-2 text-sm italic text-muted-foreground">{q.inferencePinyin}</p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button size="lg" variant={revealed ? (q.answer === true ? "default" : userAnswer === true ? "destructive" : "outline") : "outline"} disabled={revealed} onClick={() => choose(true)} className="h-16 gap-2 text-lg">
                  <Check className="h-6 w-6" /> 对 (True)
                </Button>
                <Button size="lg" variant={revealed ? (q.answer === false ? "default" : userAnswer === false ? "destructive" : "outline") : "outline"} disabled={revealed} onClick={() => choose(false)} className="h-16 gap-2 text-lg">
                  <X className="h-6 w-6" /> 错 (False)
                </Button>
              </div>

              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : `✗ The answer is ${q.answer ? "√" : "×"}.`}</p>
                  <div className="mt-3 space-y-1 text-sm">
                    <p className="opacity-90">{q.passageEnglish}</p>
                    <p className="opacity-70 italic">Inference: {q.inferenceEnglish}</p>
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
              <Link to="/hsk2/lesson3/reading4"><Button className="gap-2">Next: Reading Part 4 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
