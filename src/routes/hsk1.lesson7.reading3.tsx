import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson7/reading3")({
  component: () => (
    <FillInQuiz
      routeId="/hsk1/lesson7/reading3"
      crumb="HSK 1 · Lesson 7 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Read each sentence and choose the word that fits the blank."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson7"
      backLabel="Lesson 7"
      nextTo="/hsk1/lesson7"
      nextLabel="Lesson 7 hub"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 7 · Reading Part 3" }, { name: "description", content: "HSK 1 Lesson 7 reading Part 3: fill in the blanks." }] }),
});

const OPTIONS = [
  { key: "A", chinese: "几",     pinyin: "jǐ",     english: "how many / which" },
  { key: "B", chinese: "月",     pinyin: "yuè",    english: "month" },
  { key: "C", chinese: "号",     pinyin: "hào",    english: "date / day of month" },
  { key: "E", chinese: "星期",   pinyin: "xīngqī", english: "week" },
  { key: "F", chinese: "问",     pinyin: "wèn",    english: "to ask" },
  { key: "G", chinese: "去",     pinyin: "qù",     english: "to go" },
  { key: "H", chinese: "做",     pinyin: "zuò",    english: "to do" },
  { key: "I", chinese: "会",     pinyin: "huì",    english: "can / to be able to" },
];

const QUESTIONS = [
  { n: 23, before: "昨天是",   after: "三。",
    fullChinese: "昨天是星期三。", fullPinyin: "Zuótiān shì xīngqī sān.",
    english: "Yesterday was Wednesday.", answer: "E" },
  { n: 24, before: "明天星期", after: "？",
    fullChinese: "明天星期几？", fullPinyin: "Míngtiān xīngqī jǐ?",
    english: "What day of the week is tomorrow?", answer: "A" },
  { n: 25, before: "今天是9",  after: "31号，星期六。",
    fullChinese: "今天是9月31号，星期六。", fullPinyin: "Jīntiān shì jiǔ yuè sānshíyī hào, xīngqī liù.",
    english: "Today is September 31st, Saturday.", answer: "B" },
  { n: 26, before: "你10月几", after: "去中国？",
    fullChinese: "你10月几号去中国？", fullPinyin: "Nǐ shí yuè jǐ hào qù Zhōngguó?",
    english: "What day in October are you going to China?", answer: "C" },
  { n: 27, before: "明天我",   after: "一个中国朋友家吃饭。",
    fullChinese: "明天我去一个中国朋友家吃饭。", fullPinyin: "Míngtiān wǒ qù yí ge Zhōngguó péngyou jiā chī fàn.",
    english: "Tomorrow I'm going to a Chinese friend's home for a meal.", answer: "G" },
  { n: 28, before: "明天星期六，你", after: "什么？",
    fullChinese: "明天星期六，你做什么？", fullPinyin: "Míngtiān xīngqī liù, nǐ zuò shénme?",
    english: "Tomorrow is Saturday, what are you doing?", answer: "H" },
  { n: 29, before: "我", after: "说汉语，不会写汉字。",
    fullChinese: "我会说汉语，不会写汉字。", fullPinyin: "Wǒ huì shuō Hànyǔ, bú huì xiě Hànzì.",
    english: "I can speak Chinese, but I can't write Chinese characters. (both blanks are 会)", answer: "I" },
  { n: 30, before: "请",   after: "，这个汉字怎么读？",
    fullChinese: "请问，这个汉字怎么读？", fullPinyin: "Qǐng wèn, zhège Hànzì zěnme dú?",
    english: "Excuse me, how is this character pronounced?", answer: "F" },
];
