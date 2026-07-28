import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l3-l2-a-teacher-class.jpg";
import imgB from "@/assets/l3-l2-b-american-students.jpg";
import imgD from "@/assets/l3-l1-chinese-family.jpg";
import imgE from "@/assets/l2l2-l2-a-girl.jpg";
import imgF from "@/assets/l3-l1-doctor.jpg";

export const Route = createFileRoute("/hsk1/lesson4/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 4 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue and choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Listening Part 2" }, { name: "description", content: "HSK 1 Lesson 4 listening Part 2: match the dialogue to the picture." }] }),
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
    dialogue: [{ speaker: "M", text: "他是谁？" }, { speaker: "F", text: "他是我的汉语老师。" }],
    correct: "A",
    transcript: "M: 他是谁？  F: 他是我的汉语老师。",
    pinyin: "M: Tā shì shéi?  F: Tā shì wǒ de Hànyǔ lǎoshī.",
    english: "Who is he? — He is my Chinese teacher.",
  },
  {
    dialogue: [{ speaker: "M", text: "他叫什么名字？" }, { speaker: "F", text: "他叫大卫，他是美国人。" }],
    correct: "B",
    transcript: "M: 他叫什么名字？  F: 他叫大卫，他是美国人。",
    pinyin: "M: Tā jiào shénme míngzi?  F: Tā jiào Dàwèi, tā shì Měiguó rén.",
    english: "What is his name? — His name is David; he is American.",
  },
  {
    dialogue: [{ speaker: "M", text: "她是哪国人？" }, { speaker: "F", text: "她是中国人。" }],
    correct: "D",
    transcript: "M: 她是哪国人？  F: 她是中国人。",
    pinyin: "M: Tā shì nǎ guó rén?  F: Tā shì Zhōngguó rén.",
    english: "What nationality is she? — She is Chinese.",
  },
  {
    dialogue: [{ speaker: "F", text: "她是谁？" }, { speaker: "M", text: "她是我同学，她叫玛丽。" }],
    correct: "E",
    transcript: "F: 她是谁？  M: 她是我同学，她叫玛丽。",
    pinyin: "F: Tā shì shéi?  M: Tā shì wǒ tóngxué, tā jiào Mǎlì.",
    english: "Who is she? — She is my classmate; her name is Mary.",
  },
];
