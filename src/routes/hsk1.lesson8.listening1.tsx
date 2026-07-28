import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import q1 from "@/assets/l8-l1-q1-tea.jpg";
import q2 from "@/assets/l8-l1-q2-cup.jpg";
import q3 from "@/assets/l8-l1-q3-eating-rice.jpg";
import q4 from "@/assets/l8-l1-q4-three-people.jpg";

export const Route = createFileRoute("/hsk1/lesson8/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 8 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word or phrase and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson8"
      backLabel="Lesson 8"
      nextTo="/hsk1/lesson8/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 8 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 8 listening Part 1: listen and judge true or false." },
    ],
  }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: q1, audio: "茶", answer: true, pinyin: "chá", english: "tea" },
  { image: q2, audio: "一个杯子", answer: false, pinyin: "yí ge bēizi", english: "a cup" },
  { image: q3, audio: "吃米饭", answer: false, pinyin: "chī mǐfàn", english: "eat rice" },
  { image: q4, audio: "三个人", answer: true, pinyin: "sān ge rén", english: "three people" },
];
