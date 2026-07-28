import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Volume2, Loader2, Check, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fetchAudio } from "@/lib/tts-client";
import { PINYIN_INSTRUCTIONS } from "@/lib/pinyin-tts";

export type DrillItem = {
  pinyin: string;
  audio: string; // Chinese character(s) sent to TTS
  meaning?: string;
};

type Props = {
  title: string;
  subtitle: string;
  items: DrillItem[];
  backTo: string;
  nextTo: string;
  nextLabel: string;
  crumb?: string;
  backLabel?: string;
};



export function PronunciationDrill({ title, subtitle, items, backTo, nextTo, nextLabel, crumb = "HSK 1 · Lesson 1", backLabel = "Lesson 1" }: Props) {
  const [i, setI] = useState(0);
  const [practiced, setPracticed] = useState<Set<number>>(new Set());
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const total = items.length;
  const item = items[i];

  const play = async () => {
    if (playing) return;
    setPlaying(true);
    try {
      const url = await fetchAudio(item.audio, "F", PINYIN_INSTRUCTIONS);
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
    const t = setTimeout(() => void play(), 250);
    return () => {
      clearTimeout(t);
      if (audioRef.current) audioRef.current.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished]);

  const markPracticed = () => {
    const next = new Set(practiced);
    next.add(i);
    setPracticed(next);
    if (i + 1 < total) setI(i + 1);
    else setFinished(true);
  };

  const restart = () => {
    setI(0);
    setPracticed(new Set());
    setFinished(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <Link to={backTo as any} className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to {backLabel}
        </Link>
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {crumb}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">{subtitle}</p>
        </header>

        {!finished ? (
          <Card className="overflow-hidden border-2 p-0 shadow-lg">
            <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3 text-sm">
              <span className="font-medium">
                {i + 1} <span className="text-muted-foreground">/ {total}</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {items.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-4 rounded-full transition-colors ${
                      practiced.has(idx) ? "bg-emerald-500" : idx === i ? "bg-primary" : "bg-muted-foreground/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 p-8 sm:p-12">
              <div className="text-center">
                <p className="text-5xl font-bold tracking-tight sm:text-6xl">{item.pinyin}</p>
                {item.meaning && (
                  <p className="mt-3 text-sm text-muted-foreground">{item.meaning}</p>
                )}
              </div>

              <Button size="lg" onClick={play} disabled={playing} className="gap-2 rounded-full px-8">
                {playing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                {playing ? "Playing..." : "Play again"}
              </Button>

              <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
                <Button variant="outline" onClick={markPracticed} className="gap-2">
                  <Check className="h-4 w-4" /> I read it — next
                </Button>
                <Button variant="ghost" onClick={play} className="gap-2">
                  <RotateCcw className="h-4 w-4" /> Practice again
                </Button>
              </div>

              <div className="flex w-full items-center justify-between text-sm text-muted-foreground">
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={i === 0}
                  onClick={() => setI(Math.max(0, i - 1))}
                  className="gap-1"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={i + 1 >= total}
                  onClick={() => setI(Math.min(total - 1, i + 1))}
                  className="gap-1"
                >
                  Skip <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-8 text-center shadow-lg">
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Great work
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight">
              You practiced {practiced.size} / {total}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Come back any time to review these syllables again.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={restart} className="gap-2">
                <RotateCcw className="h-4 w-4" /> Practice again
              </Button>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Link to={nextTo as any}>

                <Button className="gap-2">{nextLabel} →</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
