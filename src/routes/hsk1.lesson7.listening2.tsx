import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l1l7/p2-a-jan.png.asset.json";
import imgB from "@/assets/l1l7/p2-b-read.jpg.asset.json";
import imgC from "@/assets/l1l7/p2-c-handshake.jpg.asset.json";
import imgD from "@/assets/l1l7/p2-d-food.jpg.asset.json";
import imgE from "@/assets/l1l7/p2-e-sep12.jpg.asset.json";

export const Route = createFileRoute("/hsk1/lesson7/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 7 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to the short dialogue and pick the matching picture."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson7"
      backLabel="Lesson 7"
      nextTo="/hsk1/lesson7/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 7 · Listening Part 2" }, { name: "description", content: "HSK 1 Lesson 7 listening Part 2: match the dialogue to the picture." }] }),
});

const CHOICES: MPChoice[] = [
  { id: "A", image: imgA.url, label: "A" },
  { id: "B", image: imgB.url, label: "B" },
  { id: "C", image: imgC.url, label: "C" },
  { id: "D", image: imgD.url, label: "D" },
  { id: "E", image: imgE.url, label: "E" },
];

const QUESTIONS: MPQuestion[] = [
  {
    dialogue: [
      { speaker: "M", text: "今天是几月几号？" },
      { speaker: "F", text: "今天是9月12号。" },
    ],
    correct: "E",
    transcript: "M: 今天是几月几号？  F: 今天是9月12号。",
    pinyin: "M: Jīntiān shì jǐ yuè jǐ hào?  F: Jīntiān shì jiǔ yuè shí'èr hào.",
    english: "What's today's date? — Today is September 12th.",
  },
  {
    dialogue: [
      { speaker: "M", text: "明天你做什么？" },
      { speaker: "F", text: "明天我去学校看书。" },
    ],
    correct: "B",
    transcript: "M: 明天你做什么？  F: 明天我去学校看书。",
    pinyin: "M: Míngtiān nǐ zuò shénme?  F: Míngtiān wǒ qù xuéxiào kàn shū.",
    english: "What are you doing tomorrow? — Tomorrow I'm going to school to read.",
  },
  {
    dialogue: [
      { speaker: "M", text: "31号是星期几？" },
      { speaker: "F", text: "31号是星期一。" },
    ],
    correct: "A",
    transcript: "M: 31号是星期几？  F: 31号是星期一。",
    pinyin: "M: Sānshíyī hào shì xīngqī jǐ?  F: Sānshíyī hào shì xīngqī yī.",
    english: "What day of the week is the 31st? — The 31st is a Monday.",
  },
  {
    dialogue: [
      { speaker: "F", text: "明天是星期六，你做什么？" },
      { speaker: "M", text: "明天我去中国朋友家吃中国菜。" },
    ],
    correct: "D",
    transcript: "F: 明天是星期六，你做什么？  M: 明天我去中国朋友家吃中国菜。",
    pinyin: "F: Míngtiān shì xīngqī liù, nǐ zuò shénme?  M: Míngtiān wǒ qù Zhōngguó péngyou jiā chī Zhōngguó cài.",
    english: "Tomorrow is Saturday, what will you do? — Tomorrow I'll go to my Chinese friend's home to eat Chinese food.",
  },
];
