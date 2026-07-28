import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk1/lesson2/pronunciation1")({
  component: Part1,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 · Part 1 — Read monosyllables" },
      { name: "description", content: "Listen and repeat monosyllabic pinyin drills for HSK 1 Lesson 2." },
    ],
  }),
});

const ITEMS: DrillItem[] = [
  { pinyin: "zhī", audio: "知", meaning: "to know" },
  { pinyin: "zhí", audio: "直", meaning: "straight" },
  { pinyin: "zhǐ", audio: "只", meaning: "only" },
  { pinyin: "zhì", audio: "至", meaning: "to arrive" },
  { pinyin: "zān", audio: "簪", meaning: "hairpin" },
  { pinyin: "zán", audio: "咱", meaning: "we (inclusive)" },
  { pinyin: "zǎn", audio: "攒", meaning: "to save up" },
  { pinyin: "zàn", audio: "赞", meaning: "to praise" },
  { pinyin: "chuāng", audio: "窗", meaning: "window" },
  { pinyin: "chuáng", audio: "床", meaning: "bed" },
  { pinyin: "chuǎng", audio: "闯", meaning: "to rush" },
  { pinyin: "chuàng", audio: "创", meaning: "to create" },
  { pinyin: "xuān", audio: "宣", meaning: "to declare" },
  { pinyin: "xuán", audio: "悬", meaning: "to hang" },
  { pinyin: "xuǎn", audio: "选", meaning: "to choose" },
  { pinyin: "xuàn", audio: "炫", meaning: "to dazzle" },
  { pinyin: "xiāng", audio: "香", meaning: "fragrant" },
  { pinyin: "xiáng", audio: "详", meaning: "detailed" },
  { pinyin: "xiǎng", audio: "想", meaning: "to want / think" },
  { pinyin: "xiàng", audio: "向", meaning: "toward" },
  { pinyin: "yīng", audio: "英", meaning: "brave / England" },
  { pinyin: "yíng", audio: "赢", meaning: "to win" },
  { pinyin: "yǐng", audio: "影", meaning: "shadow" },
  { pinyin: "yìng", audio: "硬", meaning: "hard" },
  { pinyin: "shēn", audio: "身", meaning: "body" },
  { pinyin: "shén", audio: "神", meaning: "spirit" },
  { pinyin: "shěn", audio: "沈", meaning: "surname Shen" },
  { pinyin: "shèn", audio: "肾", meaning: "kidney" },
  { pinyin: "rāng", audio: "嚷", meaning: "to shout (colloquial)" },
  { pinyin: "ráng", audio: "瓤", meaning: "pulp" },
  { pinyin: "rǎng", audio: "壤", meaning: "soil" },
  { pinyin: "ràng", audio: "让", meaning: "to let / yield" },
];

function Part1() {
  return (
    <PronunciationDrill
      title="Part 1 — Read the monosyllables"
      subtitle="Listen to each syllable and read it aloud. Focus on retroflex zh / ch / sh and the four tones."
      items={ITEMS}
      backTo="/hsk1/lesson2"
      nextTo="/hsk1/lesson2/pronunciation2"
      nextLabel="Next: Part 2 disyllables"
    />
  );
}
