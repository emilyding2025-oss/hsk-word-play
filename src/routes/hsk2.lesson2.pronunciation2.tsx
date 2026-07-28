import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk2/lesson2/pronunciation2")({
  component: Pron2,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 2 · Pronunciation Part 2 — Stress practice" },
      { name: "description", content: "Listen to word stress and read aloud with the audio (16 words)." },
    ],
  }),
});

// Q2 (1–16): listen and read after the recording, paying attention to word stress.
const ITEMS: DrillItem[] = [
  { pinyin: "túshūguǎn",   audio: "图书馆", meaning: "library" },
  { pinyin: "wàijiāoguān", audio: "外交官", meaning: "diplomat" },
  { pinyin: "Shìjièbēi",   audio: "世界杯", meaning: "World Cup" },
  { pinyin: "tíngchēfèi",  audio: "停车费", meaning: "parking fee" },
  { pinyin: "wǒ de ne",    audio: "我的呢", meaning: "where's mine?" },
  { pinyin: "fán zhe ne",  audio: "烦着呢", meaning: "(I'm) annoyed" },
  { pinyin: "è de huang",  audio: "饿得慌", meaning: "starving" },
  { pinyin: "dǔ de huang", audio: "堵得慌", meaning: "stuffy / stifled" },
  { pinyin: "fúwùyuán",    audio: "服务员", meaning: "waiter / attendant" },
  { pinyin: "bàngōngshì",  audio: "办公室", meaning: "office" },
  { pinyin: "bówùguǎn",    audio: "博物馆", meaning: "museum" },
  { pinyin: "bīngqílín",   audio: "冰淇淋", meaning: "ice cream" },
  { pinyin: "yǒu dàolǐ",   audio: "有道理", meaning: "makes sense" },
  { pinyin: "hǎo péngyou", audio: "好朋友", meaning: "good friend" },
  { pinyin: "xiǎo háizi",  audio: "小孩子", meaning: "child" },
  { pinyin: "hǎo dōngxi",  audio: "好东西", meaning: "good thing" },
];

function Pron2() {
  return (
    <PronunciationDrill
      crumb="HSK 2 · Lesson 2 · Pronunciation"
      backLabel="Lesson 2"
      title="Part 2 — Stress practice"
      subtitle="Listen to each word and repeat after the recording. Pay attention to where the stress falls."
      items={ITEMS}
      backTo="/hsk2/lesson2"
      nextTo="/hsk2/lesson2"
      nextLabel="Back to Lesson 2"
    />
  );
}
