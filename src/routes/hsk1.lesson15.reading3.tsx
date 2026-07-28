import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson15/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 15 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 15 reading Part 3: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "坐", pinyin: "zuò", english: "to sit / take (transport)" },
  { key: "B", chinese: "来", pinyin: "lái", english: "to come" },
  { key: "C", chinese: "认识", pinyin: "rènshi", english: "to know / meet" },
  { key: "D", chinese: "去", pinyin: "qù", english: "to go" },
  { key: "E", chinese: "飞机", pinyin: "fēijī", english: "airplane" },
  { key: "F", chinese: "出租车", pinyin: "chūzūchē", english: "taxi" },
];

const QUESTIONS = [
  {
    n: 26,
    before: "我们坐(",
    after: ")去吧。",
    fullChinese: "我们坐出租车去吧。",
    fullPinyin: "Wǒmen zuò chūzūchē qù ba.",
    english: "Let's go by taxi.",
    answer: "F",
  },
  {
    n: 27,
    before: "他是(",
    after: ")飞机来的。",
    fullChinese: "他是坐飞机来的。",
    fullPinyin: "Tā shì zuò fēijī lái de.",
    english: "He came by plane.",
    answer: "A",
  },
  {
    n: 28,
    before: "你是什么时候(",
    after: ")中国的？",
    fullChinese: "你是什么时候来中国的？",
    fullPinyin: "Nǐ shì shénme shíhou lái Zhōngguó de?",
    english: "When did you come to China?",
    answer: "B",
  },
  {
    n: 29,
    before: "我们是去年(",
    after: ")的。",
    fullChinese: "我们是去年认识的。",
    fullPinyin: "Wǒmen shì qùnián rènshi de.",
    english: "We met last year.",
    answer: "C",
  },
  {
    n: 30,
    before: "张先生是坐(",
    after: ")来的。",
    fullChinese: "张先生是坐飞机来的。",
    fullPinyin: "Zhāng xiānshēng shì zuò fēijī lái de.",
    english: "Mr. Zhang came by plane.",
    answer: "E",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 15 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson15"
      backLabel="Lesson 15"
      nextTo="/hsk1/lesson15/pronunciation1"
      nextLabel="Pronunciation"
    />
  );
}
