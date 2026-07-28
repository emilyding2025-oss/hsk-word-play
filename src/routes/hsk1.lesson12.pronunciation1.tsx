import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson12/pronunciation1")({
  component: Pron,
  head: () => ({ meta: [
    { title: "HSK 1 Lesson 12 · Pronunciation — Pick the word" },
    { name: "description", content: "HSK 1 Lesson 12 pronunciation: listen and choose which similar-sound word you hear." },
  ]}),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "西班牙", pinyin: "Xībānyá", meaning: "Spain", prompt: "Which one?", choices: ["xīngqī wǔ", "xīngqī jǐ", "Xībānyá"], correct: "Xībānyá" },
  { audio: "医学家", pinyin: "yīxuéjiā", meaning: "medical expert", prompt: "Which one?", choices: ["yīxuéjiā", "Bālí rén", "zhuō mí cáng"], correct: "yīxuéjiā" },
  { audio: "芭蕾舞", pinyin: "bālěi wǔ", meaning: "ballet", prompt: "Which one?", choices: ["bālěi wǔ", "jiāoxiǎng yuè", "shūfǎ kè"], correct: "bālěi wǔ" },
  { audio: "音乐课", pinyin: "yīnyuè kè", meaning: "music class", prompt: "Which one?", choices: ["yīnyuè jiā", "yīnyuè kè", "hāmìguā"], correct: "yīnyuè kè" },
  { audio: "吃西瓜", pinyin: "chī xīguā", meaning: "eat watermelon", prompt: "Which one?", choices: ["chī xīguā", "hē píjiǔ", "hē niúnǎi"], correct: "chī xīguā" }
];

function Pron() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 1 · Lesson 12 · Pronunciation"
      title="Pronunciation — Pick the word"
      subtitle="Listen and pick which of the three similar-sound words you hear."
      items={ITEMS}
      backTo="/hsk1/lesson12/reading3"
      backLabel="Reading Part 3"
      nextTo="/hsk1/lesson12"
      nextLabel="Back to Lesson 12"
      choicesLabel="Which word did you hear?"
    />
  );
}
