import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson4/pronunciation2")({
  component: () => (
    <ListenChoiceQuiz
      title="Pronunciation · Part 2"
      subtitle="Listen to each word and pick the correct tone for 一. Rule: 一 → yì before 1st/2nd/3rd tones, 一 → yí before a 4th tone."
      items={ITEMS}
      crumb="HSK 1 · Lesson 4 · Pronunciation"
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4"
      nextLabel="Back to Lesson 4"
      choicesLabel="Pick the tone mark for 一"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Pronunciation Part 2 — Tone of 一" }, { name: "description", content: "HSK 1 Lesson 4 pronunciation Part 2: pick the correct tone for 一 in each word." }] }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "一天", pinyin: "yì tiān",  meaning: "one day",   prompt: "一 天", choices: ["yī tiān", "yì tiān", "yí tiān"], correct: "yì tiān" },
  { audio: "一年", pinyin: "yì nián",  meaning: "one year",  prompt: "一 年", choices: ["yī nián", "yì nián", "yí nián"], correct: "yì nián" },
  { audio: "一本", pinyin: "yì běn",   meaning: "one (book)", prompt: "一 本", choices: ["yī běn", "yì běn", "yí běn"],   correct: "yì běn" },
  { audio: "一位", pinyin: "yí wèi",   meaning: "one (person, polite)", prompt: "一 位", choices: ["yī wèi", "yì wèi", "yí wèi"], correct: "yí wèi" },
  { audio: "一张", pinyin: "yì zhāng", meaning: "one (flat)", prompt: "一 张", choices: ["yī zhāng", "yì zhāng", "yí zhāng"], correct: "yì zhāng" },
  { audio: "一瓶", pinyin: "yì píng",  meaning: "one bottle", prompt: "一 瓶", choices: ["yī píng", "yì píng", "yí píng"], correct: "yì píng" },
  { audio: "一碗", pinyin: "yì wǎn",   meaning: "one bowl",   prompt: "一 碗", choices: ["yī wǎn", "yì wǎn", "yí wǎn"],   correct: "yì wǎn" },
  { audio: "一下", pinyin: "yí xià",   meaning: "briefly / a bit", prompt: "一 下", choices: ["yī xià", "yì xià", "yí xià"], correct: "yí xià" },
];
