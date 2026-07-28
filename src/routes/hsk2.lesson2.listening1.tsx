import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, Check, X, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import q1 from "@/assets/l2l2-l1-hospital.jpg";
import q2 from "@/assets/l2l2-l1-dad-run.jpg";
import q3 from "@/assets/l2l2-l1-phone.jpg";
import q4 from "@/assets/l2l2-l1-sick.jpg";
import q5 from "@/assets/l2l2-l1-sleep.jpg";
import { fetchAudio } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk2/lesson2/listening1")({
  component: Part1,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 2 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 2 Lesson 2 listening Part 1: listen and judge true or false." },
    ],
  }),
});

type Q = { image: string; audio: string; answer: boolean; pinyin: string; english: string };

const QUESTIONS: Q[] = [
  { image: q1, audio: "医生说要住一个月，现在不能出院。",     answer: true,  pinyin: "Yīshēng shuō yào zhù yí ge yuè, xiànzài bù néng chū yuàn.", english: "The doctor said I need to stay a month — I can't be discharged now." },
  { image: q2, audio: "我爸爸每天早上都要运动。",             answer: false, pinyin: "Wǒ bàba měi tiān zǎoshang dōu yào yùndòng.",              english: "My dad exercises every morning." },
  { image: q3, audio: "张先生已经给大卫打电话了。",           answer: true,  pinyin: "Zhāng xiānsheng yǐjīng gěi Dàwèi dǎ diànhuà le.",         english: "Mr. Zhang has already called David." },
  { image: q4, audio: "他最近太累了，已经生病了。",           answer: true,  pinyin: "Tā zuìjìn tài lèi le, yǐjīng shēng bìng le.",              english: "He has been too tired recently and is already sick." },
  { image: q5, audio: "他每天十二点睡觉，早上九点起床。",     answer: true,  pinyin: "Tā měi tiān shí'èr diǎn shuì jiào, zǎoshang jiǔ diǎn qǐ chuáng.", english: "He sleeps at 12 every night and gets up at 9 in the morning." },
];

function Part1() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const currentAudio = useRef<HTMLAudioElement | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  const play = async () => {
    if (playing) return;
    setPlaying(true);
    try {
      const url = await fetchAudio(q.audio, "F");
      if (currentAudio.current) currentAudio.current.pause();
      const a = new Audio(url);
      currentAudio.current = a;
      await new Promise<void>((resolve) => {
        a.addEventListener("ended", () => resolve());
        a.addEventListener("error", () => resolve());
        a.play().catch(() => resolve());
      });
    } finally {
      setPlaying(false);
    }
  };

  useEffect(() => {
    if (finished) return;
    const t = setTimeout(() => void play(), 350);
    return () => { clearTimeout(t); if (currentAudio.current) currentAudio.current.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished]);

  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length, [answers]);
  const choose = (v: boolean) => { if (revealed) return; const n = [...answers]; n[i] = v; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };

  const userAnswer = answers[i];
  const isCorrect = revealed && userAnswer === q.answer;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk2/lesson2" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 2
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 2 · Listening</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 1 — True or False</h1>
          <p className="mt-2 text-sm text-muted-foreground">Listen to the sentence and decide whether it matches the picture.</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {i + 1} <span className="text-muted-foreground">/ {total}</span></span>
              <div className="flex gap-1">
                {QUESTIONS.map((_, idx) => (
                  <span key={idx} className={`h-1.5 w-6 rounded-full transition-colors ${
                    idx < i ? (answers[idx] === QUESTIONS[idx].answer ? "bg-emerald-500" : "bg-rose-500") : idx === i ? "bg-primary" : "bg-muted-foreground/20"
                  }`} />
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="relative overflow-hidden rounded-xl border bg-muted">
                <img src={q.image} alt="Listening prompt" loading="lazy" width={1024} height={1024} className="aspect-square w-full object-cover" />
              </div>

              <div className="mt-6 flex justify-center">
                <Button size="lg" variant="secondary" disabled={playing} onClick={play} className="gap-2 rounded-full px-6">
                  {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  {playing ? "Playing..." : "Play audio"}
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Button size="lg" variant={revealed ? (q.answer === true ? "default" : userAnswer === true ? "destructive" : "outline") : "outline"} disabled={revealed} onClick={() => choose(true)} className="h-16 gap-2 text-lg">
                  <Check className="h-6 w-6" /> 对 (True)
                </Button>
                <Button size="lg" variant={revealed ? (q.answer === false ? "default" : userAnswer === false ? "destructive" : "outline") : "outline"} disabled={revealed} onClick={() => choose(false)} className="h-16 gap-2 text-lg">
                  <X className="h-6 w-6" /> 错 (False)
                </Button>
              </div>

              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : "✗ Not quite."}</p>
                  <div className="mt-3 space-y-1">
                    <p className="text-xl font-bold">{q.audio}</p>
                    <p className="text-sm font-medium opacity-80">{q.pinyin}</p>
                    <p className="text-sm opacity-70">{q.english}</p>
                  </div>
                  <p className="mt-2 text-xs opacity-60">Answer: {q.answer ? "对" : "错"}</p>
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
              <Link to="/hsk2/lesson2/listening2"><Button className="gap-2">Next: Listening Part 2 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
