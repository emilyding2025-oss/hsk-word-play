import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson13/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 13 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson13"
      backLabel="Lesson 13"
      nextTo="/hsk1/lesson13/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 13 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 13 reading Part 2: match each question with the right reply." },
    ],
  }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "我在学做中国菜。", pinyin: "Wǒ zài xué zuò Zhōngguó cài.", english: "I'm learning to cook Chinese food." },
  { key: "B", chinese: "88302755。", pinyin: "bā-bā-sān-líng-èr-qī-wǔ-wǔ.", english: "88302755." },
  { key: "C", chinese: "很喜欢。", pinyin: "Hěn xǐhuan.", english: "I like it very much." },
  { key: "D", chinese: "他在睡觉呢。", pinyin: "Tā zài shuì jiào ne.", english: "He's sleeping." },
  { key: "E", chinese: "天气不好。", pinyin: "Tiānqì bù hǎo.", english: "The weather is bad." },
];

const QUESTIONS: QAQuestion[] = [
  { n: 21, chinese: "他在做什么呢？", pinyin: "Tā zài zuò shénme ne?", english: "What is he doing?", answer: "D" },
  { n: 22, chinese: "张老师的电话是多少？", pinyin: "Zhāng lǎoshī de diànhuà shì duōshao?", english: "What is Teacher Zhang's phone number?", answer: "B" },
  { n: 23, chinese: "昨天天气怎么样？", pinyin: "Zuótiān tiānqì zěnmeyàng?", english: "How was the weather yesterday?", answer: "E" },
  { n: 24, chinese: "你在做什么呢？", pinyin: "Nǐ zài zuò shénme ne?", english: "What are you doing?", answer: "A" },
  { n: 25, chinese: "你喜欢做饭吗？", pinyin: "Nǐ xǐhuan zuò fàn ma?", english: "Do you like cooking?", answer: "C" },
];
