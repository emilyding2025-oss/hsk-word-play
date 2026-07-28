import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk2/lesson2/reading2")({
  component: Reading2,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 2 · Reading Part 2 — Fill in the blank" },
      { name: "description", content: "HSK 2 Lesson 2 reading Part 2: fill in the blank (Q21–25)." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "出去", pinyin: "chūqu",     english: "to go out" },
  { key: "B", chinese: "每",   pinyin: "měi",       english: "every" },
  { key: "C", chinese: "忙",   pinyin: "máng",      english: "busy" },
  { key: "D", chinese: "知道", pinyin: "zhīdào",    english: "to know" },
  { key: "E", chinese: "贵",   pinyin: "guì",       english: "expensive" },
  { key: "F", chinese: "生病", pinyin: "shēng bìng", english: "to get sick" },
];

// Q21–25 answers B C A F D
const QUESTIONS = [
  { n: 21, before: "我们(", after: ")个星期六都工作。",
    fullChinese: "我们每个星期六都工作。",
    fullPinyin: "Wǒmen měi ge xīngqīliù dōu gōngzuò.",
    english: "Every Saturday we all work.", answer: "B" },
  { n: 22, before: "对不起，我很(", after: ")，没时间去看电影。",
    fullChinese: "对不起，我很忙，没时间去看电影。",
    fullPinyin: "Duìbuqǐ, wǒ hěn máng, méi shíjiān qù kàn diànyǐng.",
    english: "Sorry, I'm busy — no time to see a movie.", answer: "C" },
  { n: 23, before: "他不在家，下午四点(", after: ")买东西了。",
    fullChinese: "他不在家，下午四点出去买东西了。",
    fullPinyin: "Tā bú zài jiā, xiàwǔ sì diǎn chūqu mǎi dōngxi le.",
    english: "He's not home — he went out to shop at 4 p.m.", answer: "A" },
  { n: 24, before: "我的小猫不想吃东西，我觉得它(", after: ")了。",
    fullChinese: "我的小猫不想吃东西，我觉得它生病了。",
    fullPinyin: "Wǒ de xiǎo māo bù xiǎng chī dōngxi, wǒ juéde tā shēng bìng le.",
    english: "My kitten doesn't want to eat — I think she's sick.", answer: "F" },
  { n: 25, before: "我也不(", after: ")北京的天气，你问问小李，他是北京人。",
    fullChinese: "我也不知道北京的天气，你问问小李，他是北京人。",
    fullPinyin: "Wǒ yě bù zhīdào Běijīng de tiānqì, nǐ wènwen xiǎo Lǐ, tā shì Běijīng rén.",
    english: "I don't know Beijing's weather either — ask Xiao Li, he's from Beijing.", answer: "D" },
];

function Reading2() {
  return (
    <FillInQuiz
      routeId="reading2"
      crumb="HSK 2 · Lesson 2 · Reading"
      title="Part 2 — Fill in the blank (21–25)"
      intro="Choose the word that best completes each sentence. (Example: 这儿的羊肉很好吃，但是也很( E 贵 )。)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk2/lesson2"
      backLabel="Lesson 2"
      nextTo="/hsk2/lesson2/reading3"
      nextLabel="Reading Part 3"
    />
  );
}
