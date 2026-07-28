import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson5/reading3")({
  component: Reading3,
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Reading Part 3" }, { name: "description", content: "HSK 1 Lesson 5 reading Part 3: pick the right word to complete each sentence." }] }),
});

const OPTIONS = [
  { key: "A", chinese: "大",     pinyin: "dà",     english: "big / old" },
  { key: "B", chinese: "几",     pinyin: "jǐ",     english: "how many (small)" },
  { key: "C", chinese: "岁",     pinyin: "suì",    english: "years (of age)" },
  { key: "D", chinese: "名字",   pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "口",     pinyin: "kǒu",    english: "(measure word for family members)" },
  { key: "F", chinese: "呢",     pinyin: "ne",     english: "(question particle)" },
  { key: "G", chinese: "了",     pinyin: "le",     english: "(change of state)" },
  { key: "H", chinese: "吗",     pinyin: "ma",     english: "(yes/no particle)" },
  { key: "I", chinese: "哪",     pinyin: "nǎ",     english: "which" },
];

const QUESTIONS = [
  { n: 23, before: "我的中国朋友家有三(", after: ")人。",   fullChinese: "我的中国朋友家有三口人。",   fullPinyin: "Wǒ de Zhōngguó péngyou jiā yǒu sān kǒu rén.", english: "My Chinese friend's family has three people.", answer: "E" },
  { n: 24, before: "你们老师今年多(",     after: ")？",     fullChinese: "你们老师今年多大？",         fullPinyin: "Nǐmen lǎoshī jīnnián duō dà?",             english: "How old is your teacher this year?",           answer: "A" },
  { n: 25, before: "我是美国人，我是学生，我19(", after: ")。", fullChinese: "我是美国人，我是学生，我19岁。", fullPinyin: "Wǒ shì Měiguó rén, wǒ shì xuésheng, wǒ shíjiǔ suì.", english: "I'm American, I'm a student, I'm 19 years old.", answer: "C" },
  { n: 26, before: "你家有(",             after: ")口人？", fullChinese: "你家有几口人？",             fullPinyin: "Nǐ jiā yǒu jǐ kǒu rén?",                   english: "How many people are in your family?",         answer: "B" },
  { n: 27, before: "他是(",               after: ")国人？", fullChinese: "他是哪国人？",               fullPinyin: "Tā shì nǎ guó rén?",                       english: "What nationality is he?",                     answer: "I" },
  { n: 28, before: "我今年29岁。你(",     after: ")？",     fullChinese: "我今年29岁。你呢？",         fullPinyin: "Wǒ jīnnián èrshíjiǔ suì. Nǐ ne?",         english: "I am 29 this year. And you?",                 answer: "F" },
  { n: 29, before: "这是你女儿(",         after: ")？",     fullChinese: "这是你女儿吗？",             fullPinyin: "Zhè shì nǐ nǚ'ér ma?",                     english: "Is this your daughter?",                       answer: "H" },
  { n: 30, before: "他是我的好朋友，他今年30岁(", after: ")。", fullChinese: "他是我的好朋友，他今年30岁了。", fullPinyin: "Tā shì wǒ de hǎo péngyou, tā jīnnián sānshí suì le.", english: "He is my good friend; he just turned 30.",     answer: "G" },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 5 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/pronunciation1"
      nextLabel="Pronunciation Part 1"
    />
  );
}
