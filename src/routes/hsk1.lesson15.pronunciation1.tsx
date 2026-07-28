import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson15/pronunciation1")({
  component: Pron,
  head: () => ({ meta: [
    { title: "HSK 1 Lesson 15 · Pronunciation — Pick the word" },
    { name: "description", content: "HSK 1 Lesson 15 pronunciation: listen and choose which similar-sound word you hear." },
  ]}),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "不客气", pinyin: "bú kèqi", meaning: "you are welcome", prompt: "Which one?", choices: ["tàiyángxué", "jìshíqì", "bú kèqi"], correct: "bú kèqi" },
  { audio: "热气球", pinyin: "rèqìqiú", meaning: "hot-air balloon", prompt: "Which one?", choices: ["rèqìqiú", "jiànshēnfáng", "Màidāngláo"], correct: "rèqìqiú" },
  { audio: "电话卡", pinyin: "diànhuàkǎ", meaning: "phone card", prompt: "Which one?", choices: ["jìsuànjī", "diànhuàkǎ", "diànhuàjī"], correct: "diànhuàkǎ" },
  { audio: "看足球", pinyin: "kàn zúqiú", meaning: "watch soccer", prompt: "Which one?", choices: ["Tàiháng Shān", "kàn zúqiú", "chàng guógē"], correct: "kàn zúqiú" },
  { audio: "太极拳", pinyin: "tàijíquán", meaning: "tai chi", prompt: "Which one?", choices: ["tàijíquán", "Shàolínsì", "zuò yóuxì"], correct: "tàijíquán" }
];

function Pron() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 1 · Lesson 15 · Pronunciation"
      title="Pronunciation — Pick the word"
      subtitle="Listen and pick which of the three similar-sound words you hear."
      items={ITEMS}
      backTo="/hsk1/lesson15/reading3"
      backLabel="Reading Part 3"
      nextTo="/hsk1/lesson15"
      nextLabel="Back to Lesson 15"
      choicesLabel="Which word did you hear?"
    />
  );
}
