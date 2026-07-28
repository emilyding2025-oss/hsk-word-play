import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson5/pronunciation1")({
  component: () => (
    <ListenChoiceQuiz
      title="Pronunciation · Part 1"
      subtitle="Listen and pick the syllable you hear. Focus on the finals -ang / -iang and -an / -ian."
      items={ITEMS}
      crumb="HSK 1 · Lesson 5 · Pronunciation"
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/pronunciation2"
      nextLabel="Pronunciation Part 2"
      choicesLabel="Pick the syllable"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Pronunciation Part 1" }, { name: "description", content: "HSK 1 Lesson 5 pronunciation Part 1: pick the syllable you hear." }] }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "粮", pinyin: "liáng", meaning: "grain",       prompt: "Pick the syllable", choices: ["láng", "liáng"], correct: "liáng" },
  { audio: "红", pinyin: "hóng",  meaning: "red",         prompt: "Pick the syllable", choices: ["hóng", "xióng"], correct: "hóng" },
  { audio: "懂", pinyin: "dǒng",  meaning: "understand",  prompt: "Pick the syllable", choices: ["dǒng", "tǒng"],  correct: "dǒng" },
  { audio: "男", pinyin: "nán",   meaning: "male",        prompt: "Pick the syllable", choices: ["nán", "nián"],   correct: "nán" },
  { audio: "孙", pinyin: "sūn",   meaning: "grandchild",  prompt: "Pick the syllable", choices: ["sēn", "sūn"],    correct: "sūn" },
  { audio: "黄", pinyin: "huáng", meaning: "yellow",      prompt: "Pick the syllable", choices: ["háng", "huáng"], correct: "huáng" },
  { audio: "赏", pinyin: "shǎng", meaning: "reward",      prompt: "Pick the syllable", choices: ["shǎng", "shuǎng"], correct: "shǎng" },
  { audio: "葱", pinyin: "cōng",  meaning: "onion",       prompt: "Pick the syllable", choices: ["cōng", "zōng"],  correct: "cōng" },
];
