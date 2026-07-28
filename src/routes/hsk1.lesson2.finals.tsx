import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson2/finals")({
  component: Part5,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 · Part 5 — Pick the final" },
      { name: "description", content: "Listen and choose the nasal / compound final of a Mandarin syllable." },
    ],
  }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "门", pinyin: "mén",   meaning: "door",    prompt: "m ___",  choices: ["en", "an", "eng", "in"],    correct: "en" },
  { audio: "山", pinyin: "shān",  meaning: "mountain", prompt: "sh ___", choices: ["an", "ang", "en", "ai"],   correct: "an" },
  { audio: "熊", pinyin: "xióng", meaning: "bear",    prompt: "x ___",  choices: ["iong", "iang", "iu", "ing"], correct: "iong" },
  { audio: "用", pinyin: "yòng",  meaning: "to use",  prompt: "y ___",  choices: ["ong", "eng", "uang", "iong"], correct: "ong" },
  { audio: "双", pinyin: "shuāng", meaning: "pair",   prompt: "sh ___", choices: ["uang", "uan", "ang", "iang"], correct: "uang" },
  { audio: "想", pinyin: "xiǎng", meaning: "to want", prompt: "x ___",  choices: ["iang", "ang", "iong", "ing"], correct: "iang" },
  { audio: "新", pinyin: "xīn",   meaning: "new",     prompt: "x ___",  choices: ["in", "ing", "en", "un"],    correct: "in" },
  { audio: "唱", pinyin: "chàng", meaning: "to sing", prompt: "ch ___", choices: ["ang", "an", "eng", "uang"], correct: "ang" },
  { audio: "能", pinyin: "néng",  meaning: "can",     prompt: "n ___",  choices: ["eng", "en", "ing", "ong"],  correct: "eng" },
  { audio: "困", pinyin: "kùn",   meaning: "sleepy",  prompt: "k ___",  choices: ["un", "uan", "en", "ong"],   correct: "un" },
];

function Part5() {
  return (
    <ListenChoiceQuiz
      title="Part 5 — Pick the final"
      subtitle="Listen and choose the final. Nasal endings -n vs. -ng need careful ears."
      items={ITEMS}
      backTo="/hsk1/lesson2"
      nextTo="/hsk1/lesson2/tones"
      nextLabel="Next: Part 6 tones"
      choicesLabel="What is the final?"
    />
  );
}
