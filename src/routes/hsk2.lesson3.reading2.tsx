import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk2/lesson3/reading2")({
  component: Reading2,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 3 · Reading Part 2 — Fill in the blank" },
      { name: "description", content: "HSK 2 Lesson 3 reading Part 2: fill in the blank (Q21–25)." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "送",   pinyin: "sòng",     english: "to deliver / to send" },
  { key: "B", chinese: "真",   pinyin: "zhēn",     english: "really / truly" },
  { key: "C", chinese: "一下", pinyin: "yíxià",    english: "a bit / for a moment" },
  { key: "D", chinese: "旁边", pinyin: "pángbiān", english: "beside / next to" },
  { key: "E", chinese: "贵",   pinyin: "guì",      english: "expensive" },
  { key: "F", chinese: "千",   pinyin: "qiān",     english: "thousand" },
];

// Q21–25 answers B C A F D
const QUESTIONS = [
  { n: 21, before: "今天的天气(", after: ")好，我们出去玩儿玩儿吧。",
    fullChinese: "今天的天气真好，我们出去玩儿玩儿吧。",
    fullPinyin: "Jīntiān de tiānqì zhēn hǎo, wǒmen chūqu wánr wánr ba.",
    english: "The weather is really nice today — let's go out and have some fun.", answer: "B" },
  { n: 22, before: "我也不知道吃什么，我想(", after: ")。",
    fullChinese: "我也不知道吃什么，我想一下。",
    fullPinyin: "Wǒ yě bù zhīdào chī shénme, wǒ xiǎng yíxià.",
    english: "I don't know what to eat either — let me think for a moment.", answer: "C" },
  { n: 23, before: "我丈夫在医院呢，我要去给他(", after: ")饭。",
    fullChinese: "我丈夫在医院呢，我要去给他送饭。",
    fullPinyin: "Wǒ zhàngfu zài yīyuàn ne, wǒ yào qù gěi tā sòng fàn.",
    english: "My husband is in the hospital — I'm going to bring him food.", answer: "A" },
  { n: 24, before: "这块手表一(", after: ")多块钱，我有八百块，你有多少钱？",
    fullChinese: "这块手表一千多块钱，我有八百块，你有多少钱？",
    fullPinyin: "Zhè kuài shǒubiǎo yìqiān duō kuài qián, wǒ yǒu bā bǎi kuài, nǐ yǒu duōshao qián?",
    english: "This watch costs over a thousand — I have 800, how much do you have?", answer: "F" },
  { n: 25, before: "妈妈在做饭呢，爸爸在桌子(", after: ")看报纸呢。",
    fullChinese: "妈妈在做饭呢，爸爸在桌子旁边看报纸呢。",
    fullPinyin: "Māma zài zuò fàn ne, bàba zài zhuōzi pángbiān kàn bàozhǐ ne.",
    english: "Mom is cooking, and dad is reading the newspaper next to the table.", answer: "D" },
];

function Reading2() {
  return (
    <FillInQuiz
      routeId="reading2"
      crumb="HSK 2 · Lesson 3 · Reading"
      title="Part 2 — Fill in the blank (21–25)"
      intro="Choose the word that best completes each sentence. (Example: 这儿的羊肉很好吃，但是也很( E 贵 )。)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk2/lesson3"
      backLabel="Lesson 3"
      nextTo="/hsk2/lesson3/reading3"
      nextLabel="Reading Part 3"
    />
  );
}
