import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk1/lesson11/listening3")({
  component: Part3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 11 · Listening Part 3 — Choose the answer" },
      { name: "description", content: "HSK 1 Lesson 11 listening Part 3: listen and pick the right answer." },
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
    script: [{ speaker: "M", text: "我十点去工作，现在在家。" }],
    question: "他几点工作？",
    transcript: "我十点去工作，现在在家。 问：他几点工作？",
    pinyin: "Wǒ shí diǎn qù gōngzuò, xiànzài zài jiā. Wèn: Tā jǐ diǎn gōngzuò?",
    english: "I go to work at ten; I'm at home now. — What time does he go to work?",
    options: [
      { label: "A", chinese: "九点", pinyin: "jiǔ diǎn" },
      { label: "B", chinese: "十点", pinyin: "shí diǎn" },
      { label: "C", chinese: "十一点", pinyin: "shíyī diǎn" },
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "F", text: "现在八点，我们九点前去看电影。" }],
    question: "他们几点去看电影？",
    transcript: "现在八点，我们九点前去看电影。 问：他们几点去看电影？",
    pinyin: "Xiànzài bā diǎn, wǒmen jiǔ diǎn qián qù kàn diànyǐng. Wèn: Tāmen jǐ diǎn qù kàn diànyǐng?",
    english: "It's eight now; we'll go to the movie before nine. — What time will they go to the movie?",
    options: [
      { label: "A", chinese: "八点五十分", pinyin: "bā diǎn wǔshí fēn" },
      { label: "B", chinese: "九点十分", pinyin: "jiǔ diǎn shí fēn" },
      { label: "C", chinese: "九点三十分", pinyin: "jiǔ diǎn sānshí fēn" },
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "我中午十二点不看书。" }],
    question: "他十二点看书吗？",
    transcript: "我中午十二点不看书。 问：他十二点看书吗？",
    pinyin: "Wǒ zhōngwǔ shí'èr diǎn bú kàn shū. Wèn: Tā shí'èr diǎn kàn shū ma?",
    english: "I don't read at twelve noon. — Does he read at twelve o'clock?",
    options: [
      { label: "A", chinese: "看电影", pinyin: "kàn diànyǐng" },
      { label: "B", chinese: "看书", pinyin: "kàn shū" },
      { label: "C", chinese: "吃饭", pinyin: "chī fàn" },
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "F", text: "我下午喝茶，中午十二点前不喝茶。" }],
    question: "她什么时候喝茶？",
    transcript: "我下午喝茶，中午十二点前不喝茶。 问：她什么时候喝茶？",
    pinyin: "Wǒ xiàwǔ hē chá, zhōngwǔ shí'èr diǎn qián bù hē chá. Wèn: Tā shénme shíhou hē chá?",
    english: "I drink tea in the afternoon; I don't drink tea before noon. — When does she drink tea?",
    options: [
      { label: "A", chinese: "十点", pinyin: "shí diǎn" },
      { label: "B", chinese: "十二点", pinyin: "shí'èr diǎn" },
      { label: "C", chinese: "两点", pinyin: "liǎng diǎn" },
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "他在北京住三天，星期五回家。" }],
    question: "他什么时候回家？",
    transcript: "他在北京住三天，星期五回家。 问：他什么时候回家？",
    pinyin: "Tā zài Běijīng zhù sān tiān, xīngqī wǔ huí jiā. Wèn: Tā shénme shíhou huí jiā?",
    english: "He'll stay in Beijing for three days and return home on Friday. — When does he return home?",
    options: [
      { label: "A", chinese: "星期三", pinyin: "xīngqī sān" },
      { label: "B", chinese: "星期五", pinyin: "xīngqī wǔ" },
      { label: "C", chinese: "不回家", pinyin: "bù huí jiā" },
    ],
    correct: "B",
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
  const choose = (label: string) => { if (revealed) return; const next = [...answers]; next[i] = label; setAnswers(next); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk1/lesson11" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 11
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 11 · Listening</p>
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
                        showCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                        : showWrong ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                        : "border-border hover:border-primary hover:shadow-sm"
                      } ${revealed ? "cursor-default" : "cursor-pointer"}`}>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                        showCorrect ? "bg-emerald-500 text-white" : showWrong ? "bg-rose-500 text-white" : "bg-muted"
                      }`}>{opt.label}</span>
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
              <Link to="/hsk1/lesson11/reading1"><Button className="gap-2">Next: Reading Part 1 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
