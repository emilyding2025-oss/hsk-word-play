import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l12-l2-a-not-coming.jpg";
import imgB from "@/assets/l12-l2-b-drink-water.jpg";
import imgC from "@/assets/l12-l2-c-distractor.jpg";
import imgD from "@/assets/l12-l2-d-not-eating.jpg";
import imgE from "@/assets/l12-l2-e-afternoon-rain.jpg";
import imgF from "@/assets/l12-l2-f-hospital.jpg";

export const Route = createFileRoute("/hsk1/lesson12/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 12 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue, then choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson12"
      backLabel="Lesson 12"
      nextTo="/hsk1/lesson12/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 12 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 12 listening Part 2: match dialogues to pictures." },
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
      { speaker: "M", text: "今天天气不好，会下雨吗？" },
      { speaker: "F", text: "下午会下雨。" },
    ],
    correct: "E",
    transcript: "M: 今天天气不好，会下雨吗？  F: 下午会下雨。",
    pinyin: "M: Jīntiān tiānqì bù hǎo, huì xià yǔ ma?  F: Xiàwǔ huì xià yǔ.",
    english: "The weather isn't good today — will it rain? — It will rain this afternoon.",
  },
  {
    dialogue: [
      { speaker: "F", text: "今天天气太热了。" },
      { speaker: "F", text: "是啊，你多喝水。" },
    ],
    correct: "B",
    transcript: "F: 今天天气太热了。  F: 是啊，你多喝水。",
    pinyin: "F: Jīntiān tiānqì tài rè le.  F: Shì a, nǐ duō hē shuǐ.",
    english: "It's too hot today. — Yeah, drink more water.",
  },
  {
    dialogue: [
      { speaker: "M", text: "明天天气很好，你去学校吗？" },
      { speaker: "M", text: "不去，明天我去医院。" },
    ],
    correct: "F",
    transcript: "M: 明天天气很好，你去学校吗？  M: 不去，明天我去医院。",
    pinyin: "M: Míngtiān tiānqì hěn hǎo, nǐ qù xuéxiào ma?  M: Bú qù, míngtiān wǒ qù yīyuàn.",
    english: "The weather will be nice tomorrow — are you going to school? — No, I'm going to the hospital tomorrow.",
  },
  {
    dialogue: [
      { speaker: "F", text: "你身体怎么样？" },
      { speaker: "F", text: "不太好，不爱吃饭。" },
    ],
    correct: "D",
    transcript: "F: 你身体怎么样？  F: 不太好，不爱吃饭。",
    pinyin: "F: Nǐ shēntǐ zěnmeyàng?  F: Bú tài hǎo, bú ài chī fàn.",
    english: "How is your health? — Not too good; I don't feel like eating.",
  },
  {
    dialogue: [
      { speaker: "F", text: "大卫今天会来吗？" },
      { speaker: "M", text: "他身体不好，不会来。" },
    ],
    correct: "A",
    transcript: "F: 大卫今天会来吗？  M: 他身体不好，不会来。",
    pinyin: "F: Dàwèi jīntiān huì lái ma?  M: Tā shēntǐ bù hǎo, bú huì lái.",
    english: "Will David come today? — His health isn't good; he won't come.",
  },
];
