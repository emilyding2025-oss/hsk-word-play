import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson14/pronunciation1")({
  component: Pron,
  head: () => ({ meta: [
    { title: "HSK 1 Lesson 14 · Pronunciation — Pick the word" },
    { name: "description", content: "HSK 1 Lesson 14 pronunciation: listen and choose which similar-sound word you hear." },
  ]}),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "老年人", pinyin: "lǎoniánrén", meaning: "elderly person", prompt: "Which one?", choices: ["lǎoniánrén", "mǎi huángguā", "shǐxuéjiā"], correct: "lǎoniánrén" },
  { audio: "表演家", pinyin: "biǎoyǎnjiā", meaning: "performer", prompt: "Which one?", choices: ["biǎoyǎnjiā", "lǎonián bìng", "xǐ báicài"], correct: "biǎoyǎnjiā" },
  { audio: "小说家", pinyin: "xiǎoshuōjiā", meaning: "novelist", prompt: "Which one?", choices: ["mǎi qiānbǐ", "xiǎoshuōjiā", "zǒng jīnglǐ"], correct: "xiǎoshuōjiā" },
  { audio: "老年组", pinyin: "lǎonián zǔ", meaning: "senior group", prompt: "Which one?", choices: ["dǎ tàijí", "hǎo wèntí", "lǎonián zǔ"], correct: "lǎonián zǔ" },
  { audio: "好朋友", pinyin: "hǎo péngyou", meaning: "good friend", prompt: "Which one?", choices: ["hǎo péngyou", "zhǎo yínháng", "dǎ chángtú"], correct: "hǎo péngyou" }
];

function Pron() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 1 · Lesson 14 · Pronunciation"
      title="Pronunciation — Pick the word"
      subtitle="Listen and pick which of the three similar-sound words you hear."
      items={ITEMS}
      backTo="/hsk1/lesson14/reading3"
      backLabel="Reading Part 3"
      nextTo="/hsk1/lesson14"
      nextLabel="Back to Lesson 14"
      choicesLabel="Which word did you hear?"
    />
  );
}
