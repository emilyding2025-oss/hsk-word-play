import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import q1 from "@/assets/l1l7/p1-1-school.jpg.asset.json";
import q2 from "@/assets/l1l7/p1-2-aug5.jpg.asset.json";
import q3 from "@/assets/l1l7/p1-3-read.jpg.asset.json";
import q4 from "@/assets/l1l7/p1-4-apr20.jpg.asset.json";

export const Route = createFileRoute("/hsk1/lesson7/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 7 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen and decide whether the word matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson7"
      backLabel="Lesson 7"
      nextTo="/hsk1/lesson7/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 7 · Listening Part 1" }, { name: "description", content: "HSK 1 Lesson 7 listening Part 1: true or false." }] }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: q1.url, audio: "学校",   answer: false, pinyin: "xuéxiào",       english: "school (picture shows a hospital)" },
  { image: q2.url, audio: "8月5号", answer: true,  pinyin: "bā yuè wǔ hào", english: "August 5th" },
  { image: q3.url, audio: "看书",   answer: false, pinyin: "kàn shū",       english: "to read a book (picture shows watching a movie)" },
  { image: q4.url, audio: "4月20号",answer: true,  pinyin: "sì yuè èrshí hào", english: "April 20th" },
];
