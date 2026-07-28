import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson10/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 10 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 10 reading Part 3: pick the right word to complete each sentence." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "有", pinyin: "yǒu", english: "to have / there is" },
  { key: "B", chinese: "在", pinyin: "zài", english: "at / to be at" },
  { key: "C", chinese: "请", pinyin: "qǐng", english: "please" },
  { key: "D", chinese: "名字", pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "能", pinyin: "néng", english: "can / to be able to" },
];

const QUESTIONS = [
  {
    n: 23,
    before: "我(",
    after: ")看看你的汉语书吗？",
    fullChinese: "我能看看你的汉语书吗？",
    fullPinyin: "Wǒ néng kànkan nǐ de Hànyǔ shū ma?",
    english: "Can I take a look at your Chinese book?",
    answer: "E",
  },
  {
    n: 24,
    before: "我爸爸今天不(",
    after: ")家。",
    fullChinese: "我爸爸今天不在家。",
    fullPinyin: "Wǒ bàba jīntiān bú zài jiā.",
    english: "My dad is not at home today.",
    answer: "B",
  },
  {
    n: 25,
    before: "您好，(",
    after: ")喝茶。",
    fullChinese: "您好，请喝茶。",
    fullPinyin: "Nín hǎo, qǐng hē chá.",
    english: "Hello — please have some tea.",
    answer: "C",
  },
  {
    n: 26,
    before: "学校里(",
    after: ")一个商店。",
    fullChinese: "学校里有一个商店。",
    fullPinyin: "Xuéxiào li yǒu yí ge shāngdiàn.",
    english: "There's a store inside the school.",
    answer: "A",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 10 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence. (Example: 你叫什么(名字)? → D)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson10"
      backLabel="Lesson 10"
      nextTo="/hsk1/lesson10/reading4"
      nextLabel="Reading Part 4"
    />
  );
}
