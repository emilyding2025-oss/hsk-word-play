import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import teacherClass from "@/assets/l3-l2-a-teacher-class.jpg";
import rice from "@/assets/l11-r1-17-rice.jpg";
import couple from "@/assets/l2l3-r1-a-couple-rest.jpg";
import kids from "@/assets/l3-r1-kids-desks.jpg";
import doctor from "@/assets/l3-l1-doctor.jpg";

export const Route = createFileRoute("/hsk1/lesson6/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 6 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Reading Part 1" }, { name: "description", content: "HSK 1 Lesson 6 reading Part 1: match the word to the picture." }] }),
});

const QUESTIONS: RTFItem[] = [
  { image: teacherClass, chinese: "说汉语",     pinyin: "shuō Hànyǔ",       english: "to speak Chinese",       answer: true  },
  { image: rice,         chinese: "中国菜",     pinyin: "Zhōngguó cài",     english: "Chinese food",           answer: true  },
  { image: couple,       chinese: "妈妈",       pinyin: "māma",             english: "mom",                    answer: false },
  { image: kids,         chinese: "写汉字",     pinyin: "xiě Hànzì",        english: "to write Chinese characters", answer: true  },
  { image: doctor,       chinese: "做中国菜",   pinyin: "zuò Zhōngguó cài", english: "to cook Chinese food",   answer: false },
];
