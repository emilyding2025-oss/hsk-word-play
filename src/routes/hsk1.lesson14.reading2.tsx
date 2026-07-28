import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson14/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 14 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson14"
      backLabel="Lesson 14"
      nextTo="/hsk1/lesson14/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 14 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 14 reading Part 2: match each question with the right reply." },
    ],
  }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "她买了一件红衣服。", pinyin: "Tā mǎi le yí jiàn hóng yīfu.", english: "She bought a red shirt." },
  { key: "B", chinese: "一共五十块。", pinyin: "Yígòng wǔshí kuài.", english: "Fifty yuan in total." },
  { key: "C", chinese: "不贵，很便宜。", pinyin: "Bú guì, hěn piányi.", english: "Not expensive — very cheap." },
  { key: "D", chinese: "在前面的商店。", pinyin: "Zài qiánmiàn de shāngdiàn.", english: "At the shop in front." },
  { key: "E", chinese: "我去买苹果了。", pinyin: "Wǒ qù mǎi píngguǒ le.", english: "I went to buy apples." },
];

const QUESTIONS: QAQuestion[] = [
  { n: 21, chinese: "她买了什么？", pinyin: "Tā mǎi le shénme?", english: "What did she buy?", answer: "A" },
  { n: 22, chinese: "这些衣服多少钱？", pinyin: "Zhèxiē yīfu duōshao qián?", english: "How much are these clothes?", answer: "B" },
  { n: 23, chinese: "你去哪儿了？", pinyin: "Nǐ qù nǎr le?", english: "Where did you go?", answer: "E" },
  { n: 24, chinese: "商店在哪儿？", pinyin: "Shāngdiàn zài nǎr?", english: "Where is the shop?", answer: "D" },
  { n: 25, chinese: "衣服贵吗？", pinyin: "Yīfu guì ma?", english: "Are the clothes expensive?", answer: "C" },
];
