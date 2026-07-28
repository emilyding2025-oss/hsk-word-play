import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk2/lesson1/pronunciation2")({
  component: Pron2,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 1 · Pronunciation Part 2 — Stress practice" },
      { name: "description", content: "Listen to word stress and read aloud with the audio (16 words)." },
    ],
  }),
});

// Q2 (1–16): listen and read after the recording, paying attention to word stress.
const ITEMS: DrillItem[] = [
  { pinyin: "hǎochī",    audio: "好吃",   meaning: "delicious" },
  { pinyin: "lǎoshi",    audio: "老实",   meaning: "honest" },
  { pinyin: "xiǎojiě",   audio: "小姐",   meaning: "miss / young lady" },
  { pinyin: "xiānsheng", audio: "先生",   meaning: "mister / sir" },
  { pinyin: "měi tiān",  audio: "每天",   meaning: "every day" },
  { pinyin: "qiánbian",  audio: "前边",   meaning: "in front" },
  { pinyin: "kěnéng",    audio: "可能",   meaning: "maybe / possible" },
  { pinyin: "yǒuyòng",   audio: "有用",   meaning: "useful" },
  { pinyin: "jīnyú",     audio: "金鱼",   meaning: "goldfish" },
  { pinyin: "jìngyù",    audio: "境遇",   meaning: "circumstances" },
  { pinyin: "lìsuo",     audio: "利索",   meaning: "nimble / neat" },
  { pinyin: "sīsuǒ",     audio: "思索",   meaning: "to ponder" },
  { pinyin: "dàmén",     audio: "大门",   meaning: "main gate / front door" },
  { pinyin: "dǎban",     audio: "打扮",   meaning: "to dress up" },
  { pinyin: "yìbān",     audio: "一般",   meaning: "general / ordinary" },
  { pinyin: "máfan",     audio: "麻烦",   meaning: "trouble / troublesome" },
];

function Pron2() {
  return (
    <PronunciationDrill
      crumb="HSK 2 · Lesson 1 · Pronunciation"
      backLabel="Lesson 1"
      title="Part 2 — Stress practice"
      subtitle="Listen to each word and repeat after the recording. Pay attention to where the stress falls."
      items={ITEMS}
      backTo="/hsk2/lesson1"
      nextTo="/hsk2/lesson1"
      nextLabel="Back to Lesson 1"
    />
  );
}
