import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import imgA from "@/assets/l10-l2-a-under-table.jpg";
import imgB from "@/assets/l10-l2-b-building.jpg";
import imgC from "@/assets/l10-l2-c-handshake.jpg";
import imgD from "@/assets/l10-l2-d-behind.jpg";
import imgE from "@/assets/l10-laptop.jpg";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk1/lesson10/listening2")({
  component: Part2,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 10 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 10 listening Part 2: match the dialogue to the picture." },
    ],
  }),
});

type Choice = { id: string; image: string; label: string };
type Question = {
  dialogue: { speaker: Speaker; text: string }[];
  correct: string;
  transcript: string;
  pinyin: string;
  english: string;
};

const CHOICES: Choice[] = [
  { id: "A", image: imgA, label: "A" },
  { id: "B", image: imgB, label: "B" },
  { id: "C", image: imgC, label: "C" },
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
];

const QUESTIONS: Question[] = [
  {
    dialogue: [
      { speaker: "M", text: "你的桌子上有什么？" },
      { speaker: "F", text: "我的桌子上有一个电脑。" },
    ],
    correct: "E",
    transcript: "M: 你的桌子上有什么？  F: 我的桌子上有一个电脑。",
    pinyin: "M: Nǐ de zhuōzi shàng yǒu shénme?  F: Wǒ de zhuōzi shàng yǒu yí ge diànnǎo.",
    english: "What's on your table? — There's a computer on my table.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你女儿呢？" },
      { speaker: "F", text: "在那儿，她在桌子下面。" },
    ],
    correct: "A",
    transcript: "M: 你女儿呢？  F: 在那儿，她在桌子下面。",
    pinyin: "M: Nǐ nǚ'ér ne?  F: Zài nàr, tā zài zhuōzi xiàmiàn.",
    english: "Where's your daughter? — Over there, she's under the table.",
  },
  {
    dialogue: [
      { speaker: "M", text: "谁是大卫？" },
      { speaker: "F", text: "我后面的那个人是大卫。" },
    ],
    correct: "D",
    transcript: "M: 谁是大卫？  F: 我后面的那个人是大卫。",
    pinyin: "M: Shéi shì Dàwèi?  F: Wǒ hòumiàn de nà ge rén shì Dàwèi.",
    english: "Who is David? — The person behind me is David.",
  },
  {
    dialogue: [
      { speaker: "F", text: "李老师家在后面吗？" },
      { speaker: "M", text: "不是，李老师家在前面。" },
    ],
    correct: "B",
    transcript: "F: 李老师家在后面吗？  M: 不是，李老师家在前面。",
    pinyin: "F: Lǐ lǎoshī jiā zài hòumiàn ma?  M: Bú shì, Lǐ lǎoshī jiā zài qiánmiàn.",
    english: "Is Teacher Li's house behind us? — No, Teacher Li's house is in front.",
  },
];


function Part2() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [usedChoices, setUsedChoices] = useState<string[]>([]);

  const controllerRef = useRef<{ stop: () => void } | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  const playDialogue = () => {
    if (controllerRef.current) controllerRef.current.stop();
    setPlaying(true);
    const ctrl = playSequence(
      q.dialogue.map((d) => ({ text: d.text, speaker: d.speaker })),
    );
    controllerRef.current = ctrl;
    ctrl.promise.finally(() => setPlaying(false));
  };

  useEffect(() => {
    if (finished) return;
    const t = setTimeout(() => playDialogue(), 300);
    return () => {
      clearTimeout(t);
      if (controllerRef.current) controllerRef.current.stop();
      setPlaying(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished]);

  const score = useMemo(
    () => answers.filter((a, idx) => a === QUESTIONS[idx].correct).length,
    [answers],
  );

  const choose = (choiceId: string) => {
    if (revealed) return;
    const next = [...answers];
    next[i] = choiceId;
    setAnswers(next);
    setUsedChoices((u) => (u.includes(choiceId) ? u : [...u, choiceId]));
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
    setUsedChoices([]);
  };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/hsk1/lesson10"
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 10
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            HSK 1 · Lesson 10 · Listening
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Part 2 — Match the picture
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Listen to a short dialogue between a man and a woman, then choose the picture it describes.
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
                <Button
                  size="lg"
                  variant="secondary"
                  disabled={playing}
                  onClick={playDialogue}
                  className="gap-2 rounded-full px-6"
                >
                  {playing ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Volume2 className="h-5 w-5" />
                  )}
                  {playing ? "Playing dialogue..." : "Play dialogue"}
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CHOICES.map((c) => {
                  const isUsed = usedChoices.includes(c.id) && !(revealed && userAnswer === c.id);
                  const showCorrect = revealed && c.id === q.correct;
                  const showWrong = revealed && userAnswer === c.id && c.id !== q.correct;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => choose(c.id)}
                      className={`group relative overflow-hidden rounded-xl border-2 bg-muted transition ${
                        showCorrect
                          ? "border-emerald-500 ring-2 ring-emerald-400"
                          : showWrong
                            ? "border-rose-500 ring-2 ring-rose-400"
                            : isUsed
                              ? "border-muted-foreground/20 opacity-50"
                              : "border-border hover:border-primary hover:shadow-md"
                      } ${revealed ? "cursor-default" : "cursor-pointer"}`}
                    >
                      <img
                        src={c.image}
                        alt={`Choice ${c.label}`}
                        width={1024}
                        height={1024}
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-sm font-bold shadow">
                        {c.label}
                      </span>
                      {showCorrect && (
                        <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                          <Check className="h-4 w-4" />
                        </span>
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
                    {isCorrect ? "✓ Correct!" : `✗ The answer is ${q.correct}.`}
                  </p>
                  <div className="mt-3 space-y-1">
                    <p className="text-base font-medium">{q.transcript}</p>
                    <p className="text-sm italic opacity-80">{q.pinyin}</p>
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
            <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2">
              {QUESTIONS.map((qq, idx) => {
                const ok = answers[idx] === qq.correct;
                return (
                  <div
                    key={idx}
                    className={`rounded-md border p-2 text-xs ${
                      ok
                        ? "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40"
                        : "border-rose-300 bg-rose-50 dark:bg-rose-950/40"
                    }`}
                  >
                    <div className="font-semibold">Q{idx + 5}</div>
                    <div className="opacity-70">
                      {answers[idx] ?? "—"} / {qq.correct}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button onClick={restart} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" /> Try again
              </Button>
              <Link to="/hsk1/lesson10/listening3">
                <Button className="gap-2">
                  Next: Listening Part 3 →
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
