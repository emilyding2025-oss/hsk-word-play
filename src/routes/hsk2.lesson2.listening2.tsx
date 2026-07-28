import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Loader2, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import imgA from "@/assets/l2l2-l2-a-girl.jpg";
import imgB from "@/assets/l2l2-l2-b-doctor.jpg";
import imgC from "@/assets/l2l2-l2-c-library.jpg";
import imgD from "@/assets/l2l2-l2-d-football.jpg";
import imgE from "@/assets/l2l2-l2-e-stomach.jpg";
import imgF from "@/assets/l2l2-l2-f-jog.jpg";
import { playSequence, type Speaker } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk2/lesson2/listening2")({
  component: Part2,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 2 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 2 Lesson 2 listening Part 2: match dialogues to pictures." },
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
  { id: "F", image: imgF, label: "F" },
];

// Q6–10, answers F E C A B. D is the example (踢足球).
const QUESTIONS: Question[] = [
  {
    dialogue: [
      { speaker: "M", text: "你爸爸每天运动吗？" },
      { speaker: "F", text: "对，他每天早上出去跑步。" },
    ],
    correct: "F",
    transcript: "M: 你爸爸每天运动吗？  F: 对，他每天早上出去跑步。",
    pinyin: "M: Nǐ bàba měi tiān yùndòng ma?  F: Duì, tā měi tiān zǎoshang chūqu pǎobù.",
    english: "Does your dad exercise every day? — Yes, he goes running every morning.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你怎么了？" },
      { speaker: "F", text: "身体不好，已经两天了。" },
    ],
    correct: "E",
    transcript: "M: 你怎么了？  F: 身体不好，已经两天了。",
    pinyin: "M: Nǐ zěnme le?  F: Shēntǐ bù hǎo, yǐjīng liǎng tiān le.",
    english: "What's wrong? — I've been feeling unwell for two days.",
  },
  {
    dialogue: [
      { speaker: "M", text: "明天下午你有时间吗？我们去看电影吧。" },
      { speaker: "F", text: "对不起，我要看书，没有时间。" },
    ],
    correct: "C",
    transcript: "M: 明天下午你有时间吗？我们去看电影吧。  F: 对不起，我要看书，没有时间。",
    pinyin: "M: Míngtiān xiàwǔ nǐ yǒu shíjiān ma? Wǒmen qù kàn diànyǐng ba.  F: Duìbuqǐ, wǒ yào kàn shū, méi yǒu shíjiān.",
    english: "Are you free tomorrow afternoon? Let's see a movie. — Sorry, I need to read — no time.",
  },
  {
    dialogue: [
      { speaker: "F", text: "你的小女儿多高？" },
      { speaker: "M", text: "一米多一点儿吧。" },
    ],
    correct: "A",
    transcript: "F: 你的小女儿多高？  M: 一米多一点儿吧。",
    pinyin: "F: Nǐ de xiǎo nǚ'ér duō gāo?  M: Yì mǐ duō yìdiǎnr ba.",
    english: "How tall is your little daughter? — A little over one meter.",
  },
  {
    dialogue: [
      { speaker: "F", text: "医生，我明天能出院吗？" },
      { speaker: "M", text: "能，回家每天吃这个药。" },
    ],
    correct: "B",
    transcript: "F: 医生，我明天能出院吗？  M: 能，回家每天吃这个药。",
    pinyin: "F: Yīshēng, wǒ míngtiān néng chū yuàn ma?  M: Néng, huí jiā měi tiān chī zhège yào.",
    english: "Doctor, can I be discharged tomorrow? — Yes, take this medicine every day at home.",
  },
];

function Part2() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [usedChoices, setUsedChoices] = useState<string[]>(["D"]);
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
    return () => { clearTimeout(t); if (controllerRef.current) controllerRef.current.stop(); setPlaying(false); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished]);

  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].correct).length, [answers]);
  const choose = (id: string) => { if (revealed) return; const n = [...answers]; n[i] = id; setAnswers(n); setUsedChoices((u) => (u.includes(id) ? u : [...u, id])); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); setUsedChoices(["D"]); };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.correct;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link to="/hsk2/lesson2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 2
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 2 · Listening</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 2 — Match the picture</h1>
          <p className="mt-2 text-sm text-muted-foreground">Example: D — 我最喜欢踢足球。 Now pick a picture for each dialogue.</p>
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
                  const isExample = c.id === "D";
                  return (
                    <button key={c.id} type="button" disabled={revealed || isExample} onClick={() => choose(c.id)}
                      className={`group relative overflow-hidden rounded-xl border-2 bg-muted transition ${
                        showCorrect ? "border-emerald-500 ring-2 ring-emerald-400" : showWrong ? "border-rose-500 ring-2 ring-rose-400" : isUsed || isExample ? "border-muted-foreground/20 opacity-50" : "border-border hover:border-primary hover:shadow-md"
                      } ${revealed || isExample ? "cursor-default" : "cursor-pointer"}`}>
                      <img src={c.image} alt={`Choice ${c.label}`} width={1024} height={1024} loading="lazy" className="aspect-square w-full object-cover" />
                      <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-sm font-bold shadow">{c.label}</span>
                      {isExample && (<span className="absolute right-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-semibold shadow">Example</span>)}
                      {showCorrect && (<span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow"><Check className="h-4 w-4" /></span>)}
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
              <Link to="/hsk2/lesson2/listening3"><Button className="gap-2">Next: Listening Part 3 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
