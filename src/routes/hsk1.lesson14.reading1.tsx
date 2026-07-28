import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import img16 from "@/assets/l14-r1-q16-fruit.jpg";
import img17 from "@/assets/l14-r1-q17-clothes.jpg";
import img18 from "@/assets/l14-r1-q18-car.jpg";
import img19 from "@/assets/l14-r1-q19-studying.jpg";
import img20 from "@/assets/l14-r1-q20-apple.jpg";

export const Route = createFileRoute("/hsk1/lesson14/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 14 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word or phrase and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson14"
      backLabel="Lesson 14"
      nextTo="/hsk1/lesson14/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 14 · Reading Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 14 reading Part 1: match the word to the picture." },
    ],
  }),
});

const QUESTIONS: RTFItem[] = [
  { image: img16, chinese: "衣服", pinyin: "yīfu", english: "clothes", answer: false },
  { image: img17, chinese: "衣服", pinyin: "yīfu", english: "clothes", answer: true },
  { image: img18, chinese: "开车", pinyin: "kāi chē", english: "to drive", answer: true },
  { image: img19, chinese: "买衣服", pinyin: "mǎi yīfu", english: "to buy clothes", answer: false },
  { image: img20, chinese: "苹果", pinyin: "píngguǒ", english: "apple", answer: true },
];
