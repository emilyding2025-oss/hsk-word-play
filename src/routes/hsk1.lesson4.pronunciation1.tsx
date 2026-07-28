import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson4/pronunciation1")({
  component: () => (
    <ListenChoiceQuiz
      title="Pronunciation · Part 1"
      subtitle="Listen and pick the syllables you hear. Distinguish zh/ch/sh from z/c/s and n from ng."
      items={ITEMS}
      crumb="HSK 1 · Lesson 4 · Pronunciation"
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/pronunciation2"
      nextLabel="Pronunciation Part 2"
      choicesLabel="Choose the syllables you hear"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Pronunciation Part 1" }, { name: "description", content: "HSK 1 Lesson 4 pronunciation Part 1: pick the syllable you hear." }] }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "专家", pinyin: "zhuānjiā", meaning: "expert",         prompt: "Pick the syllables", choices: ["zhuāngjiā", "zhuānjiā"], correct: "zhuānjiā" },
  { audio: "新年", pinyin: "xīnnián",  meaning: "new year",       prompt: "Pick the syllables", choices: ["xīnnián", "xīnniáng"],   correct: "xīnnián" },
  { audio: "成绩", pinyin: "chéngjì",  meaning: "grade / result", prompt: "Pick the syllables", choices: ["chènji", "chéngjì"],     correct: "chéngjì" },
  { audio: "发言", pinyin: "fāyán",    meaning: "to make a speech", prompt: "Pick the syllables", choices: ["fāyán", "fāyáng"],    correct: "fāyán" },
  { audio: "知道", pinyin: "zhīdào",   meaning: "to know",        prompt: "Pick the syllables", choices: ["zhīdào", "chídào"],     correct: "zhīdào" },
  { audio: "知己", pinyin: "zhījǐ",    meaning: "close friend",   prompt: "Pick the syllables", choices: ["zhījǐ", "chūjí"],       correct: "zhījǐ" },
  { audio: "使用", pinyin: "shǐyòng",  meaning: "to use",         prompt: "Pick the syllables", choices: ["shǐyòng", "zhǐyào"],   correct: "shǐyòng" },
  { audio: "日期", pinyin: "rìqī",     meaning: "date",           prompt: "Pick the syllables", choices: ["rìqī", "zhìqì"],        correct: "rìqī" },
];
