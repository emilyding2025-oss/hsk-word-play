import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson4/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 4 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Reading Part 2" }, { name: "description", content: "HSK 1 Lesson 4 reading Part 2: match each question with the right reply." }] }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "是，他是我的美国朋友。",       pinyin: "Shì, tā shì wǒ de Měiguó péngyou.",       english: "Yes, he is my American friend." },
  { key: "B", chinese: "她是李月，她是我的中国朋友。", pinyin: "Tā shì Lǐ Yuè, tā shì wǒ de Zhōngguó péngyou.", english: "She is Li Yue; she is my Chinese friend." },
  { key: "C", chinese: "他是我同学，他叫大卫。",       pinyin: "Tā shì wǒ tóngxué, tā jiào Dàwèi.",       english: "He is my classmate; his name is David." },
  { key: "D", chinese: "不是，她是我的汉语老师。",     pinyin: "Bú shì, tā shì wǒ de Hànyǔ lǎoshī.",     english: "No, she is my Chinese teacher." },
  { key: "E", chinese: "我是美国人。",                 pinyin: "Wǒ shì Měiguó rén.",                     english: "I am American." },
  { key: "F", chinese: "好的，谢谢！",                 pinyin: "Hǎo de, xièxie!",                         english: "OK, thanks!" },
];

const QUESTIONS: QAQuestion[] = [
  { n: 18, chinese: "你是哪国人？",         pinyin: "Nǐ shì nǎ guó rén?",             english: "What nationality are you?",   answer: "E" },
  { n: 19, chinese: "他是谁？",             pinyin: "Tā shì shéi?",                   english: "Who is he?",                  answer: "C" },
  { n: 20, chinese: "她是你同学吗？",       pinyin: "Tā shì nǐ tóngxué ma?",          english: "Is she your classmate?",      answer: "D" },
  { n: 21, chinese: "谁是李月？",           pinyin: "Shéi shì Lǐ Yuè?",               english: "Who is Li Yue?",              answer: "B" },
  { n: 22, chinese: "他是你的朋友吗？",     pinyin: "Tā shì nǐ de péngyou ma?",       english: "Is he your friend?",          answer: "A" },
];
