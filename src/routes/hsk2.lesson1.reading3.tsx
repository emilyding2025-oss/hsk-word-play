import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, X, RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/hsk2/lesson1/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 1 · Reading Part 3 — True or False" },
      { name: "description", content: "HSK 2 Lesson 1 reading Part 3: judge whether inferences are true or false." },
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

// Q26–30 answers × √ × √ ×
const QUESTIONS: Q[] = [
  {
    n: 26,
    passage: "她喜欢在家看电影，也喜欢睡觉，不喜欢出去。",
    passagePinyin: "Tā xǐhuan zài jiā kàn diànyǐng, yě xǐhuan shuì jiào, bù xǐhuan chūqu.",
    passageEnglish: "She likes watching movies at home, also likes sleeping, and doesn't like going out.",
    inference: "★ 她最喜欢运动。",
    inferencePinyin: "Tā zuì xǐhuan yùndòng.",
    inferenceEnglish: "She likes exercising most.",
    answer: false,
  },
  {
    n: 27,
    passage: "王小姐的小猫在我家，我的小猫在我妈妈家。",
    passagePinyin: "Wáng xiǎojiě de xiǎo māo zài wǒ jiā, wǒ de xiǎo māo zài wǒ māma jiā.",
    passageEnglish: "Miss Wang's kitten is at my home; my kitten is at my mom's home.",
    inference: "★ 我有一个小猫。",
    inferencePinyin: "Wǒ yǒu yí ge xiǎo māo.",
    inferenceEnglish: "I have one kitten.",
    answer: true,
  },
  {
    n: 28,
    passage: "我不想买桌子，我要买几个新椅子。",
    passagePinyin: "Wǒ bù xiǎng mǎi zhuōzi, wǒ yào mǎi jǐ ge xīn yǐzi.",
    passageEnglish: "I don't want to buy a table — I want to buy several new chairs.",
    inference: "★ 我要去商店买桌子。",
    inferencePinyin: "Wǒ yào qù shāngdiàn mǎi zhuōzi.",
    inferenceEnglish: "I'm going to the store to buy a table.",
    answer: false,
  },
  {
    n: 29,
    passage: "听说你在学做中国菜呢，我们一起做吧。",
    passagePinyin: "Tīngshuō nǐ zài xué zuò Zhōngguó cài ne, wǒmen yìqǐ zuò ba.",
    passageEnglish: "I hear you're learning to cook Chinese food — let's cook together.",
    inference: "★ 他们要一起做中国菜。",
    inferencePinyin: "Tāmen yào yìqǐ zuò Zhōngguó cài.",
    inferenceEnglish: "They're going to cook Chinese food together.",
    answer: true,
  },
  {
    n: 30,
    passage: "八月北京很热，九月天气好，你来吧。",
    passagePinyin: "Bā yuè Běijīng hěn rè, jiǔ yuè tiānqì hǎo, nǐ lái ba.",
    passageEnglish: "August in Beijing is hot; September has nice weather — you should come.",
    inference: "★ 八月去北京旅游最好。",
    inferencePinyin: "Bā yuè qù Běijīng lǚyóu zuì hǎo.",
    inferenceEnglish: "August is the best month to travel to Beijing.",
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
        <Link to="/hsk2/lesson1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 1
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 1 · Reading</p>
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
              <Link to="/hsk2/lesson1/reading4"><Button className="gap-2">Next: Reading Part 4 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
