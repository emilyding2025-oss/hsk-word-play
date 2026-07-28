import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson12/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 12 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 12 reading Part 3: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "太", pinyin: "tài", english: "too" },
  { key: "B", chinese: "多", pinyin: "duō", english: "more" },
  { key: "C", chinese: "想", pinyin: "xiǎng", english: "to want" },
  { key: "D", chinese: "很", pinyin: "hěn", english: "very" },
  { key: "E", chinese: "点", pinyin: "diǎn", english: "a little" },
  { key: "F", chinese: "怎么样", pinyin: "zěnmeyàng", english: "how" },
];

const QUESTIONS = [
  {
    n: 26,
    before: "北京的天气(",
    after: ")？",
    fullChinese: "北京的天气怎么样？",
    fullPinyin: "Běijīng de tiānqì zěnmeyàng?",
    english: "How is the weather in Beijing?",
    answer: "F",
  },
  {
    n: 27,
    before: "你(",
    after: ")喝水，天气太热了。",
    fullChinese: "你多喝水，天气太热了。",
    fullPinyin: "Nǐ duō hē shuǐ, tiānqì tài rè le.",
    english: "Drink more water — it's too hot.",
    answer: "B",
  },
  {
    n: 28,
    before: "他们不想住这儿，这儿(",
    after: ")冷。",
    fullChinese: "他们不想住这儿，这儿太冷。",
    fullPinyin: "Tāmen bù xiǎng zhù zhèr, zhèr tài lěng.",
    english: "They don't want to live here; it's too cold.",
    answer: "A",
  },
  {
    n: 29,
    before: "这个星期我身体不太好，不(",
    after: ")吃饭。",
    fullChinese: "这个星期我身体不太好，不想吃饭。",
    fullPinyin: "Zhège xīngqī wǒ shēntǐ bú tài hǎo, bù xiǎng chī fàn.",
    english: "My health hasn't been good this week; I don't feel like eating.",
    answer: "C",
  },
  {
    n: 30,
    before: "天气很热，你多吃(",
    after: ")水果。",
    fullChinese: "天气很热，你多吃点水果。",
    fullPinyin: "Tiānqì hěn rè, nǐ duō chī diǎn shuǐguǒ.",
    english: "It's very hot — eat a little more fruit.",
    answer: "E",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 12 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson12"
      backLabel="Lesson 12"
      nextTo="/hsk1/lesson12/pronunciation1"
      nextLabel="Pronunciation"
    />
  );
}
