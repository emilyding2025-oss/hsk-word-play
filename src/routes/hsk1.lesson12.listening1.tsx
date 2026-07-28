import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import q1 from "@/assets/l12-l1-q1-fruit.jpg";
import q2 from "@/assets/l12-l1-q2-rain.jpg";
import q3 from "@/assets/l12-l1-q3-water.jpg";
import q4 from "@/assets/l12-l1-q4-hot.jpg";
import q5 from "@/assets/l12-l1-q5-health.jpg";

export const Route = createFileRoute("/hsk1/lesson12/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 12 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word or phrase and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson12"
      backLabel="Lesson 12"
      nextTo="/hsk1/lesson12/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 12 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 12 listening Part 1: listen and judge true or false." },
    ],
  }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: q1, audio: "水果", answer: false, pinyin: "shuǐguǒ", english: "fruit" },
  { image: q2, audio: "下雨", answer: false, pinyin: "xià yǔ", english: "to rain" },
  { image: q3, audio: "水", answer: false, pinyin: "shuǐ", english: "water" },
  { image: q4, audio: "热", answer: false, pinyin: "rè", english: "hot" },
  { image: q5, audio: "身体", answer: true, pinyin: "shēntǐ", english: "health / body" },
];
