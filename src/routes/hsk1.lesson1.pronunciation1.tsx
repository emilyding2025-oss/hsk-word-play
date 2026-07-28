import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk1/lesson1/pronunciation1")({
  component: Part1,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 1 · Part 1 — Read monosyllables" },
      { name: "description", content: "Listen and repeat monosyllabic pinyin: initials, finals and all four tones." },
    ],
  }),
});

const ITEMS: DrillItem[] = [
  { pinyin: "mā", audio: "妈", meaning: "mom" },
  { pinyin: "má", audio: "麻", meaning: "hemp" },
  { pinyin: "mǎ", audio: "马", meaning: "horse" },
  { pinyin: "mà", audio: "骂", meaning: "to scold" },
  { pinyin: "xuē", audio: "靴", meaning: "boot" },
  { pinyin: "xué", audio: "学", meaning: "to study" },
  { pinyin: "xuě", audio: "雪", meaning: "snow" },
  { pinyin: "xuè", audio: "血", meaning: "blood" },
  { pinyin: "bā", audio: "八", meaning: "eight" },
  { pinyin: "bá", audio: "拔", meaning: "to pull out" },
  { pinyin: "bǎ", audio: "把", meaning: "to hold" },
  { pinyin: "bà", audio: "爸", meaning: "dad" },
  { pinyin: "tiāo", audio: "挑", meaning: "to pick" },
  { pinyin: "tiáo", audio: "条", meaning: "measure word (long thin)" },
  { pinyin: "tiǎo", audio: "挑", meaning: "to provoke" },
  { pinyin: "tiào", audio: "跳", meaning: "to jump" },
  { pinyin: "fēi", audio: "飞", meaning: "to fly" },
  { pinyin: "féi", audio: "肥", meaning: "fat" },
  { pinyin: "fěi", audio: "匪", meaning: "bandit" },
  { pinyin: "fèi", audio: "费", meaning: "fee" },
  { pinyin: "huō", audio: "豁", meaning: "opened up" },
  { pinyin: "huó", audio: "活", meaning: "alive" },
  { pinyin: "huǒ", audio: "火", meaning: "fire" },
  { pinyin: "huò", audio: "或", meaning: "or" },
  { pinyin: "qiē", audio: "切", meaning: "to cut" },
  { pinyin: "qié", audio: "茄", meaning: "eggplant" },
  { pinyin: "qiě", audio: "且", meaning: "and (also)" },
  { pinyin: "qiè", audio: "窃", meaning: "to steal" },
  { pinyin: "māo", audio: "猫", meaning: "cat" },
  { pinyin: "máo", audio: "毛", meaning: "fur" },
  { pinyin: "mǎo", audio: "卯", meaning: "mao (a stem)" },
  { pinyin: "mào", audio: "冒", meaning: "to emit" },
];

function Part1() {
  return (
    <PronunciationDrill
      title="Part 1 — Read the monosyllables"
      subtitle="Listen to each syllable and read it aloud. Pay attention to the tone."
      items={ITEMS}
      backTo="/hsk1/lesson1"
      nextTo="/hsk1/lesson1/pronunciation2"
      nextLabel="Next: Part 2 disyllables"
    />
  );
}
