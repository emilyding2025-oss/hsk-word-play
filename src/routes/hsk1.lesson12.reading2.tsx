import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson12/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 12 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson12"
      backLabel="Lesson 12"
      nextTo="/hsk1/lesson12/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 12 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 12 reading Part 2: match each question with the right reply." },
    ],
  }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "多喝水，多吃水果。", pinyin: "Duō hē shuǐ, duō chī shuǐguǒ.", english: "Drink more water and eat more fruit." },
  { key: "B", chinese: "好的，谢谢！", pinyin: "Hǎo de, xièxie!", english: "OK, thanks!" },
  { key: "C", chinese: "她很好，谢谢。", pinyin: "Tā hěn hǎo, xièxie.", english: "She's fine, thanks." },
  { key: "D", chinese: "太热了，我一会儿去。", pinyin: "Tài rè le, wǒ yíhuìr qù.", english: "It's too hot; I'll go in a while." },
  { key: "E", chinese: "不冷不热。", pinyin: "Bù lěng bú rè.", english: "Neither cold nor hot." },
];

const QUESTIONS: QAQuestion[] = [
  { n: 21, chinese: "下午会不会下雨？", pinyin: "Xiàwǔ huì bù huì xià yǔ?", english: "Will it rain this afternoon?", answer: "A" },
  { n: 22, chinese: "昨天天气怎么样？", pinyin: "Zuótiān tiānqì zěnmeyàng?", english: "How was yesterday's weather?", answer: "E" },
  { n: 23, chinese: "王小姐身体怎么样？", pinyin: "Wáng xiǎojiě shēntǐ zěnmeyàng?", english: "How is Miss Wang's health?", answer: "C" },
  { n: 24, chinese: "你什么时候去学校？", pinyin: "Nǐ shénme shíhou qù xuéxiào?", english: "When are you going to school?", answer: "D" },
  { n: 25, chinese: "医生说什么？", pinyin: "Yīshēng shuō shénme?", english: "What did the doctor say?", answer: "B" },
];
