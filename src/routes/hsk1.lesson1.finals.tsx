import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson1/finals")({
  component: Part5,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 1 · Part 5 — Pick the final" },
      { name: "description", content: "Listen to a Mandarin syllable and choose its correct final." },
    ],
  }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "好", pinyin: "hǎo", meaning: "good", prompt: "h ___", choices: ["ao", "ai", "an", "ang"], correct: "ao" },
  { audio: "很", pinyin: "hěn", meaning: "very", prompt: "h ___", choices: ["en", "an", "in", "un"], correct: "en" },
  { audio: "火", pinyin: "huǒ", meaning: "fire", prompt: "h ___", choices: ["uo", "ao", "ou", "u"], correct: "uo" },
  { audio: "猫", pinyin: "māo", meaning: "cat", prompt: "m ___", choices: ["ao", "ou", "an", "ang"], correct: "ao" },
  { audio: "分", pinyin: "fēn", meaning: "minute", prompt: "f ___", choices: ["en", "an", "eng", "in"], correct: "en" },
  { audio: "海", pinyin: "hǎi", meaning: "sea", prompt: "h ___", choices: ["ai", "ei", "ao", "an"], correct: "ai" },
  { audio: "你", pinyin: "nǐ", meaning: "you", prompt: "n ___", choices: ["i", "ie", "u", "e"], correct: "i" },
  { audio: "我", pinyin: "wǒ", meaning: "I / me", prompt: "w ___", choices: ["o", "u", "a", "e"], correct: "o" },
  { audio: "不", pinyin: "bù", meaning: "no / not", prompt: "b ___", choices: ["u", "o", "ou", "uo"], correct: "u" },
  { audio: "家", pinyin: "jiā", meaning: "home", prompt: "j ___", choices: ["ia", "ie", "iao", "iu"], correct: "ia" },
];

function Part5() {
  return (
    <ListenChoiceQuiz
      title="Part 5 — Pick the final"
      subtitle="Listen to the syllable and choose the final (vowel ending) you hear."
      items={ITEMS}
      backTo="/hsk1/lesson1"
      nextTo="/hsk1/lesson1/tones"
      nextLabel="Next: Part 6 tones"
      choicesLabel="What is the final?"
    />
  );
}
