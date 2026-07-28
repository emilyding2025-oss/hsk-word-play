import { createFileRoute } from "@tanstack/react-router";
import { ListenTFQuiz, type ListenTFItem } from "@/lib/listen-tf-quiz";
import teacherClass from "@/assets/l3-l2-a-teacher-class.jpg";
import tea from "@/assets/l10-tea.jpg";
import doctor2 from "@/assets/l2l2-l2-b-doctor.jpg";
import teacher from "@/assets/l3-l1-teacher.jpg";

export const Route = createFileRoute("/hsk1/lesson6/listening1")({
  component: () => (
    <ListenTFQuiz
      crumb="HSK 1 · Lesson 6 · Listening"
      title="Part 1 — True or False"
      subtitle="Listen to the word and decide whether it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/listening2"
      nextLabel="Listening Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Listening Part 1" }, { name: "description", content: "HSK 1 Lesson 6 listening Part 1: hear a word and decide if it matches the picture." }] }),
});

const QUESTIONS: ListenTFItem[] = [
  { image: teacherClass, audio: "说汉语",     answer: true,  pinyin: "shuō Hànyǔ",     english: "to speak Chinese" },
  { image: tea,          audio: "中国菜",     answer: false, pinyin: "Zhōngguó cài",   english: "Chinese food" },
  { image: doctor2,      audio: "做中国菜",   answer: false, pinyin: "zuò Zhōngguó cài", english: "to cook Chinese food" },
  { image: teacher,      audio: "汉语老师",   answer: true,  pinyin: "Hànyǔ lǎoshī",   english: "Chinese teacher" },
];
