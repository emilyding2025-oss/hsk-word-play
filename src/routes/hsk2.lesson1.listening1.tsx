import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, Check, X, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import q1 from "@/assets/l2l1-l1-soccer.jpg";
import q2 from "@/assets/l2l1-l1-shirt.jpg";
import q3 from "@/assets/l2l1-l1-eyes.jpg";
import q4 from "@/assets/l2l1-l1-chairs.jpg";
import q5 from "@/assets/l2l1-l1-woman-run.jpg";
import { fetchAudio } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk2/lesson1/listening1")({
  component: Part1,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 1 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 2 Lesson 1 listening Part 1: listen and judge true or false." },
    ],
  }),
});

type Q = { image: string; audio: string; answer: boolean; pinyin: string; english: string };

const QUESTIONS: Q[] = [
  { image: q1, audio: "下午他要踢足球。",         answer: true,  pinyin: "Xiàwǔ tā yào tī zúqiú.",             english: "In the afternoon he's going to play soccer." },
  { image: q2, audio: "妈妈买了几件新衣服。",     answer: false, pinyin: "Māma mǎi le jǐ jiàn xīn yīfu.",       english: "Mom bought several new clothes." },
  { image: q3, audio: "她的眼睛很漂亮。",         answer: true,  pinyin: "Tā de yǎnjing hěn piàoliang.",        english: "Her eyes are very pretty." },
  { image: q4, audio: "我们去买一个新的桌子吧。", answer: false, pinyin: "Wǒmen qù mǎi yí ge xīn de zhuōzi ba.", english: "Let's go buy a new table." },
  { image: q5, audio: "王小姐最喜欢运动。",       answer: true,  pinyin: "Wáng xiǎojiě zuì xǐhuan yùndòng.",     english: "Miss Wang loves exercising most." },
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
        <Link to="/hsk2/lesson1" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 1
        </Link>
        <header className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 2 · Lesson 1 · Listening</p>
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
              <Link to="/hsk2/lesson1/listening2"><Button className="gap-2">Next: Listening Part 2 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
