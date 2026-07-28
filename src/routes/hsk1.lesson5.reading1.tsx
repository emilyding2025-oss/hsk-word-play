import { createFileRoute } from "@tanstack/react-router";
import { ReadTFQuiz, type RTFItem } from "@/lib/read-tf-quiz";
import oldMen from "@/assets/l11-r1-19-old-men.jpg";
import family from "@/assets/l3-l1-chinese-family.jpg";
import couple from "@/assets/l2l3-r1-a-couple-rest.jpg";
import kittens from "@/assets/l2l1-r1-f-kittens.jpg";
import group from "@/assets/l11-r1-16-group.jpg";

export const Route = createFileRoute("/hsk1/lesson5/reading1")({
  component: () => (
    <ReadTFQuiz
      crumb="HSK 1 · Lesson 5 · Reading"
      title="Part 1 — True or False"
      subtitle="Read the word and decide if it matches the picture."
      questions={QUESTIONS}
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/reading2"
      nextLabel="Reading Part 2"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Reading Part 1" }, { name: "description", content: "HSK 1 Lesson 5 reading Part 1: match the word to the picture." }] }),
});

const QUESTIONS: RTFItem[] = [
  { image: oldMen,  chinese: "七十岁",   pinyin: "qīshí suì",   english: "70 years old",       answer: true  },
  { image: family,  chinese: "女儿",     pinyin: "nǚ'ér",       english: "daughter",           answer: false },
  { image: couple,  chinese: "三口人",   pinyin: "sān kǒu rén", english: "a family of three",  answer: false },
  { image: kittens, chinese: "她们",     pinyin: "tāmen",       english: "they / them (fem.)", answer: false },
  { image: group,   chinese: "五口人",   pinyin: "wǔ kǒu rén",  english: "a family of five",   answer: true  },
];
