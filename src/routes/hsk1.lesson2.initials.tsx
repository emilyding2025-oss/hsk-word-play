import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson2/initials")({
  component: Part4,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 · Part 4 — Pick the initial" },
      { name: "description", content: "Listen and choose the initial: focus on z/c/s vs. zh/ch/sh/r." },
    ],
  }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "人", pinyin: "rén",   meaning: "person",      prompt: "___ én",  choices: ["r", "l", "n", "y"],   correct: "r" },
  { audio: "张", pinyin: "zhāng", meaning: "surname / measure word", prompt: "___ āng", choices: ["zh", "z", "ch", "j"], correct: "zh" },
  { audio: "手", pinyin: "shǒu",  meaning: "hand",        prompt: "___ ǒu",  choices: ["sh", "s", "ch", "zh"], correct: "sh" },
  { audio: "做", pinyin: "zuò",   meaning: "to do",       prompt: "___ uò",  choices: ["z", "zh", "s", "c"],  correct: "z" },
  { audio: "字", pinyin: "zì",    meaning: "character",   prompt: "___ ì",   choices: ["z", "zh", "c", "s"],  correct: "z" },
  { audio: "三", pinyin: "sān",   meaning: "three",       prompt: "___ ān",  choices: ["s", "sh", "c", "z"],  correct: "s" },
  { audio: "茶", pinyin: "chá",   meaning: "tea",         prompt: "___ á",   choices: ["ch", "zh", "sh", "c"], correct: "ch" },
  { audio: "走", pinyin: "zǒu",   meaning: "to walk",     prompt: "___ ǒu",  choices: ["z", "c", "s", "zh"],  correct: "z" },
  { audio: "中", pinyin: "zhōng", meaning: "middle",      prompt: "___ ōng", choices: ["zh", "z", "ch", "c"], correct: "zh" },
  { audio: "热", pinyin: "rè",    meaning: "hot",         prompt: "___ è",   choices: ["r", "l", "n", "y"],   correct: "r" },
];

function Part4() {
  return (
    <ListenChoiceQuiz
      title="Part 4 — Pick the initial"
      subtitle="Listen and choose the initial consonant. Watch out for the z/c/s vs. zh/ch/sh contrast."
      items={ITEMS}
      backTo="/hsk1/lesson2"
      nextTo="/hsk1/lesson2/finals"
      nextLabel="Next: Part 5 finals"
      choicesLabel="What is the initial?"
    />
  );
}
