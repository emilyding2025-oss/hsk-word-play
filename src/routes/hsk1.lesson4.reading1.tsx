import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import boyWave from "@/assets/l3-r1-boy-wave.jpg";
import girl from "@/assets/l2l2-l2-a-girl.jpg";
import family from "@/assets/l3-l1-chinese-family.jpg";
import studentsGroup from "@/assets/l3-r1-students-group.jpg";
import kittens from "@/assets/l2l1-r1-f-kittens.jpg";

export const Route = createFileRoute("/hsk1/lesson4/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 4 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Reading Part 1" }, { name: "description", content: "HSK 1 Lesson 4 reading Part 1: match the word to the picture." }] }),
});

const QUESTIONS: RTFItem[] = [
  { image: boyWave,       chinese: "对不起", pinyin: "duìbuqǐ",  english: "sorry",             answer: false },
  { image: girl,          chinese: "她",     pinyin: "tā",       english: "she / her",         answer: true  },
  { image: family,        chinese: "美国",   pinyin: "Měiguó",   english: "United States",     answer: false },
  { image: studentsGroup, chinese: "同学",   pinyin: "tóngxué",  english: "classmate(s)",      answer: true  },
  { image: kittens,       chinese: "他们",   pinyin: "tāmen",    english: "they / them (m/mixed)", answer: false },
];
