import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk1/lesson2/pronunciation2")({
  component: Part2,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 · Part 2 — Read disyllables" },
      { name: "description", content: "Listen and repeat disyllabic pinyin words for HSK 1 Lesson 2." },
    ],
  }),
});

const ITEMS: DrillItem[] = [
  { pinyin: "rènzhēn", audio: "认真", meaning: "serious / earnest" },
  { pinyin: "rúguǒ", audio: "如果", meaning: "if" },
  { pinyin: "xǐ zǎo", audio: "洗澡", meaning: "to take a bath" },
  { pinyin: "zhàopiàn", audio: "照片", meaning: "photograph" },
  { pinyin: "cídiǎn", audio: "词典", meaning: "dictionary" },
  { pinyin: "yǐqián", audio: "以前", meaning: "before / previously" },
  { pinyin: "yǐhòu", audio: "以后", meaning: "after / afterwards" },
  { pinyin: "yǐnliào", audio: "饮料", meaning: "beverage" },
  { pinyin: "zháojí", audio: "着急", meaning: "anxious" },
  { pinyin: "huǒchē", audio: "火车", meaning: "train" },
  { pinyin: "zìjǐ", audio: "自己", meaning: "self" },
  { pinyin: "yǎnjìng", audio: "眼镜", meaning: "glasses" },
  { pinyin: "tóngxué", audio: "同学", meaning: "classmate" },
  { pinyin: "tóngshì", audio: "同事", meaning: "colleague" },
  { pinyin: "tóngyì", audio: "同意", meaning: "to agree" },
  { pinyin: "tūrán", audio: "突然", meaning: "suddenly" },
  { pinyin: "yìsi", audio: "意思", meaning: "meaning" },
  { pinyin: "zhàngfu", audio: "丈夫", meaning: "husband" },
  { pinyin: "tóufa", audio: "头发", meaning: "hair" },
  { pinyin: "shìqing", audio: "事情", meaning: "matter / thing" },
];

function Part2() {
  return (
    <PronunciationDrill
      title="Part 2 — Read the disyllables"
      subtitle="Listen and read each two-syllable word aloud."
      items={ITEMS}
      backTo="/hsk1/lesson2"
      nextTo="/hsk1/lesson2/match-words"
      nextLabel="Next: Part 3 match words"
    />
  );
}
