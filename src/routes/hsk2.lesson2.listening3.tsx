import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk2/lesson2/listening3")({
  component: Part3,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 2 · Listening Part 3 — Choose the answer" },
      { name: "description", content: "HSK 2 Lesson 2 listening Part 3." },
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

// Q11–15, answers B C A A B
const QUESTIONS: Question[] = [
  {
    script: [
      { speaker: "F", text: "你什么时候能出院？" },
      { speaker: "M", text: "医生说要再住三天看一看。" },
    ],
    question: "男的明天能出院吗？",
    transcript: "F: 你什么时候能出院？  M: 医生说要再住三天看一看。 问：男的明天能出院吗？",
    pinyin: "Nǐ shénme shíhou néng chū yuàn? — Yīshēng shuō yào zài zhù sān tiān kànyikàn. Wèn: Nán de míngtiān néng chū yuàn ma?",
    english: "When can you leave the hospital? — The doctor said stay three more days. — Can he be discharged tomorrow?",
    options: [
      { label: "A", chinese: "能",     pinyin: "néng" },
      { label: "B", chinese: "不能",   pinyin: "bù néng" },
      { label: "C", chinese: "不知道", pinyin: "bù zhīdào" },
    ],
    correct: "B",
  },
  {
    script: [
      { speaker: "F", text: "你每天早上几点起床？" },
      { speaker: "M", text: "七点多，星期六和星期天十点多起床。" },
    ],
    question: "男的星期六几点起床？",
    transcript: "F: 你每天早上几点起床？  M: 七点多，星期六和星期天十点多起床。 问：男的星期六几点起床？",
    pinyin: "Nǐ měi tiān zǎoshang jǐ diǎn qǐ chuáng? — Qī diǎn duō, xīngqīliù hé xīngqītiān shí diǎn duō qǐ chuáng. Wèn: Nán de xīngqīliù jǐ diǎn qǐ chuáng?",
    english: "What time do you get up every morning? — Just after seven; on Saturdays and Sundays, just after ten. — What time does he get up on Saturday?",
    options: [
      { label: "A", chinese: "六点多", pinyin: "liù diǎn duō" },
      { label: "B", chinese: "七点多", pinyin: "qī diǎn duō" },
      { label: "C", chinese: "十点多", pinyin: "shí diǎn duō" },
    ],
    correct: "C",
  },
  {
    script: [
      { speaker: "M", text: "你一个人做饭累不累？" },
      { speaker: "F", text: "不累，我很喜欢做饭。" },
    ],
    question: "女的觉得做饭累不累？",
    transcript: "M: 你一个人做饭累不累？  F: 不累，我很喜欢做饭。 问：女的觉得做饭累不累？",
    pinyin: "Nǐ yí ge rén zuò fàn lèi bu lèi? — Bú lèi, wǒ hěn xǐhuan zuò fàn. Wèn: Nǚ de juéde zuò fàn lèi bu lèi?",
    english: "Isn't cooking alone tiring? — Not tiring, I love cooking. — Does she think cooking is tiring?",
    options: [
      { label: "A", chinese: "不累", pinyin: "bú lèi" },
      { label: "B", chinese: "很累", pinyin: "hěn lèi" },
      { label: "C", chinese: "累",   pinyin: "lèi" },
    ],
    correct: "A",
  },
  {
    script: [
      { speaker: "F", text: "你女儿今年多大了？" },
      { speaker: "M", text: "今年23岁，已经工作了。" },
    ],
    question: "男的的女儿现在工作了吗？",
    transcript: "F: 你女儿今年多大了？  M: 今年23岁，已经工作了。 问：男的的女儿现在工作了吗？",
    pinyin: "Nǐ nǚ'ér jīnnián duō dà le? — Jīnnián èrshísān suì, yǐjīng gōngzuò le. Wèn: Nán de de nǚ'ér xiànzài gōngzuò le ma?",
    english: "How old is your daughter this year? — 23, and already working. — Is his daughter working now?",
    options: [
      { label: "A", chinese: "工作了",   pinyin: "gōngzuò le" },
      { label: "B", chinese: "在学习",   pinyin: "zài xuéxí" },
      { label: "C", chinese: "在找工作", pinyin: "zài zhǎo gōngzuò" },
    ],
    correct: "A",
  },
  {
    script: [
      { speaker: "F", text: "我这几天身体不好，吃了很多药。" },
      { speaker: "M", text: "我和你一起去医院看看吧。" },
    ],
    question: "女的怎么了？",
    transcript: "F: 我这几天身体不好，吃了很多药。  M: 我和你一起去医院看看吧。 问：女的怎么了？",
    pinyin: "Wǒ zhè jǐ tiān shēntǐ bù hǎo, chī le hěn duō yào. — Wǒ hé nǐ yìqǐ qù yīyuàn kànkan ba. Wèn: Nǚ de zěnme le?",
    english: "I've been unwell these past days and taken a lot of medicine. — Let's go to the hospital together. — What's wrong with her?",
    options: [
      { label: "A", chinese: "去医院了",     pinyin: "qù yīyuàn le" },
      { label: "B", chinese: "病了",         pinyin: "bìng le" },
      { label: "C", chinese: "身体好多了",   pinyin: "shēntǐ hǎo duō le" },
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
        <Link to="/hsk2/lesson2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 2
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 2 · Listening</p>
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
              <Link to="/hsk2/lesson2/reading1"><Button className="gap-2">Next: Reading Part 1 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
