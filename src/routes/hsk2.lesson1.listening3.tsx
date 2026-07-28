import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk2/lesson1/listening3")({
  component: Part3,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 1 · Listening Part 3 — Choose the answer" },
      { name: "description", content: "HSK 2 Lesson 1 listening Part 3." },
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

// Q11–15, answers C B B C A
const QUESTIONS: Question[] = [
  {
    script: [
      { speaker: "F", text: "你觉得什么时候去北京旅游最好？" },
      { speaker: "M", text: "我觉得九月去最好。" },
    ],
    question: "几月去北京旅游最好？",
    transcript: "F: 你觉得什么时候去北京旅游最好？  M: 我觉得九月去最好。 问：几月去北京旅游最好？",
    pinyin: "Nǐ juéde shénme shíhou qù Běijīng lǚyóu zuì hǎo? — Wǒ juéde jiǔ yuè qù zuì hǎo. Wèn: Jǐ yuè qù Běijīng lǚyóu zuì hǎo?",
    english: "When's the best time to travel to Beijing? — September. — Which month is best?",
    options: [
      { label: "A", chinese: "八月",   pinyin: "bā yuè" },
      { label: "B", chinese: "几个月", pinyin: "jǐ ge yuè" },
      { label: "C", chinese: "九月",   pinyin: "jiǔ yuè" },
    ],
    correct: "C",
  },
  {
    script: [
      { speaker: "F", text: "你喜欢上海吗？" },
      { speaker: "M", text: "上海冬天太冷了，我不喜欢。" },
    ],
    question: "男的为什么不喜欢上海？",
    transcript: "F: 你喜欢上海吗？  M: 上海冬天太冷了，我不喜欢。 问：男的为什么不喜欢上海？",
    pinyin: "Nǐ xǐhuan Shànghǎi ma? — Shànghǎi dōngtiān tài lěng le, wǒ bù xǐhuan. Wèn: Nán de wèi shénme bù xǐhuan Shànghǎi?",
    english: "Do you like Shanghai? — Winter in Shanghai is too cold, I don't like it. — Why doesn't he like Shanghai?",
    options: [
      { label: "A", chinese: "太远了", pinyin: "tài yuǎn le" },
      { label: "B", chinese: "太冷了", pinyin: "tài lěng le" },
      { label: "C", chinese: "太热了", pinyin: "tài rè le" },
    ],
    correct: "B",
  },
  {
    script: [
      { speaker: "F", text: "我要去商店，你去吗？" },
      { speaker: "M", text: "我也去，我要买几个新椅子。" },
    ],
    question: "男的要买什么？",
    transcript: "F: 我要去商店，你去吗？  M: 我也去，我要买几个新椅子。 问：男的要买什么？",
    pinyin: "Wǒ yào qù shāngdiàn, nǐ qù ma? — Wǒ yě qù, wǒ yào mǎi jǐ ge xīn yǐzi. Wèn: Nán de yào mǎi shénme?",
    english: "I'm going to the store, are you coming? — Yes, I want to buy some new chairs. — What does the man want to buy?",
    options: [
      { label: "A", chinese: "桌子", pinyin: "zhuōzi" },
      { label: "B", chinese: "椅子", pinyin: "yǐzi" },
      { label: "C", chinese: "杯子", pinyin: "bēizi" },
    ],
    correct: "B",
  },
  {
    script: [
      { speaker: "F", text: "王医生的女儿今年多大了？" },
      { speaker: "M", text: "十四岁了。" },
    ],
    question: "王医生的女儿今年多大了？",
    transcript: "F: 王医生的女儿今年多大了？  M: 十四岁了。 问：王医生的女儿今年多大了？",
    pinyin: "Wáng yīshēng de nǚ'ér jīnnián duō dà le? — Shísì suì le. Wèn: Wáng yīshēng de nǚ'ér jīnnián duō dà le?",
    english: "How old is Dr. Wang's daughter this year? — Fourteen. — How old is she?",
    options: [
      { label: "A", chinese: "不到十岁", pinyin: "bú dào shí suì" },
      { label: "B", chinese: "四十岁",   pinyin: "sìshí suì" },
      { label: "C", chinese: "十多岁",   pinyin: "shí duō suì" },
    ],
    correct: "C",
  },
  {
    script: [
      { speaker: "F", text: "我觉得这个杯子很漂亮。" },
      { speaker: "M", text: "你也很喜欢？这是我在北京买的。" },
    ],
    question: "女的觉得什么很漂亮？",
    transcript: "F: 我觉得这个杯子很漂亮。  M: 你也很喜欢？这是我在北京买的。 问：女的觉得什么很漂亮？",
    pinyin: "Wǒ juéde zhège bēizi hěn piàoliang. — Nǐ yě hěn xǐhuan? Zhè shì wǒ zài Běijīng mǎi de. Wèn: Nǚ de juéde shénme hěn piàoliang?",
    english: "I think this cup is very pretty. — You like it too? I bought it in Beijing. — What does she think is pretty?",
    options: [
      { label: "A", chinese: "杯子",   pinyin: "bēizi" },
      { label: "B", chinese: "北京",   pinyin: "Běijīng" },
      { label: "C", chinese: "茶杯",   pinyin: "chábēi" },
    ],
    correct: "A",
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
    return () => { clearTimeout(t); if (controllerRef.current) controllerRef.current.stop(); setPlaying(false); };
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
        <Link to="/hsk2/lesson1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 1
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 1 · Listening</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 3 — Choose the answer</h1>
        </header>

        {!started ? (
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold">How this part works</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• You will hear a short dialogue, then a question.</li>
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
              <Link to="/hsk2/lesson1/reading1"><Button className="gap-2">Next: Reading Part 1 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
