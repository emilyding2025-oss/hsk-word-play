import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import q1 from "@/assets/l15-l1-q1-phone.jpg";
import q2 from "@/assets/l15-l1-q2-airplane.jpg";
import q3 from "@/assets/l15-l1-q3-listen.jpg";
import q4 from "@/assets/l15-l1-q4-university.jpg";
import q5 from "@/assets/l15-l1-q5-train.jpg";

export const Route = createFileRoute("/hsk1/lesson15/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 15 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word or phrase and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson15"
      backLabel="Lesson 15"
      nextTo="/hsk1/lesson15/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 15 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 15 listening Part 1: listen and judge true or false." },
    ],
  }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: q1, audio: "电话", answer: true, pinyin: "diànhuà", english: "phone" },
  { image: q2, audio: "出租车", answer: false, pinyin: "chūzūchē", english: "taxi" },
  { image: q3, audio: "听", answer: true, pinyin: "tīng", english: "to listen" },
  { image: q4, audio: "饭店", answer: false, pinyin: "fàndiàn", english: "hotel" },
  { image: q5, audio: "大学", answer: false, pinyin: "dàxué", english: "university" },
];
