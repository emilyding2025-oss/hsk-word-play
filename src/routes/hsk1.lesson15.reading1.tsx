import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import img16 from "@/assets/l15-r1-q16-taxi.jpg";
import img17 from "@/assets/l15-r1-q17-car.jpg";
import img18 from "@/assets/l15-r1-q18-airplane.jpg";
import img19 from "@/assets/l15-r1-q19-sleeping.jpg";
import img20 from "@/assets/l15-r1-q20-hotel.jpg";

export const Route = createFileRoute("/hsk1/lesson15/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 15 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word or phrase and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson15"
      backLabel="Lesson 15"
      nextTo="/hsk1/lesson15/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 15 · Reading Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 15 reading Part 1: match the word to the picture." },
    ],
  }),
});

const QUESTIONS: RTFItem[] = [
  { image: img16, chinese: "飞机", pinyin: "fēijī", english: "airplane", answer: false },
  { image: img17, chinese: "火车", pinyin: "huǒchē", english: "train", answer: false },
  { image: img18, chinese: "飞机", pinyin: "fēijī", english: "airplane", answer: true },
  { image: img19, chinese: "认识", pinyin: "rènshi", english: "to know / meet", answer: false },
  { image: img20, chinese: "饭店", pinyin: "fàndiàn", english: "hotel", answer: true },
];
