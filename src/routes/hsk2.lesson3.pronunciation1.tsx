import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk2/lesson3/pronunciation1")({
  component: Pron1,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 3 · Pronunciation Part 1 — Stress in idioms" },
      { name: "description", content: "Listen to four-syllable phrases and notice the stressed syllable." },
    ],
  }),
});

// Q1 (1–8): listen and notice the stress position in each idiom / four-syllable phrase.
const ITEMS: DrillItem[] = [
  { pinyin: "diànzǐ yóujiàn",  audio: "电子邮件", meaning: "email" },
  { pinyin: "bàntú ér fèi",    audio: "半途而废", meaning: "to give up halfway" },
  { pinyin: "bódà jīngshēn",   audio: "博大精深", meaning: "vast and profound" },
  { pinyin: "jiéjìn quánlì",   audio: "竭尽全力", meaning: "to spare no effort" },
  { pinyin: "huà shé tiān zú", audio: "画蛇添足", meaning: "to overdo it (draw feet on a snake)" },
  { pinyin: "bǎojīng cāngsāng", audio: "饱经沧桑", meaning: "to have seen much of life" },
  { pinyin: "bá miáo zhù zhǎng", audio: "拔苗助长", meaning: "to spoil things through excessive haste" },
  { pinyin: "kǎnkǎn ér tán",   audio: "侃侃而谈", meaning: "to speak with confidence" },
];

function Pron1() {
  return (
    <PronunciationDrill
      crumb="HSK 2 · Lesson 3 · Pronunciation"
      backLabel="Lesson 3"
      title="Part 1 — Stress in idioms"
      subtitle="Listen to each four-syllable phrase and notice which syllable is stressed."
      items={ITEMS}
      backTo="/hsk2/lesson3"
      nextTo="/hsk2/lesson3/pronunciation2"
      nextLabel="Pronunciation Part 2"
    />
  );
}
