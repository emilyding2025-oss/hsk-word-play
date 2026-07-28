import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson14/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 14 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 14 reading Part 3: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "买", pinyin: "mǎi", english: "to buy" },
  { key: "B", chinese: "件", pinyin: "jiàn", english: "measure word (for clothes)" },
  { key: "C", chinese: "贵", pinyin: "guì", english: "expensive" },
  { key: "D", chinese: "看", pinyin: "kàn", english: "to look / watch" },
  { key: "E", chinese: "衣服", pinyin: "yīfu", english: "clothes" },
  { key: "F", chinese: "颜色", pinyin: "yánsè", english: "color" },
];

const QUESTIONS = [
  {
    n: 26,
    before: "这(",
    after: ")衣服很好看。",
    fullChinese: "这件衣服很好看。",
    fullPinyin: "Zhè jiàn yīfu hěn hǎokàn.",
    english: "This piece of clothing looks very nice.",
    answer: "B",
  },
  {
    n: 27,
    before: "她买了不少(",
    after: ")。",
    fullChinese: "她买了不少衣服。",
    fullPinyin: "Tā mǎi le bù shǎo yīfu.",
    english: "She bought a lot of clothes.",
    answer: "E",
  },
  {
    n: 28,
    before: "你喜欢什么(",
    after: ")的？",
    fullChinese: "你喜欢什么颜色的？",
    fullPinyin: "Nǐ xǐhuan shénme yánsè de?",
    english: "What color do you like?",
    answer: "F",
  },
  {
    n: 29,
    before: "这件衣服太(",
    after: ")了。",
    fullChinese: "这件衣服太贵了。",
    fullPinyin: "Zhè jiàn yīfu tài guì le.",
    english: "This piece of clothing is too expensive.",
    answer: "C",
  },
  {
    n: 30,
    before: "我想去(",
    after: ")苹果。",
    fullChinese: "我想去买苹果。",
    fullPinyin: "Wǒ xiǎng qù mǎi píngguǒ.",
    english: "I want to go buy apples.",
    answer: "A",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 14 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson14"
      backLabel="Lesson 14"
      nextTo="/hsk1/lesson14/pronunciation1"
      nextLabel="Pronunciation"
    />
  );
}
