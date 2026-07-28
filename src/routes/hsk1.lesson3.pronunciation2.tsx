import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, Loader2, ArrowLeft, Check, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fetchAudio } from "@/lib/tts-client";

export const Route = createFileRoute("/hsk1/lesson3/pronunciation2")({
  component: Pron2,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 3 · Pronunciation Part 2 — Tone of 不" },
      { name: "description", content: "Listen and mark the correct tone on 不: bù (4th) vs. bú (2nd, before a 4th-tone syllable)." },
    ],
  }),
});

/** 不 becomes bú (2nd) only when the next syllable is 4th tone; otherwise bù (4th). */
type Q = {
  n: number;
  word: string;          // 不X full word
  audio: string;         // TTS text — full word so learner hears the tone in context
  pinyinFull: string;    // full word pinyin with correct 不
  english: string;
  answer: "bù" | "bú";
};

const QUESTIONS: Q[] = [
  { n: 9,  word: "不是", audio: "不是", pinyinFull: "bú shì",   english: "is not",              answer: "bú" },
  { n: 10, word: "不想", audio: "不想", pinyinFull: "bù xiǎng", english: "don't want to",       answer: "bù" },
  { n: 11, word: "不好", audio: "不好", pinyinFull: "bù hǎo",   english: "not good",            answer: "bù" },
  { n: 12, word: "不看", audio: "不看", pinyinFull: "bú kàn",   english: "don't watch/read",    answer: "bú" },
  { n: 13, word: "不能", audio: "不能", pinyinFull: "bù néng",  english: "cannot",              answer: "bù" },
  { n: 14, word: "不说", audio: "不说", pinyinFull: "bù shuō",  english: "don't speak",         answer: "bù" },
  { n: 15, word: "不去", audio: "不去", pinyinFull: "bú qù",    english: "don't go",            answer: "bú" },
  { n: 16, word: "不买", audio: "不买", pinyinFull: "bù mǎi",   english: "don't buy",           answer: "bù" },
];

function Pron2() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<("bù" | "bú" | null)[]>(() => QUESTIONS.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  const play = async () => {
    if (playing) return;
    setPlaying(true);
    try {
      const url = await fetchAudio(q.audio, "F");
      if (audioRef.current) audioRef.current.pause();
      const a = new Audio(url);
      audioRef.current = a;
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
    const t = setTimeout(() => void play(), 300);
    return () => { clearTimeout(t); if (audioRef.current) audioRef.current.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished]);

  const score = useMemo(() => answers.filter((a, idx) => a === QUESTIONS[idx].answer).length, [answers]);
  const choose = (v: "bù" | "bú") => { if (revealed) return; const n = [...answers]; n[i] = v; setAnswers(n); setRevealed(true); };
  const nextQ = () => { setRevealed(false); if (i + 1 < total) setI(i + 1); else setFinished(true); };
  const restart = () => { setI(0); setAnswers(QUESTIONS.map(() => null)); setRevealed(false); setFinished(false); };

  const user = answers[i];
  const isCorrect = revealed && user === q.answer;
  const nextSyllable = q.pinyinFull.split(" ").slice(1).join(" ");

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link to="/hsk1/lesson3" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Lesson 3
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">HSK 1 · Lesson 3 · Pronunciation</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Part 2 — Tone of 不</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Listen and choose the correct tone on 不. Rule: 不 is normally <b>bù</b> (4th tone), but changes to <b>bú</b> (2nd tone) when the next syllable is 4th tone.
          </p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">Question {i + 1} <span className="text-muted-foreground">/ {total}</span></span>
              <div className="flex flex-wrap gap-1">
                {QUESTIONS.map((_, idx) => (
                  <span key={idx} className={`h-1.5 w-4 rounded-full ${
                    idx < i ? (answers[idx] === QUESTIONS[idx].answer ? "bg-emerald-500" : "bg-rose-500") : idx === i ? "bg-primary" : "bg-muted-foreground/20"
                  }`} />
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col items-center gap-6">
                <Button size="lg" variant="secondary" disabled={playing} onClick={play} className="gap-2 rounded-full px-6">
                  {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  {playing ? "Playing..." : "Play audio"}
                </Button>

                <div className="w-full text-center">
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">The word is</p>
                  <p className="mt-2 text-5xl font-bold tracking-wider">{q.word}</p>
                  <p className="mt-2 text-lg italic text-muted-foreground">bu {nextSyllable}</p>
                </div>

                <div className="grid w-full grid-cols-2 gap-3">
                  {(["bù", "bú"] as const).map((c) => {
                    const showCorrect = revealed && c === q.answer;
                    const showWrong = revealed && user === c && c !== q.answer;
                    return (
                      <button key={c} type="button" disabled={revealed} onClick={() => choose(c)}
                        className={`rounded-xl border-2 py-6 text-2xl font-bold transition ${
                          showCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30" : showWrong ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30" : "border-border bg-background hover:border-primary hover:shadow-sm"
                        } ${revealed ? "cursor-default" : "cursor-pointer"}`}>
                        <span className="flex items-center justify-center gap-2">
                          {c}
                          {showCorrect && <Check className="h-5 w-5 text-emerald-600" />}
                          {showWrong && <X className="h-5 w-5 text-rose-600" />}
                        </span>
                        <span className="mt-1 block text-xs font-normal text-muted-foreground">
                          {c === "bù" ? "4th tone" : "2nd tone"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {revealed && (
                <div className={`mt-6 rounded-lg border p-5 text-center ${isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"}`}>
                  <p className="text-sm font-semibold">{isCorrect ? "✓ Correct!" : `✗ The answer is "${q.answer}".`}</p>
                  <div className="mt-3 space-y-1">
                    <p className="text-2xl font-bold">{q.word}</p>
                    <p className="text-base italic opacity-90">{q.pinyinFull}</p>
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
              <Button variant="outline" onClick={restart} className="gap-2"><RotateCcw className="h-4 w-4" /> Try again</Button>
              <Link to="/hsk1/lesson3"><Button className="gap-2">Back to Lesson 3 →</Button></Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
