import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import q1 from "@/assets/l14-l1-q1-studying.jpg";
import q2 from "@/assets/l14-l1-q2-tea.jpg";
import q3 from "@/assets/l14-l1-q3-driving.jpg";
import q4 from "@/assets/l14-l1-q4-shop.jpg";
import q5 from "@/assets/l14-l1-q5-apple.jpg";

export const Route = createFileRoute("/hsk1/lesson14/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 14 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word or phrase and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson14"
      backLabel="Lesson 14"
      nextTo="/hsk1/lesson14/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 14 · Listening Part 1 — True or False" },
      { name: "description", content: "HSK 1 Lesson 14 listening Part 1: listen and judge true or false." },
    ],
  }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: q1, audio: "开车", answer: false, pinyin: "kāi chē", english: "to drive" },
  { image: q2, audio: "喝茶", answer: true, pinyin: "hē chá", english: "to drink tea" },
  { image: q3, audio: "买衣服", answer: false, pinyin: "mǎi yīfu", english: "to buy clothes" },
  { image: q4, audio: "商店", answer: true, pinyin: "shāngdiàn", english: "shop / store" },
  { image: q5, audio: "苹果", answer: true, pinyin: "píngguǒ", english: "apple" },
];
