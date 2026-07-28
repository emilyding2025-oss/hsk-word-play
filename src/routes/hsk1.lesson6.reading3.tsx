import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson6/reading3")({
  component: Reading3,
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Reading Part 3" }, { name: "description", content: "HSK 1 Lesson 6 reading Part 3: pick the right word to complete each sentence." }] }),
});

const OPTIONS = [
  { key: "A", chinese: "很",     pinyin: "hěn",    english: "very" },
  { key: "B", chinese: "会",     pinyin: "huì",    english: "can / know how to" },
  { key: "C", chinese: "怎么",   pinyin: "zěnme",  english: "how" },
  { key: "D", chinese: "名字",   pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "不",     pinyin: "bù",     english: "not" },
  { key: "F", chinese: "吗",     pinyin: "ma",     english: "(yes/no particle)" },
  { key: "G", chinese: "呢",     pinyin: "ne",     english: "(question particle)" },
  { key: "H", chinese: "哪",     pinyin: "nǎ",     english: "which" },
  { key: "I", chinese: "的",     pinyin: "de",     english: "(possessive)" },
];

const QUESTIONS = [
  { n: 23, before: "我(",       after: ")会写我的汉语名字。", fullChinese: "我不会写我的汉语名字。",         fullPinyin: "Wǒ bú huì xiě wǒ de Hànyǔ míngzi.",             english: "I cannot write my Chinese name.",            answer: "E" },
  { n: 24, before: "你(",       after: ")做中国菜吗？",       fullChinese: "你会做中国菜吗？",               fullPinyin: "Nǐ huì zuò Zhōngguó cài ma?",                    english: "Can you cook Chinese food?",                 answer: "B" },
  { n: 25, before: "我朋友会说汉语，他的汉语(", after: ")好。", fullChinese: "我朋友会说汉语，他的汉语很好。", fullPinyin: "Wǒ péngyou huì shuō Hànyǔ, tā de Hànyǔ hěn hǎo.", english: "My friend can speak Chinese, and his Chinese is very good.", answer: "A" },
  { n: 26, before: "老师，这个汉字(", after: ")读？",           fullChinese: "老师，这个汉字怎么读？",         fullPinyin: "Lǎoshī, zhège Hànzì zěnme dú?",                  english: "Teacher, how do you read this character?",   answer: "C" },
  { n: 27, before: "你的中国朋友会做中国菜(", after: ")？",     fullChinese: "你的中国朋友会做中国菜吗？",     fullPinyin: "Nǐ de Zhōngguó péngyou huì zuò Zhōngguó cài ma?", english: "Can your Chinese friend cook Chinese food?", answer: "F" },
  { n: 28, before: "我会说汉语。你(", after: ")？",             fullChinese: "我会说汉语。你呢？",             fullPinyin: "Wǒ huì shuō Hànyǔ. Nǐ ne?",                      english: "I can speak Chinese. What about you?",       answer: "G" },
  { n: 29, before: "我妈妈(",   after: ")朋友会说汉语。",     fullChinese: "我妈妈的朋友会说汉语。",         fullPinyin: "Wǒ māma de péngyou huì shuō Hànyǔ.",             english: "My mom's friend can speak Chinese.",         answer: "I" },
  { n: 30, before: "你同学是(", after: ")国人？",             fullChinese: "你同学是哪国人？",               fullPinyin: "Nǐ tóngxué shì nǎ guó rén?",                     english: "What nationality is your classmate?",        answer: "H" },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 6 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/pronunciation1"
      nextLabel="Pronunciation Part 1"
    />
  );
}
