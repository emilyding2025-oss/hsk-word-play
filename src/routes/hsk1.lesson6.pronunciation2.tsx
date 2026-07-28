import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson6/pronunciation2")({
  component: () => (
    <ListenChoiceQuiz
      title="Pronunciation · Part 2 — Which word did you hear?"
      subtitle="Listen to one word from each pair and choose the one you heard. Focus on -n vs -ng and other close finals."
      items={ITEMS}
      crumb="HSK 1 · Lesson 6 · Pronunciation"
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6"
      nextLabel="Back to Lesson 6"
      choicesLabel="Pick the word you heard"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Pronunciation Part 2" }, { name: "description", content: "HSK 1 Lesson 6 pronunciation Part 2: pick the disyllabic word you heard." }] }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "申请", pinyin: "shēnqǐng", meaning: "to apply",       prompt: "Pair 1", choices: ["申请", "生病"], correct: "申请" },
  { audio: "生日", pinyin: "shēngrì",  meaning: "birthday",       prompt: "Pair 2", choices: ["身体", "生日"], correct: "生日" },
  { audio: "交流", pinyin: "jiāoliú",  meaning: "to communicate", prompt: "Pair 3", choices: ["交流", "郊游"], correct: "交流" },
  { audio: "飞机", pinyin: "fēijī",    meaning: "airplane",       prompt: "Pair 4", choices: ["非常", "飞机"], correct: "飞机" },
  { audio: "抽烟", pinyin: "chōuyān",  meaning: "to smoke",       prompt: "Pair 5", choices: ["抽烟", "抽屉"], correct: "抽烟" },
  { audio: "方便", pinyin: "fāngbiàn", meaning: "convenient",     prompt: "Pair 6", choices: ["分钟", "方便"], correct: "方便" },
  { audio: "安静", pinyin: "ānjìng",   meaning: "quiet",          prompt: "Pair 7", choices: ["超市", "安静"], correct: "安静" },
  { audio: "干净", pinyin: "gānjìng",  meaning: "clean",          prompt: "Pair 8", choices: ["刚才", "干净"], correct: "干净" },
];
