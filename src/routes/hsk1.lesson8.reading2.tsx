import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson8/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 8 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson8"
      backLabel="Lesson 8"
      nextTo="/hsk1/lesson8/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 8 · Reading Part 2 — Match Q & A" },
      { name: "description", content: "HSK 1 Lesson 8 reading Part 2: match each question with the right reply." },
    ],
  }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "25块。", pinyin: "Èrshíwǔ kuài.", english: "25 kuai." },
  { key: "B", chinese: "这个菜18块。", pinyin: "Zhège cài shíbā kuài.", english: "This dish is 18 kuai." },
  { key: "C", chinese: "我想去商店买个杯子。", pinyin: "Wǒ xiǎng qù shāngdiàn mǎi ge bēizi.", english: "I want to go to the store to buy a cup." },
  { key: "D", chinese: "不去，明天我去朋友家。", pinyin: "Bú qù, míngtiān wǒ qù péngyou jiā.", english: "No, tomorrow I'm going to a friend's house." },
  { key: "E", chinese: "好的，谢谢！", pinyin: "Hǎo de, xièxie!", english: "OK, thanks!" },
];

const QUESTIONS: QAQuestion[] = [
  { n: 18, chinese: "请问，这个杯子多少钱？", pinyin: "Qǐngwèn, zhège bēizi duōshao qián?", english: "Excuse me, how much is this cup?", answer: "C" },
  { n: 19, chinese: "你想喝什么？", pinyin: "Nǐ xiǎng hē shénme?", english: "What do you want to drink?", answer: "A" },
  { n: 20, chinese: "你好，这个菜多少钱？", pinyin: "Nǐ hǎo, zhège cài duōshao qián?", english: "Hello, how much is this dish?", answer: "B" },
  { n: 21, chinese: "下午你想去哪儿？", pinyin: "Xiàwǔ nǐ xiǎng qù nǎr?", english: "Where do you want to go this afternoon?", answer: "D" },
  { n: 22, chinese: "明天你去学校吗？", pinyin: "Míngtiān nǐ qù xuéxiào ma?", english: "Are you going to school tomorrow?", answer: "E" },
];
