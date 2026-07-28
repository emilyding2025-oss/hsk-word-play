import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson13/pronunciation1")({
  component: Pron,
  head: () => ({ meta: [
    { title: "HSK 1 Lesson 13 · Pronunciation — Pick the word" },
    { name: "description", content: "HSK 1 Lesson 13 pronunciation: listen and choose which similar-sound word you hear." },
  ]}),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "研究所", pinyin: "yánjiūsuǒ", meaning: "research institute", prompt: "Which one?", choices: ["mótuōchē", "yánjiūshēng", "yánjiūsuǒ"], correct: "yánjiūsuǒ" },
  { audio: "服务生", pinyin: "fúwùshēng", meaning: "waiter (server)", prompt: "Which one?", choices: ["fúwùshēng", "guóqìng jié", "fúwùyuán"], correct: "fúwùshēng" },
  { audio: "不要紧", pinyin: "bú yàojǐn", meaning: "it does not matter", prompt: "Which one?", choices: ["bú jiàndé", "bú nàifán", "bú yàojǐn"], correct: "bú yàojǐn" },
  { audio: "韩国人", pinyin: "Hánguó rén", meaning: "Korean person", prompt: "Which one?", choices: ["liánxùjù", "Hánguó rén", "míngxìnpiàn"], correct: "Hánguó rén" },
  { audio: "篮球场", pinyin: "lánqiú chǎng", meaning: "basketball court", prompt: "Which one?", choices: ["liǎ xuéxiào", "bái yánsè", "lánqiú chǎng"], correct: "lánqiú chǎng" }
];

function Pron() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 1 · Lesson 13 · Pronunciation"
      title="Pronunciation — Pick the word"
      subtitle="Listen and pick which of the three similar-sound words you hear."
      items={ITEMS}
      backTo="/hsk1/lesson13/reading3"
      backLabel="Reading Part 3"
      nextTo="/hsk1/lesson13"
      nextLabel="Back to Lesson 13"
      choicesLabel="Which word did you hear?"
    />
  );
}
