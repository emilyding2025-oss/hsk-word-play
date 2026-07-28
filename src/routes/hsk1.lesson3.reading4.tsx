import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson3/reading4")({
  component: Reading4,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 3 · Reading Part 3b — Fill in the blank (27–30)" },
      { name: "description", content: "HSK 1 Lesson 3 reading Part 3b: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "F", chinese: "老师",   pinyin: "lǎoshī",    english: "teacher" },
  { key: "G", chinese: "学生",   pinyin: "xuésheng",  english: "student" },
  { key: "H", chinese: "中国",   pinyin: "Zhōngguó",  english: "China / Chinese" },
  { key: "I", chinese: "美国",   pinyin: "Měiguó",    english: "America / American" },
];

const QUESTIONS = [
  { n: 27, before: "大卫不是老师，他是(", after: ")。",
    fullChinese: "大卫不是老师，他是学生。",
    fullPinyin: "Dàwèi bú shì lǎoshī, tā shì xuésheng.",
    english: "David isn't a teacher — he's a student.", answer: "G" },
  { n: 28, before: "(", after: ")，谢谢您！",
    fullChinese: "老师，谢谢您！",
    fullPinyin: "Lǎoshī, xièxie nín!",
    english: "Teacher, thank you!", answer: "F" },
  { n: 29, before: "我不是中国人，我是(", after: ")人。",
    fullChinese: "我不是中国人，我是美国人。",
    fullPinyin: "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.",
    english: "I'm not Chinese — I'm American.", answer: "I" },
  { n: 30, before: "你们好，你们是(", after: ")学生吗？",
    fullChinese: "你们好，你们是中国学生吗？",
    fullPinyin: "Nǐmen hǎo, nǐmen shì Zhōngguó xuésheng ma?",
    english: "Hello, are you (all) Chinese students?", answer: "H" },
];

function Reading4() {
  return (
    <FillInQuiz
      routeId="reading4"
      crumb="HSK 1 · Lesson 3 · Reading"
      title="Part 3b — Fill in the blank (27–30)"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson3"
      backLabel="Lesson 3"
      nextTo="/hsk1/lesson3/pronunciation1"
      nextLabel="Pronunciation Part 1"
    />
  );
}
