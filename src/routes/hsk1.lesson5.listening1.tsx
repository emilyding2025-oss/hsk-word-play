import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import doctor from "@/assets/l3-l1-doctor.jpg";
import oldMen from "@/assets/l11-r1-19-old-men.jpg";
import couple from "@/assets/l2l3-r1-a-couple-rest.jpg";
import girl from "@/assets/l2l2-l2-a-girl.jpg";

export const Route = createFileRoute("/hsk1/lesson5/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 5 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Listening Part 1" }, { name: "description", content: "HSK 1 Lesson 5 listening Part 1: hear a word and decide if it matches the picture." }] }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: doctor, audio: "女儿",   answer: false, pinyin: "nǚ'ér",       english: "daughter" },
  { image: oldMen, audio: "75岁",   answer: true,  pinyin: "qīshíwǔ suì", english: "75 years old" },
  { image: couple, audio: "五口人", answer: false, pinyin: "wǔ kǒu rén",  english: "a family of five" },
  { image: girl,   audio: "40岁",   answer: false, pinyin: "sìshí suì",   english: "40 years old" },
];
