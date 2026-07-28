import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import img13 from "@/assets/l8-r1-q13-coffee.jpg";
import img14 from "@/assets/l8-r1-q14-eating.jpg";
import img15 from "@/assets/l8-r1-q15-salad.jpg";
import img16 from "@/assets/l8-r1-q16-four-students.jpg";
import img17 from "@/assets/l8-r1-q17-drinking.jpg";

export const Route = createFileRoute("/hsk1/lesson8/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 8 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word or phrase and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson8"
      backLabel="Lesson 8"
      nextTo="/hsk1/lesson8/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 8 · Reading Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 8 reading Part 1: match the word to the picture." },
    ],
  }),
});

const QUESTIONS: RTFItem[] = [
  { image: img13, chinese: "茶", pinyin: "chá", english: "tea", answer: false },
  { image: img14, chinese: "吃饭", pinyin: "chī fàn", english: "to eat (a meal)", answer: true },
  { image: img15, chinese: "米饭", pinyin: "mǐfàn", english: "rice", answer: false },
  { image: img16, chinese: "四个学生", pinyin: "sì ge xuésheng", english: "four students", answer: true },
  { image: img17, chinese: "喝茶", pinyin: "hē chá", english: "to drink tea", answer: false },
];
