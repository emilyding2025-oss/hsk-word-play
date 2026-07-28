import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson10/reading4")({
  component: Reading4,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 10 · Reading Part 4 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 10 reading Part 4: pick the right word to complete each sentence." },
    ],
  }),
});

const OPTIONS = [
  { key: "F", chinese: "不", pinyin: "bù", english: "not" },
  { key: "G", chinese: "没", pinyin: "méi", english: "not (have)" },
  { key: "H", chinese: "很", pinyin: "hěn", english: "very" },
  { key: "I", chinese: "多", pinyin: "duō", english: "much / how (in age)" },
];

const QUESTIONS = [
  {
    n: 27,
    before: "你爸爸今年(",
    after: ")大了？",
    fullChinese: "你爸爸今年多大了？",
    fullPinyin: "Nǐ bàba jīnnián duō dà le?",
    english: "How old is your dad this year?",
    answer: "I",
  },
  {
    n: 28,
    before: "请坐，这儿的中国菜(",
    after: ")好吃。",
    fullChinese: "请坐，这儿的中国菜很好吃。",
    fullPinyin: "Qǐng zuò, zhèr de Zhōngguó cài hěn hǎochī.",
    english: "Please sit — the Chinese food here is really tasty.",
    answer: "H",
  },
  {
    n: 29,
    before: "他(",
    after: ")是学生，他是老师。",
    fullChinese: "他不是学生，他是老师。",
    fullPinyin: "Tā bú shì xuésheng, tā shì lǎoshī.",
    english: "He is not a student — he is a teacher.",
    answer: "F",
  },
  {
    n: 30,
    before: "我的桌子上(",
    after: ")有电脑。",
    fullChinese: "我的桌子上没有电脑。",
    fullPinyin: "Wǒ de zhuōzi shàng méiyǒu diànnǎo.",
    english: "There isn't a computer on my table.",
    answer: "G",
  },
];

function Reading4() {
  return (
    <FillInQuiz
      routeId="reading4"
      crumb="HSK 1 · Lesson 10 · Reading"
      title="Part 4 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson10"
      backLabel="Lesson 10"
    />
  );
}
