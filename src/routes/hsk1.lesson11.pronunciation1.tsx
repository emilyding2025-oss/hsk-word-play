import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson11/pronunciation1")({
  component: Pron1,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 11 · Pronunciation Part 1 — Pick the syllable" },
      { name: "description", content: "HSK 1 Lesson 11 pronunciation Part 1: listen and choose the syllable you hear." },
    ],
  }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "姑姑", pinyin: "gūgu",     meaning: "aunt (father's sister)", prompt: "Pick the syllables",  choices: ["gǔgǔ", "gūgu", "fùgǔ"],        correct: "gūgu" },
  { audio: "天山", pinyin: "Tiān Shān", meaning: "Tianshan Mountains",     prompt: "Pick the syllables",  choices: ["tiān shang", "Tiān Shān", "tiān shàng"], correct: "Tiān Shān" },
  { audio: "看看", pinyin: "kànkan",   meaning: "to take a look",         prompt: "Pick the syllables",  choices: ["kànle", "kàn kè", "kànkan"],   correct: "kànkan" },
  { audio: "他的", pinyin: "tā de",    meaning: "his",                    prompt: "Pick the syllables",  choices: ["tā de", "tē de", "tā dé"],     correct: "tā de" },
  { audio: "你们", pinyin: "nǐmen",    meaning: "you (plural)",           prompt: "Pick the syllables",  choices: ["nǐmen", "nǐ mén", "nǐ mèn"],   correct: "nǐmen" },
];

function Pron1() {
  return (
    <ListenChoiceQuiz
      title="Pronunciation · Part 1"
      subtitle="Listen to the recording and pick the syllables you hear. Pay attention to tones and the neutral tone."
      items={ITEMS}
      crumb="HSK 1 · Lesson 11 · Pronunciation"
      backTo="/hsk1/lesson11"
      backLabel="Lesson 11"
      nextTo="/hsk1/lesson11"
      nextLabel="Back to Lesson 11"
      choicesLabel="Choose the syllables you hear"
    />
  );
}
