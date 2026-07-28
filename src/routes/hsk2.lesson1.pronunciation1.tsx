import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk2/lesson1/pronunciation1")({
  component: Pron1,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 1 · Pronunciation Part 1 — Pick the word" },
      { name: "description", content: "Listen and choose the word you heard: neutral-tone and similar-sound contrasts." },
    ],
  }),
});

// Q1–8: choose the word heard from two similar options.
const ITEMS: ListenChoiceItem[] = [
  { audio: "时间",   pinyin: "shíjiān",  meaning: "time",           prompt: "?", choices: ["shíjiān", "shíhou"], correct: "shíjiān" },
  { audio: "北京",   pinyin: "Běijīng",  meaning: "Beijing",        prompt: "?", choices: ["Běijīng", "dòngjīng"], correct: "Běijīng" },
  { audio: "萝卜",   pinyin: "luóbo",    meaning: "radish",         prompt: "?", choices: ["luòpò", "luóbo"],   correct: "luóbo" },
  { audio: "故事",   pinyin: "gùshi",    meaning: "story",          prompt: "?", choices: ["lìshǐ", "gùshi"],   correct: "gùshi" },
  { audio: "老虎",   pinyin: "lǎohǔ",    meaning: "tiger",          prompt: "?", choices: ["lǎohǔ", "mǎhu"],    correct: "lǎohǔ" },
  { audio: "学生",   pinyin: "xuésheng", meaning: "student",        prompt: "?", choices: ["rénshēng", "xuésheng"], correct: "xuésheng" },
  { audio: "石头",   pinyin: "shítou",   meaning: "stone",          prompt: "?", choices: ["shítóu", "shítou"], correct: "shítou" },
  { audio: "产地",   pinyin: "chǎndì",   meaning: "place of origin", prompt: "?", choices: ["chǎndì", "chǎnzi"], correct: "chǎndì" },
];

function Pron1() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 2 · Lesson 1 · Pronunciation"
      title="Part 1 — Pick the word"
      subtitle="Listen carefully and choose which word you heard."
      items={ITEMS}
      backTo="/hsk2/lesson1"
      backLabel="Lesson 1"
      nextTo="/hsk2/lesson1/pronunciation2"
      nextLabel="Pronunciation Part 2"
      choicesLabel="Which word did you hear?"
    />
  );
}
