import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson1/initials")({
  component: Part4,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 1 · Part 4 — Pick the initial" },
      { name: "description", content: "Listen to a Mandarin syllable and choose its correct initial consonant." },
    ],
  }),
});

// Each question: student hears one syllable and picks which initial it starts with.
const ITEMS: ListenChoiceItem[] = [
  { audio: "嗨", pinyin: "hāi", meaning: "hi", prompt: "___ āi", choices: ["h", "k", "x", "sh"], correct: "h" },
  { audio: "快", pinyin: "kuài", meaning: "fast", prompt: "___ uài", choices: ["k", "g", "h", "zh"], correct: "k" },
  { audio: "笑", pinyin: "xiào", meaning: "to laugh", prompt: "___ iào", choices: ["x", "j", "q", "sh"], correct: "x" },
  { audio: "姨", pinyin: "yí", meaning: "aunt", prompt: "___ í", choices: ["y", "j", "q", "x"], correct: "y" },
  { audio: "伞", pinyin: "sǎn", meaning: "umbrella", prompt: "___ ǎn", choices: ["s", "sh", "c", "z"], correct: "s" },
  { audio: "左", pinyin: "zuǒ", meaning: "left", prompt: "___ uǒ", choices: ["z", "zh", "s", "c"], correct: "z" },
  { audio: "不", pinyin: "bù", meaning: "no / not", prompt: "___ ù", choices: ["b", "p", "m", "f"], correct: "b" },
  { audio: "小", pinyin: "xiǎo", meaning: "small", prompt: "___ iǎo", choices: ["x", "j", "q", "sh"], correct: "x" },
  { audio: "血", pinyin: "xuè", meaning: "blood", prompt: "___ uè", choices: ["x", "j", "q", "y"], correct: "x" },
  { audio: "架", pinyin: "jià", meaning: "frame", prompt: "___ ià", choices: ["j", "x", "q", "y"], correct: "j" },
];

function Part4() {
  return (
    <ListenChoiceQuiz
      title="Part 4 — Pick the initial"
      subtitle="Listen to the syllable and choose the initial consonant you hear."
      items={ITEMS}
      backTo="/hsk1/lesson1"
      nextTo="/hsk1/lesson1/finals"
      nextLabel="Next: Part 5 finals"
      choicesLabel="What is the initial?"
    />
  );
}
