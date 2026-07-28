import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk2/lesson3/listening3")({
  component: Part3,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 3 · Listening Part 3 — Choose the answer" },
      { name: "description", content: "HSK 2 Lesson 3 listening Part 3." },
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

// Q11–15 answers A B C A B
const QUESTIONS: Question[] = [
  {
    script: [
      { speaker: "F", text: "你最喜欢哪块手表？" },
      { speaker: "M", text: "我最喜欢左边的。" },
    ],
    question: "男的最喜欢哪块手表？",
    transcript: "F: 你最喜欢哪块手表？  M: 我最喜欢左边的。 问：男的最喜欢哪块手表？",
    pinyin: "Nǐ zuì xǐhuan nǎ kuài shǒubiǎo? — Wǒ zuì xǐhuan zuǒbian de. Wèn: Nán de zuì xǐhuan nǎ kuài shǒubiǎo?",
    english: "Which watch do you like best? — I like the left one best. — Which watch does he like best?",
    options: [
      { label: "A", chinese: "左边的", pinyin: "zuǒbian de" },
      { label: "B", chinese: "旁边的", pinyin: "pángbiān de" },
      { label: "C", chinese: "右边的", pinyin: "yòubian de" },
    ],
    correct: "A",
  },
  {
    script: [
      { speaker: "F", text: "今天的报纸在桌子上，你看吧。" },
      { speaker: "M", text: "好，我知道了。" },
    ],
    question: "桌子上的报纸是哪天的？",
    transcript: "F: 今天的报纸在桌子上，你看吧。  M: 好，我知道了。 问：桌子上的报纸是哪天的？",
    pinyin: "Jīntiān de bàozhǐ zài zhuōzi shang, nǐ kàn ba. — Hǎo, wǒ zhīdào le. Wèn: Zhuōzi shang de bàozhǐ shì nǎ tiān de?",
    english: "Today's newspaper is on the table, read it. — OK, got it. — Which day's newspaper is on the table?",
    options: [
      { label: "A", chinese: "昨天的", pinyin: "zuótiān de" },
      { label: "B", chinese: "今天的", pinyin: "jīntiān de" },
      { label: "C", chinese: "明天的", pinyin: "míngtiān de" },
    ],
    correct: "B",
  },
  {
    script: [
      { speaker: "F", text: "你听，送牛奶的来了，你去看一下。" },
      { speaker: "M", text: "不是送牛奶的，是送报纸的。" },
    ],
    question: "谁来了？",
    transcript: "F: 你听，送牛奶的来了，你去看一下。  M: 不是送牛奶的，是送报纸的。 问：谁来了？",
    pinyin: "Nǐ tīng, sòng niúnǎi de lái le, nǐ qù kàn yíxià. — Bú shì sòng niúnǎi de, shì sòng bàozhǐ de. Wèn: Shéi lái le?",
    english: "Listen, the milk delivery is here — go check. — It's not the milk delivery, it's the newspaper delivery. — Who came?",
    options: [
      { label: "A", chinese: "送饭的",   pinyin: "sòng fàn de" },
      { label: "B", chinese: "送牛奶的", pinyin: "sòng niúnǎi de" },
      { label: "C", chinese: "送报纸的", pinyin: "sòng bàozhǐ de" },
    ],
    correct: "C",
  },
  {
    script: [
      { speaker: "M", text: "丽丽，这个房间真大，这是谁的房间？" },
      { speaker: "F", text: "这是我爸爸妈妈的房间。" },
    ],
    question: "这是谁的房间？",
    transcript: "M: 丽丽，这个房间真大，这是谁的房间？  F: 这是我爸爸妈妈的房间。 问：这是谁的房间？",
    pinyin: "Lìli, zhège fángjiān zhēn dà, zhè shì shéi de fángjiān? — Zhè shì wǒ bàba māma de fángjiān. Wèn: Zhè shì shéi de fángjiān?",
    english: "Lili, this room is huge, whose room is this? — This is my mom and dad's room. — Whose room is it?",
    options: [
      { label: "A", chinese: "爸爸妈妈的", pinyin: "bàba māma de" },
      { label: "B", chinese: "丽丽的",     pinyin: "Lìli de" },
      { label: "C", chinese: "哥哥的",     pinyin: "gēge de" },
    ],
    correct: "A",
  },
  {
    script: [
      { speaker: "F", text: "哪个杯子是你的？" },
      { speaker: "M", text: "都不是我的，给我一个新的吧。" },
    ],
    question: "哪个杯子是男的的？",
    transcript: "F: 哪个杯子是你的？  M: 都不是我的，给我一个新的吧。 问：哪个杯子是男的的？",
    pinyin: "Nǎge bēizi shì nǐ de? — Dōu bú shì wǒ de, gěi wǒ yí ge xīn de ba. Wèn: Nǎge bēizi shì nán de de?",
    english: "Which cup is yours? — None of them are mine, give me a new one. — Which cup is his?",
    options: [
      { label: "A", chinese: "新的",   pinyin: "xīn de" },
      { label: "B", chinese: "都不是", pinyin: "dōu bú shì" },
      { label: "C", chinese: "都是",   pinyin: "dōu shì" },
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
        <Link to="/hsk2/lesson3" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 3
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 3 · Listening</p>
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
              <Link to="/hsk2/lesson3/reading1"><Button className="gap-2">Next: Reading Part 1 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
