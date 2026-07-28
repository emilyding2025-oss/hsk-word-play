import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson3/pronunciation1")({
  component: Pron1,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 3 · Pronunciation Part 1 — Pick the syllable" },
      { name: "description", content: "Listen and choose the syllable you heard: z/c/s and j/q/x contrasts." },
    ],
  }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "四", pinyin: "sì",    meaning: "four",         prompt: "?", choices: ["sì", "cì"],       correct: "sì" },
  { audio: "酸", pinyin: "suān",  meaning: "sour",         prompt: "?", choices: ["suān", "cuān"],   correct: "suān" },
  { audio: "此", pinyin: "cǐ",    meaning: "this",         prompt: "?", choices: ["zǐ", "cǐ"],       correct: "cǐ" },
  { audio: "算", pinyin: "suàn",  meaning: "to count",     prompt: "?", choices: ["zuàn", "suàn"],   correct: "suàn" },
  { audio: "虾", pinyin: "xiā",   meaning: "shrimp",       prompt: "?", choices: ["jiā", "xiā"],     correct: "xiā" },
  { audio: "新", pinyin: "xīn",   meaning: "new",          prompt: "?", choices: ["xīn", "qīn"],     correct: "xīn" },
  { audio: "香", pinyin: "xiāng", meaning: "fragrant",     prompt: "?", choices: ["jiāng", "xiāng"], correct: "xiāng" },
  { audio: "酒", pinyin: "jiǔ",   meaning: "alcohol/wine", prompt: "?", choices: ["qiú", "jiǔ"],     correct: "jiǔ" },
];

function Pron1() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 1 · Lesson 3 · Pronunciation"
      title="Part 1 — Pick the syllable"
      subtitle="Listen carefully and choose which syllable you heard."
      items={ITEMS}
      backTo="/hsk1/lesson3"
      backLabel="Lesson 3"
      nextTo="/hsk1/lesson3/pronunciation2"
      nextLabel="Pronunciation Part 2"
      choicesLabel="Which syllable did you hear?"
    />
  );
}
