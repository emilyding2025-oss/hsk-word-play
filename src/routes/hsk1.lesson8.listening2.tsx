import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l8-l2-a-chinese-food.jpg";
import imgB from "@/assets/l8-l2-b-cup-price.jpg";
import imgC from "@/assets/l8-l2-c-distractor.jpg";
import imgD from "@/assets/l8-l2-d-eating-rice.jpg";
import imgE from "@/assets/l8-l2-e-family-four.jpg";

export const Route = createFileRoute("/hsk1/lesson8/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 8 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue, then choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson8"
      backLabel="Lesson 8"
      nextTo="/hsk1/lesson8/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 8 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 8 listening Part 2: match dialogues to pictures." },
    ],
  }),
});

const CHOICES: MPChoice[] = [
  { id: "A", image: imgA, label: "A" },
  { id: "B", image: imgB, label: "B" },
  { id: "C", image: imgC, label: "C" },
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
];

const QUESTIONS: MPQuestion[] = [
  {
    dialogue: [
      { speaker: "M", text: "你想吃米饭吗？" },
      { speaker: "F", text: "好。" },
    ],
    correct: "D",
    transcript: "M: 你想吃米饭吗？  F: 好。",
    pinyin: "M: Nǐ xiǎng chī mǐfàn ma?  F: Hǎo.",
    english: "Do you want to eat rice? — OK.",
  },
  {
    dialogue: [
      { speaker: "M", text: "明天你想吃什么？" },
      { speaker: "F", text: "我想吃中国菜。" },
    ],
    correct: "A",
    transcript: "M: 明天你想吃什么？  F: 我想吃中国菜。",
    pinyin: "M: Míngtiān nǐ xiǎng chī shénme?  F: Wǒ xiǎng chī Zhōngguó cài.",
    english: "What do you want to eat tomorrow? — I want to eat Chinese food.",
  },
  {
    dialogue: [
      { speaker: "M", text: "请问，这个杯子多少钱？" },
      { speaker: "F", text: "38块。" },
    ],
    correct: "B",
    transcript: "M: 请问，这个杯子多少钱？  F: 38块。",
    pinyin: "M: Qǐngwèn, zhège bēizi duōshao qián?  F: Sānshíbā kuài.",
    english: "Excuse me, how much is this cup? — 38 kuai.",
  },
  {
    dialogue: [
      { speaker: "F", text: "你朋友家有几口人？" },
      { speaker: "M", text: "他家有四口人。" },
    ],
    correct: "E",
    transcript: "F: 你朋友家有几口人？  M: 他家有四口人。",
    pinyin: "F: Nǐ péngyou jiā yǒu jǐ kǒu rén?  M: Tā jiā yǒu sì kǒu rén.",
    english: "How many people are in your friend's family? — His family has four people.",
  },
];
