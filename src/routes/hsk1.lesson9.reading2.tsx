import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/hsk1/lesson9/reading2")({
  component: Reading2,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 9 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 9 reading Part 2: match each question to the right answer." },
    ],
  }),
});

type Option = {
  key: "A" | "B" | "C" | "D" | "E" | "F";
  chinese: string;
  pinyin: string;
  english: string;
};

const OPTIONS: Option[] = [
  { key: "A", chinese: "我在医院工作。", pinyin: "Wǒ zài yīyuàn gōngzuò.", english: "I work at the hospital." },
  { key: "B", chinese: "不在，李老师在医院。", pinyin: "Bú zài, Lǐ lǎoshī zài yīyuàn.", english: "He's not here — Teacher Li is at the hospital." },
  { key: "C", chinese: "在那儿，椅子下面。", pinyin: "Zài nàr, yǐzi xiàmiàn.", english: "Over there, under the chair." },
  { key: "D", chinese: "她是老师，在学校工作。", pinyin: "Tā shì lǎoshī, zài xuéxiào gōngzuò.", english: "She's a teacher — she works at a school." },
  { key: "E", chinese: "杯子在这儿。", pinyin: "Bēizi zài zhèr.", english: "The cup is right here." },
  { key: "F", chinese: "好的，谢谢！", pinyin: "Hǎo de, xièxie!", english: "OK, thanks!" },
];

type Q = {
  n: number;
  chinese: string;
  pinyin: string;
  english: string;
  answer: Option["key"];
};

const QUESTIONS: Q[] = [
  { n: 18, chinese: "你在哪儿工作？", pinyin: "Nǐ zài nǎr gōngzuò?", english: "Where do you work?", answer: "A" },
  { n: 19, chinese: "我的小狗在哪儿？", pinyin: "Wǒ de xiǎo gǒu zài nǎr?", english: "Where is my puppy?", answer: "C" },
  { n: 20, chinese: "我的杯子呢？", pinyin: "Wǒ de bēizi ne?", english: "Where's my cup?", answer: "E" },
  { n: 21, chinese: "你女儿在哪儿工作？", pinyin: "Nǐ nǚ'ér zài nǎr gōngzuò?", english: "Where does your daughter work?", answer: "D" },
  { n: 22, chinese: "请问，李老师在吗？", pinyin: "Qǐngwèn, Lǐ lǎoshī zài ma?", english: "Excuse me, is Teacher Li here?", answer: "B" },
];

function Reading2() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(Option["key"] | null)[]>(() =>
    QUESTIONS.map(() => null),
  );
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = QUESTIONS[i];
  const total = QUESTIONS.length;
  const score = useMemo(
    () => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length,
    [answers],
  );

  const choose = (key: Option["key"]) => {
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
    setAnswers(QUESTIONS.map(() => null));
    setRevealed(false);
    setFinished(false);
  };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;
  const correct = OPTIONS.find((o) => o.key === q.answer)!;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/hsk1/lesson9"
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 9
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1 · Lesson 9 · Reading
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Part 2 — Match Q & A
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Read each question and pick the answer that best replies to it.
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
                    className={`h-1.5 w-6 rounded-full ${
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
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5 text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Question {q.n}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{q.pinyin}</p>
                <p className="mt-1 text-2xl font-bold">{q.chinese}</p>
                <p className="mt-2 text-xs italic text-muted-foreground">{q.english}</p>
              </div>

              <div className="mt-6 space-y-2">
                {OPTIONS.map((o) => {
                  const isChosen = userAnswer === o.key;
                  const isRight = o.key === q.answer;
                  const showRight = revealed && isRight;
                  const showWrong = revealed && isChosen && !isRight;
                  return (
                    <button
                      key={o.key}
                      onClick={() => choose(o.key)}
                      disabled={revealed}
                      className={`flex w-full items-start gap-3 rounded-lg border-2 p-3 text-left transition ${
                        showRight
                          ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40"
                          : showWrong
                            ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
                            : "border-border hover:border-primary/50 hover:bg-muted/40"
                      } ${revealed ? "cursor-default" : ""}`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted font-bold">
                        {o.key}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">{o.pinyin}</span>
                        <span className="block text-base font-medium">{o.chinese}</span>
                        {revealed && (
                          <span className="mt-1 block text-xs italic text-muted-foreground">
                            {o.english}
                          </span>
                        )}
                      </span>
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
                    {isCorrect ? "✓ Correct!" : `✗ The answer is ${q.answer}.`}
                  </p>
                  <div className="mt-3 space-y-1">
                    <p className="text-lg font-bold">{correct.chinese}</p>
                    <p className="text-sm opacity-80">{correct.pinyin}</p>
                    <p className="text-sm opacity-70">{correct.english}</p>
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
              <Link to="/hsk1/lesson9/reading3">
                <Button className="gap-2">
                  Next: Reading Part 3 →
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
