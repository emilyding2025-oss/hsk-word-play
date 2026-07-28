import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import img16 from "@/assets/l13-r1-q16-sleeping.jpg";
import img17 from "@/assets/l13-r1-q17-tv.jpg";
import img18 from "@/assets/l13-r1-q18-phone.jpg";
import img19 from "@/assets/l13-r1-q19-sleeping.jpg";
import img20 from "@/assets/l13-r1-q20-cooking.jpg";

export const Route = createFileRoute("/hsk1/lesson13/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 13 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word or phrase and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson13"
      backLabel="Lesson 13"
      nextTo="/hsk1/lesson13/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 13 · Reading Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 13 reading Part 1: match the word to the picture." },
    ],
  }),
});

const QUESTIONS: RTFItem[] = [
  { image: img16, chinese: "吃饭", pinyin: "chī fàn", english: "to eat a meal", answer: false },
  { image: img17, chinese: "电视", pinyin: "diànshì", english: "TV", answer: true },
  { image: img18, chinese: "电话", pinyin: "diànhuà", english: "phone", answer: true },
  { image: img19, chinese: "工作", pinyin: "gōngzuò", english: "to work", answer: false },
  { image: img20, chinese: "做饭", pinyin: "zuò fàn", english: "to cook", answer: true },
];
