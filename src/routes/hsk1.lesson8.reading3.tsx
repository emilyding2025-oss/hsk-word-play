import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson8/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 8 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 8 reading Part 3: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "吃", pinyin: "chī", english: "to eat" },
  { key: "B", chinese: "喝", pinyin: "hē", english: "to drink" },
  { key: "C", chinese: "买", pinyin: "mǎi", english: "to buy" },
  { key: "D", chinese: "去", pinyin: "qù", english: "to go" },
  { key: "E", chinese: "做", pinyin: "zuò", english: "to do / to make" },
  { key: "F", chinese: "几", pinyin: "jǐ", english: "how many (small number)" },
  { key: "G", chinese: "多少", pinyin: "duōshao", english: "how much / how many" },
];

const QUESTIONS = [
  {
    n: 23,
    before: "我想(",
    after: ")米饭。",
    fullChinese: "我想吃米饭。",
    fullPinyin: "Wǒ xiǎng chī mǐfàn.",
    english: "I want to eat rice.",
    answer: "A",
  },
  {
    n: 24,
    before: "您好，您(",
    after: ")茶吗？",
    fullChinese: "您好，您喝茶吗？",
    fullPinyin: "Nín hǎo, nín hē chá ma?",
    english: "Hello, would you like to drink tea?",
    answer: "B",
  },
  {
    n: 25,
    before: "我妈妈会(",
    after: ")中国菜。",
    fullChinese: "我妈妈会做中国菜。",
    fullPinyin: "Wǒ māma huì zuò Zhōngguó cài.",
    english: "My mom can cook Chinese food.",
    answer: "E",
  },
  {
    n: 26,
    before: "你想去商店(",
    after: ")什么？",
    fullChinese: "你想去商店买什么？",
    fullPinyin: "Nǐ xiǎng qù shāngdiàn mǎi shénme?",
    english: "What do you want to go to the store to buy?",
    answer: "C",
  },
  {
    n: 27,
    before: "你家有(",
    after: ")口人？",
    fullChinese: "你家有几口人？",
    fullPinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
    english: "How many people are in your family?",
    answer: "F",
  },
  {
    n: 28,
    before: "你们学校有(",
    after: ")学生？",
    fullChinese: "你们学校有多少学生？",
    fullPinyin: "Nǐmen xuéxiào yǒu duōshao xuésheng?",
    english: "How many students are there in your school?",
    answer: "G",
  },
  {
    n: 29,
    before: "你好，这个杯子(",
    after: ")钱？",
    fullChinese: "你好，这个杯子多少钱？",
    fullPinyin: "Nǐ hǎo, zhège bēizi duōshao qián?",
    english: "Hello, how much is this cup?",
    answer: "G",
  },
  {
    n: 30,
    before: "A：你有(",
    after: ")个中国朋友？\nB：两个。",
    fullChinese: "A：你有几个中国朋友？ B：两个。",
    fullPinyin: "A: Nǐ yǒu jǐ ge Zhōngguó péngyou? B: Liǎng ge.",
    english: "A: How many Chinese friends do you have? B: Two.",
    answer: "F",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 8 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson8"
      backLabel="Lesson 8"
      nextTo="/hsk1/lesson8/pronunciation1"
      nextLabel="Pronunciation"
    />
  );
}
