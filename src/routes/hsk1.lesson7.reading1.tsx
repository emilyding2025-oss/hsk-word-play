import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import q13 from "@/assets/l1l7/r1-14-read.jpg.asset.json";
import q14 from "@/assets/l1l7/r1-13-bank.jpg.asset.json";
import q15 from "@/assets/l1l7/r1-15-jun6.jpg.asset.json";
import q16 from "@/assets/l1l7/r1-16-chopsticks.jpg.asset.json";
import q17 from "@/assets/l1l7/r1-17-shopping.jpg.asset.json";

export const Route = createFileRoute("/hsk1/lesson7/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 7 · Reading"
      title="Part 1 — True or False"
      subtitle="Look at the picture and decide if the word matches."
      questions={QUESTIONS}
      backTo="/hsk1/lesson7"
      backLabel="Lesson 7"
      nextTo="/hsk1/lesson7/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 7 · Reading Part 1" }, { name: "description", content: "HSK 1 Lesson 7 reading Part 1: match the word to the picture." }] }),
});

const QUESTIONS: RTFItem[] = [
  { image: q13.url, chinese: "看书",       pinyin: "kàn shū",         english: "to read a book",     answer: true  },
  { image: q14.url, chinese: "学校",       pinyin: "xuéxiào",         english: "school (picture is a bank)", answer: false },
  { image: q15.url, chinese: "六月六号",   pinyin: "liù yuè liù hào", english: "June 6th",           answer: true  },
  { image: q16.url, chinese: "吃中国菜",   pinyin: "chī Zhōngguó cài",english: "to eat Chinese food",answer: true  },
  { image: q17.url, chinese: "去学校",     pinyin: "qù xuéxiào",      english: "to go to school (picture is shopping)", answer: false },
];
