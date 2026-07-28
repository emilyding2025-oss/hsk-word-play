import { createFileRoute } from "@tanstack/react-router";
import { MatchQAQuiz, type QAOption, type QAQuestion } from "@/lib/match-qa-quiz";

export const Route = createFileRoute("/hsk1/lesson6/reading2")({
  component: () => (
    <MatchQAQuiz
      crumb="HSK 1 · Lesson 6 · Reading"
      title="Part 2 — Match Q & A"
      subtitle="Read each question and pick the answer that best replies to it."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/reading3"
      nextLabel="Reading Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Reading Part 2" }, { name: "description", content: "HSK 1 Lesson 6 reading Part 2: match each question with the right reply." }] }),
});

const OPTIONS: QAOption[] = [
  { key: "A", chinese: "对不起，这个汉字我会读，不会写。", pinyin: "Duìbuqǐ, zhège Hànzì wǒ huì dú, bú huì xiě.", english: "Sorry, I can read this character but not write it." },
  { key: "B", chinese: "会，李老师是中国人。",             pinyin: "Huì, Lǐ lǎoshī shì Zhōngguó rén.",           english: "Yes — Teacher Li is Chinese." },
  { key: "C", chinese: "中国菜很好吃。",                   pinyin: "Zhōngguó cài hěn hǎo chī.",                   english: "Chinese food is very tasty." },
  { key: "D", chinese: "我会说汉语，不会写汉字。",         pinyin: "Wǒ huì shuō Hànyǔ, bú huì xiě Hànzì.",       english: "I can speak Chinese but can't write characters." },
  { key: "E", chinese: "她不会做。",                       pinyin: "Tā bú huì zuò.",                              english: "She can't cook." },
  { key: "F", chinese: "好的，谢谢！",                     pinyin: "Hǎo de, xièxie!",                             english: "OK, thanks!" },
];

const QUESTIONS: QAQuestion[] = [
  { n: 18, chinese: "你妈妈会做中国菜吗？", pinyin: "Nǐ māma huì zuò Zhōngguó cài ma?", english: "Can your mom cook Chinese food?", answer: "E" },
  { n: 19, chinese: "这个汉字怎么写？",     pinyin: "Zhège Hànzì zěnme xiě?",           english: "How do you write this character?", answer: "A" },
  { n: 20, chinese: "李老师会说汉语吗？",   pinyin: "Lǐ lǎoshī huì shuō Hànyǔ ma?",     english: "Can Teacher Li speak Chinese?",   answer: "B" },
  { n: 21, chinese: "你会写汉字吗？",       pinyin: "Nǐ huì xiě Hànzì ma?",             english: "Can you write Chinese characters?", answer: "D" },
  { n: 22, chinese: "中国菜好吃吗？",       pinyin: "Zhōngguó cài hǎo chī ma?",         english: "Is Chinese food tasty?",           answer: "C" },
];
