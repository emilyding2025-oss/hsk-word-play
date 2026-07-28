import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l15-l2-a-shopping.jpg";
import imgB from "@/assets/l15-l2-b-taxi.jpg";
import imgC from "@/assets/l15-l2-c-distractor.jpg";
import imgD from "@/assets/l15-l2-d-arriving-china.jpg";
import imgE from "@/assets/l15-l2-e-driving.jpg";
import imgF from "@/assets/l15-l2-f-sleeping.jpg";

export const Route = createFileRoute("/hsk1/lesson15/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 15 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue, then choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson15"
      backLabel="Lesson 15"
      nextTo="/hsk1/lesson15/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 15 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 15 listening Part 2: match dialogues to pictures." },
    ],
  }),
});

const CHOICES: MPChoice[] = [
  { id: "A", image: imgA, label: "A" },
  { id: "B", image: imgB, label: "B" },
  { id: "C", image: imgC, label: "C" },
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
  { id: "F", image: imgF, label: "F" },
];

const QUESTIONS: MPQuestion[] = [
  {
    dialogue: [
      { speaker: "M", text: "你是什么时候来中国的？" },
      { speaker: "F", text: "我是2011年来的，已经两年了。" },
    ],
    correct: "D",
    transcript: "M: 你是什么时候来中国的？  F: 我是2011年来的，已经两年了。",
    pinyin: "M: Nǐ shì shénme shíhou lái Zhōngguó de?  F: Wǒ shì èr-líng-yī-yī nián lái de, yǐjīng liǎng nián le.",
    english: "When did you come to China? — I came in 2011; it's been two years already.",
  },
  {
    dialogue: [
      { speaker: "M", text: "这些苹果是在哪儿买的？" },
      { speaker: "F", text: "在前面的商店买的。" },
    ],
    correct: "A",
    transcript: "M: 这些苹果是在哪儿买的？  F: 在前面的商店买的。",
    pinyin: "M: Zhèxiē píngguǒ shì zài nǎr mǎi de?  F: Zài qiánmiàn de shāngdiàn mǎi de.",
    english: "Where were these apples bought? — At the shop in front.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你爸爸是怎么去商店的？" },
      { speaker: "F", text: "我们一起开车去的。" },
    ],
    correct: "E",
    transcript: "M: 你爸爸是怎么去商店的？  F: 我们一起开车去的。",
    pinyin: "M: Nǐ bàba shì zěnme qù shāngdiàn de?  F: Wǒmen yìqǐ kāi chē qù de.",
    english: "How did your dad go to the shop? — We drove there together.",
  },
  {
    dialogue: [
      { speaker: "F", text: "李老师睡觉了吗？" },
      { speaker: "M", text: "睡了，他是五点睡的。" },
    ],
    correct: "F",
    transcript: "F: 李老师睡觉了吗？  M: 睡了，他是五点睡的。",
    pinyin: "F: Lǐ lǎoshī shuì jiào le ma?  M: Shuì le, tā shì wǔ diǎn shuì de.",
    english: "Has Teacher Li gone to sleep? — Yes, he went to sleep at five.",
  },
  {
    dialogue: [
      { speaker: "F", text: "我们怎么去？" },
      { speaker: "M", text: "小王是坐出租车去的，我们也坐出租车吧。" },
    ],
    correct: "B",
    transcript: "F: 我们怎么去？  M: 小王是坐出租车去的，我们也坐出租车吧。",
    pinyin: "F: Wǒmen zěnme qù?  M: Xiǎo Wáng shì zuò chūzūchē qù de, wǒmen yě zuò chūzūchē ba.",
    english: "How should we go? — Xiao Wang took a taxi; let's take a taxi too.",
  },
];
