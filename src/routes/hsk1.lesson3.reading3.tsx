import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson3/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 3 · Reading Part 3 — Fill in the blank (23–26)" },
      { name: "description", content: "HSK 1 Lesson 3 reading Part 3: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "什么", pinyin: "shénme", english: "what" },
  { key: "B", chinese: "是",   pinyin: "shì",    english: "to be" },
  { key: "C", chinese: "不",   pinyin: "bù",     english: "not" },
  { key: "D", chinese: "名字", pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "吗",   pinyin: "ma",     english: "(question particle)" },
];

const QUESTIONS = [
  { n: 23, before: "我(", after: ")是中国人，我是美国人。",
    fullChinese: "我不是中国人，我是美国人。",
    fullPinyin: "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.",
    english: "I'm not Chinese, I'm American.", answer: "C" },
  { n: 24, before: "您是老师(", after: ")？",
    fullChinese: "您是老师吗？",
    fullPinyin: "Nín shì lǎoshī ma?",
    english: "Are you a teacher?", answer: "E" },
  { n: 25, before: "他叫(", after: ")？",
    fullChinese: "他叫什么？",
    fullPinyin: "Tā jiào shénme?",
    english: "What is his name?", answer: "A" },
  { n: 26, before: "李月(", after: ")中国人，她是老师。",
    fullChinese: "李月是中国人，她是老师。",
    fullPinyin: "Lǐ Yuè shì Zhōngguó rén, tā shì lǎoshī.",
    english: "Li Yue is Chinese — she's a teacher.", answer: "B" },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 3 · Reading"
      title="Part 3 — Fill in the blank (23–26)"
      intro="Choose the word that best completes each sentence. (Example: 你叫什么(名字)? → D)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson3"
      backLabel="Lesson 3"
      nextTo="/hsk1/lesson3/reading4"
      nextLabel="Reading Part 3b (27–30)"
    />
  );
}
