import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson15/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 15 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson15"
      backLabel="Lesson 15"
      nextTo="/hsk1/lesson15/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 15 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 15 reading Part 2: match each question with the right reply." },
    ],
  }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "我是坐飞机来的。", pinyin: "Wǒ shì zuò fēijī lái de.", english: "I came by plane." },
  { key: "B", chinese: "去年在北京认识的。", pinyin: "Qùnián zài Běijīng rènshi de.", english: "We met in Beijing last year." },
  { key: "C", chinese: "他是2011年来中国的。", pinyin: "Tā shì èr-líng-yī-yī nián lái Zhōngguó de.", english: "He came to China in 2011." },
  { key: "D", chinese: "在前面的饭店。", pinyin: "Zài qiánmiàn de fàndiàn.", english: "At the hotel in front." },
  { key: "E", chinese: "我开车去的。", pinyin: "Wǒ kāi chē qù de.", english: "I went by car." },
];

const QUESTIONS: QAQuestion[] = [
  { n: 21, chinese: "你是怎么来中国的？", pinyin: "Nǐ shì zěnme lái Zhōngguó de?", english: "How did you come to China?", answer: "A" },
  { n: 22, chinese: "他是什么时候来中国的？", pinyin: "Tā shì shénme shíhou lái Zhōngguó de?", english: "When did he come to China?", answer: "C" },
  { n: 23, chinese: "你怎么去商店的？", pinyin: "Nǐ zěnme qù shāngdiàn de?", english: "How did you go to the shop?", answer: "E" },
  { n: 24, chinese: "你们是什么时候认识的？", pinyin: "Nǐmen shì shénme shíhou rènshi de?", english: "When did you meet?", answer: "B" },
  { n: 25, chinese: "饭店在哪儿？", pinyin: "Fàndiàn zài nǎr?", english: "Where is the hotel?", answer: "D" },
];
