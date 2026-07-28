import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l14-l2-a-vegetables.jpg";
import imgB from "@/assets/l14-l2-b-driving-hospital.jpg";
import imgC from "@/assets/l14-l2-c-distractor.jpg";
import imgD from "@/assets/l14-l2-d-clothes.jpg";
import imgE from "@/assets/l14-l2-e-studying.jpg";
import imgF from "@/assets/l14-l2-f-phone-call.jpg";

export const Route = createFileRoute("/hsk1/lesson14/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 14 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue, then choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson14"
      backLabel="Lesson 14"
      nextTo="/hsk1/lesson14/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 14 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 14 listening Part 2: match dialogues to pictures." },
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
      { speaker: "M", text: "昨天上午你去哪儿了？" },
      { speaker: "F", text: "我去学校学汉语了。" },
    ],
    correct: "E",
    transcript: "M: 昨天上午你去哪儿了？  F: 我去学校学汉语了。",
    pinyin: "M: Zuótiān shàngwǔ nǐ qù nǎr le?  F: Wǒ qù xuéxiào xué Hànyǔ le.",
    english: "Where did you go yesterday morning? — I went to school to study Chinese.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你去商店买苹果了吗？" },
      { speaker: "F", text: "没有，我买了不少菜。" },
    ],
    correct: "A",
    transcript: "M: 你去商店买苹果了吗？  F: 没有，我买了不少菜。",
    pinyin: "M: Nǐ qù shāngdiàn mǎi píngguǒ le ma?  F: Méiyǒu, wǒ mǎi le bù shǎo cài.",
    english: "Did you go to the shop to buy apples? — No, I bought a lot of vegetables.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你看见张先生了吗？" },
      { speaker: "F", text: "看见了，他开车去医院了。" },
    ],
    correct: "B",
    transcript: "M: 你看见张先生了吗？  F: 看见了，他开车去医院了。",
    pinyin: "M: Nǐ kànjiàn Zhāng xiānshēng le ma?  F: Kànjiàn le, tā kāi chē qù yīyuàn le.",
    english: "Have you seen Mr. Zhang? — Yes, he drove to the hospital.",
  },
  {
    dialogue: [
      { speaker: "F", text: "这些是谁的衣服？" },
      { speaker: "M", text: "丽丽的，她昨天买了不少衣服。" },
    ],
    correct: "D",
    transcript: "F: 这些是谁的衣服？  M: 丽丽的，她昨天买了不少衣服。",
    pinyin: "F: Zhèxiē shì shéi de yīfu?  M: Lìli de, tā zuótiān mǎi le bù shǎo yīfu.",
    english: "Whose clothes are these? — Lili's; she bought a lot of clothes yesterday.",
  },
  {
    dialogue: [
      { speaker: "F", text: "喂，请问，王小姐回来了吗？" },
      { speaker: "M", text: "没有，她一个小时后回来。" },
    ],
    correct: "F",
    transcript: "F: 喂，请问，王小姐回来了吗？  M: 没有，她一个小时后回来。",
    pinyin: "F: Wéi, qǐngwèn, Wáng xiǎojiě huílái le ma?  M: Méiyǒu, tā yí ge xiǎoshí hòu huílái.",
    english: "Hello, has Miss Wang come back? — Not yet, she'll be back in an hour.",
  },
];
