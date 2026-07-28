import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import imgA from "@/assets/l11-l2-a-movie.jpg";
import imgB from "@/assets/l11-l2-b-sept17.jpg";
import imgD from "@/assets/l11-l2-d-clock-110.jpg";
import imgE from "@/assets/l11-l2-e-clock-500.jpg";
import imgF from "@/assets/l11-l2-f-saturday.jpg";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk1/lesson11/listening2")({
  component: Part2,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 11 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 11 listening Part 2: match the dialogue to the picture." },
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
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
  { id: "F", image: imgF, label: "F" },
];

const QUESTIONS: Question[] = [
  {
    dialogue: [
      { speaker: "M", text: "现在几点？" },
      { speaker: "F", text: "现在五点。" },
    ],
    correct: "E",
    transcript: "M: 现在几点？  F: 现在五点。",
    pinyin: "M: Xiànzài jǐ diǎn?  F: Xiànzài wǔ diǎn.",
    english: "What time is it now? — It's five o'clock.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你什么时候见李老师？" },
      { speaker: "F", text: "我下午一点十分去学校见李老师。" },
    ],
    correct: "D",
    transcript: "M: 你什么时候见李老师？  F: 我下午一点十分去学校见李老师。",
    pinyin: "M: Nǐ shénme shíhou jiàn Lǐ lǎoshī?  F: Wǒ xiàwǔ yī diǎn shí fēn qù xuéxiào jiàn Lǐ lǎoshī.",
    english: "When are you meeting Teacher Li? — I'm going to school at 1:10 to see Teacher Li.",
  },
  {
    dialogue: [
      { speaker: "M", text: "我想看电影。" },
      { speaker: "F", text: "好啊，下午我有时间，我们一起去。" },
    ],
    correct: "A",
    transcript: "M: 我想看电影。  F: 好啊，下午我有时间，我们一起去。",
    pinyin: "M: Wǒ xiǎng kàn diànyǐng.  F: Hǎo a, xiàwǔ wǒ yǒu shíjiān, wǒmen yìqǐ qù.",
    english: "I want to see a movie. — Sure, I'm free this afternoon, let's go together.",
  },
  {
    dialogue: [
      { speaker: "F", text: "你星期六工作吗？" },
      { speaker: "M", text: "不工作。" },
    ],
    correct: "F",
    transcript: "F: 你星期六工作吗？  M: 不工作。",
    pinyin: "F: Nǐ xīngqī liù gōngzuò ma?  M: Bù gōngzuò.",
    english: "Do you work on Saturday? — No, I don't.",
  },
  {
    dialogue: [
      { speaker: "F", text: "你什么时候去北京？" },
      { speaker: "M", text: "9月17号去，住三天。" },
    ],
    correct: "B",
    transcript: "F: 你什么时候去北京？  M: 9月17号去，住三天。",
    pinyin: "F: Nǐ shénme shíhou qù Běijīng?  M: Jiǔ yuè shíqī hào qù, zhù sān tiān.",
    english: "When are you going to Beijing? — I'm going on September 17th, staying three days.",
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
    const ctrl = playSequence(q.dialogue.map((d) => ({ text: d.text, speaker: d.speaker })));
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

  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].correct).length, [answers]);
  const choose = (choiceId: string) => {
    if (revealed) return;
    const next = [...answers]; next[i] = choiceId; setAnswers(next);
    setUsedChoices((u) => (u.includes(choiceId) ? u : [...u, choiceId]));
    setRevealed(true);
  };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); setUsedChoices([]); };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link to="/hsk1/lesson11" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 11
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 11 · Listening</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 2 — Match the picture</h1>
          <p className="mt-2 text-sm text-muted-foreground">Listen to a short dialogue and choose the picture it describes.</p>
        </header>

        {!finished ? (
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
                <Button size="lg" variant="secondary" disabled={playing} onClick={playDialogue} className="gap-2 rounded-full px-6">
                  {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  {playing ? "Playing dialogue..." : "Play dialogue"}
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CHOICES.map((c) => {
                  const isUsed = usedChoices.includes(c.id) && !(revealed && userAnswer === c.id);
                  const showCorrect = revealed && c.id === q.correct;
                  const showWrong = revealed && userAnswer === c.id && c.id !== q.correct;
                  return (
                    <button key={c.id} type="button" disabled={revealed} onClick={() => choose(c.id)}
                      className={`group relative overflow-hidden rounded-xl border-2 bg-muted transition ${
                        showCorrect ? "border-emerald-500 ring-2 ring-emerald-400"
                        : showWrong ? "border-rose-500 ring-2 ring-rose-400"
                        : isUsed ? "border-muted-foreground/20 opacity-50"
                        : "border-border hover:border-primary hover:shadow-md"
                      } ${revealed ? "cursor-default" : "cursor-pointer"}`}>
                      <img src={c.image} alt={`Choice ${c.label}`} width={1024} height={1024} loading="lazy" className="aspect-square w-full object-cover" />
                      <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-sm font-bold shadow">{c.label}</span>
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
              <Link to="/hsk1/lesson11/listening3"><Button className="gap-2">Next: Listening Part 3 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
