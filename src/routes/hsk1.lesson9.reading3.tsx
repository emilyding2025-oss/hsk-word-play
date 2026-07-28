import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson9/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 9 · Reading Part 3 — Fill in the blank (words)" },
      { name: "description", content: "HSK 1 Lesson 9 reading Part 3: pick the right word to complete each sentence." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "在", pinyin: "zài", english: "at / in" },
  { key: "B", chinese: "哪儿", pinyin: "nǎr", english: "where" },
  { key: "C", chinese: "呢", pinyin: "ne", english: "(question particle)" },
  { key: "D", chinese: "名字", pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "什么", pinyin: "shénme", english: "what" },
];

const QUESTIONS = [
  {
    n: 23,
    before: "你爸爸做",
    after: "工作？",
    fullChinese: "你爸爸做什么工作？",
    fullPinyin: "Nǐ bàba zuò shénme gōngzuò?",
    english: "What does your dad do for work?",
    answer: "E",
  },
  {
    n: 24,
    before: "你好，请问王老师在",
    after: "？",
    fullChinese: "你好，请问王老师在哪儿？",
    fullPinyin: "Nǐ hǎo, qǐngwèn Wáng lǎoshī zài nǎr?",
    english: "Hello, excuse me — where is Teacher Wang?",
    answer: "B",
  },
  {
    n: 25,
    before: "我儿子是医生，",
    after: "医院工作。",
    fullChinese: "我儿子是医生，在医院工作。",
    fullPinyin: "Wǒ érzi shì yīshēng, zài yīyuàn gōngzuò.",
    english: "My son is a doctor — he works at a hospital.",
    answer: "A",
  },
  {
    n: 26,
    before: "你的猫",
    after: "？",
    fullChinese: "你的猫呢？",
    fullPinyin: "Nǐ de māo ne?",
    english: "And your cat?",
    answer: "C",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 9 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence. (Example: 你叫什么(名字)? → D)"
      options={OPTIONS}
      questions={QUESTIONS}
      nextTo="/hsk1/lesson9/reading4"
      nextLabel="Reading Part 4"
    />
  );
}
