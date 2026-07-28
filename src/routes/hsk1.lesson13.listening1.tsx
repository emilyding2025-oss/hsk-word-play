import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import q1 from "@/assets/l13-l1-q1-sleeping.jpg";
import q2 from "@/assets/l13-l1-q2-studying.jpg";
import q3 from "@/assets/l13-l1-q3-working.jpg";
import q4 from "@/assets/l13-l1-q4-working.jpg";
import q5 from "@/assets/l13-l1-q5-sunny.jpg";

export const Route = createFileRoute("/hsk1/lesson13/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 13 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word or phrase and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson13"
      backLabel="Lesson 13"
      nextTo="/hsk1/lesson13/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 13 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 13 listening Part 1: listen and judge true or false." },
    ],
  }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: q1, audio: "睡觉", answer: true, pinyin: "shuì jiào", english: "to sleep" },
  { image: q2, audio: "吃饭", answer: false, pinyin: "chī fàn", english: "to eat a meal" },
  { image: q3, audio: "看电视", answer: false, pinyin: "kàn diànshì", english: "to watch TV" },
  { image: q4, audio: "工作", answer: true, pinyin: "gōngzuò", english: "to work" },
  { image: q5, audio: "下雨", answer: false, pinyin: "xià yǔ", english: "to rain" },
];
