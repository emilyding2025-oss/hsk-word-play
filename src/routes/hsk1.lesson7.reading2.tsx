import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson7/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 7 · Reading"
      title="Part 2 — Match question to answer"
      subtitle="Read each question and pick the reply that fits."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson7"
      backLabel="Lesson 7"
      nextTo="/hsk1/lesson7/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 7 · Reading Part 2" }, { name: "description", content: "HSK 1 Lesson 7 reading Part 2: match questions with the correct replies." }] }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "她29岁。",             pinyin: "Tā èrshíjiǔ suì.",             english: "She is 29 years old." },
  { key: "B", chinese: "今天星期日。",         pinyin: "Jīntiān xīngqīrì.",            english: "Today is Sunday." },
  { key: "C", chinese: "我去同学家看书。",     pinyin: "Wǒ qù tóngxué jiā kàn shū.",   english: "I'm going to a classmate's home to read." },
  { key: "D", chinese: "我不会，我爸爸会。",   pinyin: "Wǒ bú huì, wǒ bàba huì.",      english: "I can't, but my dad can." },
  { key: "E", chinese: "今天是10月5号。",      pinyin: "Jīntiān shì shí yuè wǔ hào.",  english: "Today is October 5th." },
];

const QUESTIONS: QAQuestion[] = [
  { n: 18, chinese: "今天星期几？",           pinyin: "Jīntiān xīngqī jǐ?",            english: "What day of the week is today?", answer: "B" },
  { n: 19, chinese: "今天是几月几号？",       pinyin: "Jīntiān shì jǐ yuè jǐ hào?",    english: "What's today's date?",            answer: "E" },
  { n: 20, chinese: "你的汉语老师多大了？",   pinyin: "Nǐ de Hànyǔ lǎoshī duō dà le?", english: "How old is your Chinese teacher?",answer: "A" },
  { n: 21, chinese: "明天你做什么？",         pinyin: "Míngtiān nǐ zuò shénme?",       english: "What are you doing tomorrow?",    answer: "C" },
  { n: 22, chinese: "你会说汉语吗？",         pinyin: "Nǐ huì shuō Hànyǔ ma?",         english: "Can you speak Chinese?",          answer: "D" },
];
