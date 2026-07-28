import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l3-l1-chinese-family.jpg";
import imgB from "@/assets/l2l3-r1-a-couple-rest.jpg";
import imgD from "@/assets/l3-r1-kids-desks.jpg";
import imgE from "@/assets/l11-r1-17-rice.jpg";
import imgF from "@/assets/l3-l1-doctor.jpg";

export const Route = createFileRoute("/hsk1/lesson6/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 6 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue and choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Listening Part 2" }, { name: "description", content: "HSK 1 Lesson 6 listening Part 2: match the dialogue to the picture." }] }),
});

const CHOICES: MPChoice[] = [
  { id: "A", image: imgA, label: "A" },
  { id: "B", image: imgB, label: "B" },
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
  { id: "F", image: imgF, label: "F" },
];

const QUESTIONS: MPQuestion[] = [
  {
    dialogue: [{ speaker: "M", text: "你们家谁会说汉语？" }, { speaker: "F", text: "我妈妈会说汉语。" }],
    correct: "A",
    transcript: "M: 你们家谁会说汉语？  F: 我妈妈会说汉语。",
    pinyin: "M: Nǐmen jiā shéi huì shuō Hànyǔ?  F: Wǒ māma huì shuō Hànyǔ.",
    english: "In your family, who can speak Chinese? — My mom can.",
  },
  {
    dialogue: [{ speaker: "M", text: "你会做中国菜吗？" }, { speaker: "F", text: "我不会做，我的好朋友会做。" }],
    correct: "B",
    transcript: "M: 你会做中国菜吗？  F: 我不会做，我的好朋友会做。",
    pinyin: "M: Nǐ huì zuò Zhōngguó cài ma?  F: Wǒ bú huì zuò, wǒ de hǎo péngyou huì zuò.",
    english: "Can you cook Chinese food? — I can't, but my good friend can.",
  },
  {
    dialogue: [{ speaker: "M", text: "这个汉字怎么写？" }, { speaker: "F", text: "对不起，我会读，不会写。" }],
    correct: "D",
    transcript: "M: 这个汉字怎么写？  F: 对不起，我会读，不会写。",
    pinyin: "M: Zhège Hànzì zěnme xiě?  F: Duìbuqǐ, wǒ huì dú, bú huì xiě.",
    english: "How do you write this character? — Sorry, I can read it but not write it.",
  },
  {
    dialogue: [{ speaker: "F", text: "中国菜好吃吗？" }, { speaker: "M", text: "中国菜很好吃。" }],
    correct: "E",
    transcript: "F: 中国菜好吃吗？  M: 中国菜很好吃。",
    pinyin: "F: Zhōngguó cài hǎo chī ma?  M: Zhōngguó cài hěn hǎo chī.",
    english: "Is Chinese food tasty? — Chinese food is very tasty.",
  },
];
