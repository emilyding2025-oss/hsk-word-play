import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk1/lesson3/listening3")({
  component: Part3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 3 · Listening Part 3 — Choose the answer" },
      { name: "description", content: "HSK 1 Lesson 3 listening Part 3." },
    ],
  }),
});

type Option = { label: "A" | "B" | "C"; chinese: string; pinyin: string };
type Question = {
  script: { speaker: Speaker; text: string }[];
  question: string;
  transcript: string;
  pinyin: string;
  english: string;
  options: Option[];
  correct: "A" | "B" | "C";
};

const QUESTIONS: Question[] = [
  {
    script: [{ speaker: "F", text: "我叫李月，我是老师。" }],
    question: "她叫什么名字？",
    transcript: "我叫李月，我是老师。 问：她叫什么名字？",
    pinyin: "Wǒ jiào Lǐ Yuè, wǒ shì lǎoshī. Wèn: Tā jiào shénme míngzi?",
    english: "My name is Li Yue, I'm a teacher. — What's her name?",
    options: [
      { label: "A", chinese: "李月", pinyin: "Lǐ Yuè" },
      { label: "B", chinese: "刘月", pinyin: "Liú Yuè" },
      { label: "C", chinese: "王月", pinyin: "Wáng Yuè" },
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "大卫是美国人，他是学生。" }],
    question: "大卫是中国人吗？",
    transcript: "大卫是美国人，他是学生。 问：大卫是中国人吗？",
    pinyin: "Dàwèi shì Měiguó rén, tā shì xuésheng. Wèn: Dàwèi shì Zhōngguó rén ma?",
    english: "David is American, he's a student. — Is David Chinese?",
    options: [
      { label: "A", chinese: "是", pinyin: "shì" },
      { label: "B", chinese: "不是", pinyin: "bú shì" },
      { label: "C", chinese: "不知道", pinyin: "bù zhīdào" },
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "他叫王心，他是中国人。" }],
    question: "他是哪国人？",
    transcript: "他叫王心，他是中国人。 问：他是哪国人？",
    pinyin: "Tā jiào Wáng Xīn, tā shì Zhōngguó rén. Wèn: Tā shì nǎ guó rén?",
    english: "His name is Wang Xin, he's Chinese. — Which country is he from?",
    options: [
      { label: "A", chinese: "美国人", pinyin: "Měiguó rén" },
      { label: "B", chinese: "中国人", pinyin: "Zhōngguó rén" },
      { label: "C", chinese: "日本人", pinyin: "Rìběn rén" },
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "我叫马丁，我是美国人，我是学生。" }],
    question: "马丁是哪国人？",
    transcript: "我叫马丁，我是美国人，我是学生。 问：马丁是哪国人？",
    pinyin: "Wǒ jiào Mǎdīng, wǒ shì Měiguó rén, wǒ shì xuésheng. Wèn: Mǎdīng shì nǎ guó rén?",
    english: "My name is Martin, I'm American, I'm a student. — Which country is Martin from?",
    options: [
      { label: "A", chinese: "中国人", pinyin: "Zhōngguó rén" },
      { label: "B", chinese: "日本人", pinyin: "Rìběn rén" },
      { label: "C", chinese: "美国人", pinyin: "Měiguó rén" },
    ],
    correct: "C",
  },
];

function Part3() {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const controllerRef = useRef<{ stop: () => void } | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  const playAll = () => {
    if (controllerRef.current) controllerRef.current.stop();
    setPlaying(true);
    const narrator: Speaker = q.script[q.script.length - 1].speaker === "F" ? "M" : "F";
    const lines = [
      ...q.script.map((s) => ({ text: s.text, speaker: s.speaker })),
      { text: `问：${q.question}`, speaker: narrator },
    ];
    const ctrl = playSequence(lines);
    controllerRef.current = ctrl;
    ctrl.promise.finally(() => setPlaying(false));
  };

  useEffect(() => {
    if (!started || finished) return;
    const t = setTimeout(() => playAll(), 300);
    return () => {
      clearTimeout(t);
      if (controllerRef.current) controllerRef.current.stop();
      setPlaying(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, started, finished]);

  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].correct).length, [answers]);
  const choose = (label: string) => { if (revealed) return; const n = [...answers]; n[i] = label; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk1/lesson3" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 3
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 3 · Listening</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 3 — Choose the answer</h1>
        </header>

        {!started ? (
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold">How this part works</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• You will hear a short spoken sentence, then a question.</li>
              <li>• You will not see the Chinese text — just listen carefully.</li>
              <li>• Three answer choices are shown on screen with pinyin.</li>
              <li>• Tap the choice that best answers the question.</li>
              <li>• You can replay the audio as many times as you need.</li>
            </ul>
            <Button className="mt-6 w-full" size="lg" onClick={() => setStarted(true)}>Start Part 3</Button>
          </Card>
        ) : !finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {i + 1} <span className="text-muted-foreground">/ {total}</span></span>
              <div className="flex gap-1">
                {QUESTIONS.map((_, idx) => (
                  <span key={idx} className={`h-1.5 w-6 rounded-full transition-colors ${
                    idx < i ? (answers[idx] === QUESTIONS[idx].correct ? "bg-emerald-500" : "bg-rose-500") : idx === i ? "bg-primary" : "bg-muted-foreground/20"
                  }`} />
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex justify-center">
                <Button size="lg" variant="secondary" disabled={playing} onClick={playAll} className="gap-2 rounded-full px-6">
                  {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  {playing ? "Playing..." : "Play audio"}
                </Button>
              </div>

              <div className="mt-8 grid gap-3">
                {q.options.map((opt) => {
                  const showCorrect = revealed && opt.label === q.correct;
                  const showWrong = revealed && userAnswer === opt.label && opt.label !== q.correct;
                  return (
                    <button key={opt.label} type="button" disabled={revealed} onClick={() => choose(opt.label)}
                      className={`flex items-center gap-4 rounded-xl border-2 bg-background p-4 text-left transition ${
                        showCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30" : showWrong ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30" : "border-border hover:border-primary hover:shadow-sm"
                      } ${revealed ? "cursor-default" : "cursor-pointer"}`}>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ${showCorrect ? "bg-emerald-500 text-white" : showWrong ? "bg-rose-500 text-white" : "bg-muted"}`}>{opt.label}</span>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-muted-foreground">{opt.pinyin}</p>
                        <p className="text-xl font-semibold">{opt.chinese}</p>
                      </div>
                      {showCorrect && <Check className="h-5 w-5 text-emerald-600" />}
                      {showWrong && <X className="h-5 w-5 text-rose-600" />}
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : `✗ The answer is ${q.correct}.`}</p>
                  <div className="mt-3 space-y-1">
                    <p className="text-base font-medium">{q.transcript}</p>
                    <p className="text-sm italic opacity-80">{q.pinyin}</p>
                    <p className="text-sm opacity-70">{q.english}</p>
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
              <Link to="/hsk1/lesson3/reading1"><Button className="gap-2">Next: Reading Part 1 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
