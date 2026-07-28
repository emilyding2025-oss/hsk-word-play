import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson4/reading3")({
  component: Reading3,
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Reading Part 3" }, { name: "description", content: "HSK 1 Lesson 4 reading Part 3: pick the right word to complete each sentence." }] }),
});

const OPTIONS = [
  { key: "A", chinese: "哪",     pinyin: "nǎ",     english: "which" },
  { key: "B", chinese: "叫",     pinyin: "jiào",   english: "to be called" },
  { key: "C", chinese: "的",     pinyin: "de",     english: "(possessive)" },
  { key: "D", chinese: "名字",   pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "呢",     pinyin: "ne",     english: "(question particle)" },
  { key: "F", chinese: "是",     pinyin: "shì",    english: "to be" },
  { key: "G", chinese: "不",     pinyin: "bù",     english: "not" },
  { key: "H", chinese: "吗",     pinyin: "ma",     english: "(yes/no particle)" },
  { key: "I", chinese: "谁",     pinyin: "shéi",   english: "who" },
];

const QUESTIONS = [
  { n: 23, before: "你妈妈(", after: ")什么？", fullChinese: "你妈妈叫什么？", fullPinyin: "Nǐ māma jiào shénme?", english: "What is your mom's name?", answer: "B" },
  { n: 24, before: "您是(",   after: ")国人？", fullChinese: "您是哪国人？",   fullPinyin: "Nín shì nǎ guó rén?",   english: "What is your nationality?", answer: "A" },
  { n: 25, before: "他不是我同学，他是我(", after: ")中国朋友。", fullChinese: "他不是我同学，他是我的中国朋友。", fullPinyin: "Tā bú shì wǒ tóngxué, tā shì wǒ de Zhōngguó péngyou.", english: "He is not my classmate; he is my Chinese friend.", answer: "C" },
  { n: 26, before: "我是美国人。你(", after: ")？", fullChinese: "我是美国人。你呢？", fullPinyin: "Wǒ shì Měiguó rén. Nǐ ne?", english: "I am American. And you?", answer: "E" },
  { n: 27, before: "他是(",   after: ")？",   fullChinese: "他是谁？",       fullPinyin: "Tā shì shéi?",         english: "Who is he?",         answer: "I" },
  { n: 28, before: "我(",     after: ")是中国人，我是美国人。", fullChinese: "我不是中国人，我是美国人。", fullPinyin: "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.", english: "I am not Chinese; I am American.", answer: "G" },
  { n: 29, before: "他是你的汉语老师(", after: ")？", fullChinese: "他是你的汉语老师吗？", fullPinyin: "Tā shì nǐ de Hànyǔ lǎoshī ma?", english: "Is he your Chinese teacher?", answer: "H" },
  { n: 30, before: "他不是我同学，他(", after: ")我的好朋友。", fullChinese: "他不是我同学，他是我的好朋友。", fullPinyin: "Tā bú shì wǒ tóngxué, tā shì wǒ de hǎo péngyou.", english: "He is not my classmate; he is my good friend.", answer: "F" },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 4 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence. (Example: 你叫什么(名字)? → D)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/pronunciation1"
      nextLabel="Pronunciation Part 1"
    />
  );
}
