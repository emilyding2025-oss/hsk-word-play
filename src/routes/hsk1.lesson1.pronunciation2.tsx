import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk1/lesson1/pronunciation2")({
  component: Part2,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 1 · Part 2 — Read disyllables" },
      { name: "description", content: "Listen and repeat disyllabic pinyin words: xiàwǔ, tèbié, kuàilè, and more." },
    ],
  }),
});

const ITEMS: DrillItem[] = [
  { pinyin: "xià yǔ", audio: "下雨", meaning: "to rain" },
  { pinyin: "xiàwǔ", audio: "下午", meaning: "afternoon" },
  { pinyin: "tèbié", audio: "特别", meaning: "special" },
  { pinyin: "dì yī", audio: "第一", meaning: "first" },
  { pinyin: "yěxǔ", audio: "也许", meaning: "perhaps" },
  { pinyin: "pǎo bù", audio: "跑步", meaning: "to run" },
  { pinyin: "huídá", audio: "回答", meaning: "to answer" },
  { pinyin: "tiào wǔ", audio: "跳舞", meaning: "to dance" },
  { pinyin: "yìqǐ", audio: "一起", meaning: "together" },
  { pinyin: "kuàilè", audio: "快乐", meaning: "happy" },
  { pinyin: "qítā", audio: "其他", meaning: "other" },
  { pinyin: "biǎodá", audio: "表达", meaning: "to express" },
  { pinyin: "lǐwù", audio: "礼物", meaning: "gift" },
  { pinyin: "jīhuì", audio: "机会", meaning: "opportunity" },
  { pinyin: "líkāi", audio: "离开", meaning: "to leave" },
  { pinyin: "fùxí", audio: "复习", meaning: "to review" },
  { pinyin: "dìtú", audio: "地图", meaning: "map" },
  { pinyin: "dìtiě", audio: "地铁", meaning: "subway" },
  { pinyin: "àihào", audio: "爱好", meaning: "hobby" },
  { pinyin: "jiēdào", audio: "街道", meaning: "street" },
];

function Part2() {
  return (
    <PronunciationDrill
      title="Part 2 — Read the disyllables"
      subtitle="Listen and read each two-syllable word aloud."
      items={ITEMS}
      backTo="/hsk1/lesson1"
      nextTo="/hsk1/lesson1/match-words"
      nextLabel="Next: Part 3 match words"
    />
  );
}
