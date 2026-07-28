import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import img16 from "@/assets/l12-r1-q16-water.jpg";
import img17 from "@/assets/l12-r1-q17-rain.jpg";
import img18 from "@/assets/l12-r1-q18-fruit.jpg";
import img19 from "@/assets/l12-r1-q19-miss.jpg";
import img20 from "@/assets/l12-r1-q20-doctor.jpg";

export const Route = createFileRoute("/hsk1/lesson12/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 12 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word or phrase and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson12"
      backLabel="Lesson 12"
      nextTo="/hsk1/lesson12/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 12 · Reading Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 12 reading Part 1: match the word to the picture." },
    ],
  }),
});

const QUESTIONS: RTFItem[] = [
  { image: img16, chinese: "水", pinyin: "shuǐ", english: "water", answer: true },
  { image: img17, chinese: "下雨", pinyin: "xià yǔ", english: "to rain", answer: true },
  { image: img18, chinese: "水果", pinyin: "shuǐguǒ", english: "fruit", answer: true },
  { image: img19, chinese: "小姐", pinyin: "xiǎojiě", english: "miss / young lady", answer: false },
  { image: img20, chinese: "医生", pinyin: "yīshēng", english: "doctor", answer: true },
];
