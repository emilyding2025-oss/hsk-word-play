import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l2l2-l2-a-girl.jpg";
import imgB from "@/assets/l3-l1-teacher.jpg";
import imgD from "@/assets/l3-l1-chinese-family.jpg";
import imgE from "@/assets/l11-r1-19-old-men.jpg";
import imgF from "@/assets/l3-l1-doctor.jpg";

export const Route = createFileRoute("/hsk1/lesson5/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 5 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue and choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Listening Part 2" }, { name: "description", content: "HSK 1 Lesson 5 listening Part 2: match the dialogue to the picture." }] }),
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
    dialogue: [{ speaker: "M", text: "你女儿今年几岁了？" }, { speaker: "F", text: "她今年5岁了。" }],
    correct: "A",
    transcript: "M: 你女儿今年几岁了？  F: 她今年5岁了。",
    pinyin: "M: Nǐ nǚ'ér jīnnián jǐ suì le?  F: Tā jīnnián wǔ suì le.",
    english: "How old is your daughter this year? — She is 5.",
  },
  {
    dialogue: [{ speaker: "M", text: "你们的汉语老师今年多大了？" }, { speaker: "F", text: "她今年33岁了。" }],
    correct: "B",
    transcript: "M: 你们的汉语老师今年多大了？  F: 她今年33岁了。",
    pinyin: "M: Nǐmen de Hànyǔ lǎoshī jīnnián duō dà le?  F: Tā jīnnián sānshísān suì le.",
    english: "How old is your Chinese teacher this year? — She is 33.",
  },
  {
    dialogue: [{ speaker: "M", text: "你家有几口人？" }, { speaker: "F", text: "我家有6口人。" }],
    correct: "D",
    transcript: "M: 你家有几口人？  F: 我家有6口人。",
    pinyin: "M: Nǐ jiā yǒu jǐ kǒu rén?  F: Wǒ jiā yǒu liù kǒu rén.",
    english: "How many people are in your family? — Six.",
  },
  {
    dialogue: [{ speaker: "F", text: "您今年多大了？" }, { speaker: "M", text: "我今年80岁了。" }],
    correct: "E",
    transcript: "F: 您今年多大了？  M: 我今年80岁了。",
    pinyin: "F: Nín jīnnián duō dà le?  M: Wǒ jīnnián bāshí suì le.",
    english: "How old are you this year? — I am 80.",
  },
];
