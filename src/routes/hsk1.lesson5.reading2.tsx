import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson5/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 5 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Reading Part 2" }, { name: "description", content: "HSK 1 Lesson 5 reading Part 2: match each question with the right reply." }] }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "她今年七岁了。",                           pinyin: "Tā jīnnián qī suì le.",                       english: "She is seven this year." },
  { key: "B", chinese: "不是，他是学生，他今年21岁。",             pinyin: "Bú shì, tā shì xuésheng, tā jīnnián èrshíyī suì.", english: "No, he is a student; he is 21." },
  { key: "C", chinese: "他是中国人。",                             pinyin: "Tā shì Zhōngguó rén.",                        english: "He is Chinese." },
  { key: "D", chinese: "我今年38岁了。",                           pinyin: "Wǒ jīnnián sānshíbā suì le.",                english: "I am 38 this year." },
  { key: "E", chinese: "我家有四口人。",                           pinyin: "Wǒ jiā yǒu sì kǒu rén.",                     english: "My family has four people." },
  { key: "F", chinese: "好的，谢谢！",                             pinyin: "Hǎo de, xièxie!",                             english: "OK, thanks!" },
];

const QUESTIONS: QAQuestion[] = [
  { n: 18, chinese: "你家有几口人？",              pinyin: "Nǐ jiā yǒu jǐ kǒu rén?",             english: "How many people are in your family?", answer: "E" },
  { n: 19, chinese: "李老师的女儿几岁了？",        pinyin: "Lǐ lǎoshī de nǚ'ér jǐ suì le?",       english: "How old is Teacher Li's daughter?",   answer: "A" },
  { n: 20, chinese: "他是老师吗？",                 pinyin: "Tā shì lǎoshī ma?",                   english: "Is he a teacher?",                    answer: "B" },
  { n: 21, chinese: "你今年多大了？",               pinyin: "Nǐ jīnnián duō dà le?",               english: "How old are you this year?",          answer: "D" },
  { n: 22, chinese: "你的汉语老师是哪国人？",       pinyin: "Nǐ de Hànyǔ lǎoshī shì nǎ guó rén?", english: "What nationality is your Chinese teacher?", answer: "C" },
];
