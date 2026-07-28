import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import teacher from "@/assets/l3-l1-teacher.jpg";
import family from "@/assets/l3-l1-chinese-family.jpg";
import group from "@/assets/l11-r1-16-group.jpg";
import couple from "@/assets/l2l3-r1-a-couple-rest.jpg";

export const Route = createFileRoute("/hsk1/lesson4/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 4 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Listening Part 1" }, { name: "description", content: "HSK 1 Lesson 4 listening Part 1: hear a word and decide if it matches the picture." }] }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: teacher, audio: "老师", answer: true,  pinyin: "lǎoshī",  english: "teacher" },
  { image: family,  audio: "美国", answer: false, pinyin: "Měiguó",  english: "United States (of America)" },
  { image: group,   audio: "同学", answer: true,  pinyin: "tóngxué", english: "classmate" },
  { image: couple,  audio: "朋友", answer: true,  pinyin: "péngyou", english: "friend" },
];
