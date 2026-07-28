import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk1/lesson7/pronunciation1")({
  component: Pron,
  head: () => ({ meta: [
    { title: "HSK 1 Lesson 7 · Pronunciation — Read after the audio" },
    { name: "description", content: "HSK 1 Lesson 7 pronunciation: single words and similar-sound pairs." },
  ]}),
});

const ITEMS: DrillItem[] = [
  { pinyin: "shítáng", audio: "食堂", meaning: "cafeteria" },
  { pinyin: "chángcháng", audio: "常常", meaning: "often" },
  { pinyin: "niánqīng", audio: "年轻", meaning: "young" },
  { pinyin: "míngnián", audio: "明年", meaning: "next year" },
  { pinyin: "héshì", audio: "合适", meaning: "suitable" },
  { pinyin: "ménkǒu", audio: "门口", meaning: "doorway" },
  { pinyin: "érqiě", audio: "而且", meaning: "moreover" },
  { pinyin: "quánmiàn", audio: "全面", meaning: "comprehensive" },
  { pinyin: "fáng mén", audio: "房门", meaning: "room door" },
  { pinyin: "fángjiān", audio: "房间", meaning: "room" },
  { pinyin: "píxié", audio: "皮鞋", meaning: "leather shoes" },
  { pinyin: "píjiǔ", audio: "啤酒", meaning: "beer" },
  { pinyin: "shíhou", audio: "时候", meaning: "time (moment)" },
  { pinyin: "shíjiān", audio: "时间", meaning: "time (duration)" },
  { pinyin: "huí jiā", audio: "回家", meaning: "go home" },
  { pinyin: "huí guó", audio: "回国", meaning: "return to country" },
  { pinyin: "jié hūn", audio: "结婚", meaning: "to marry" },
  { pinyin: "jiéshù", audio: "结束", meaning: "to end" },
  { pinyin: "líkāi", audio: "离开", meaning: "to leave" },
  { pinyin: "yí cì", audio: "一次", meaning: "once" },
  { pinyin: "qíngxù", audio: "情绪", meaning: "mood" },
  { pinyin: "chénggōng", audio: "成功", meaning: "success" },
  { pinyin: "juédìng", audio: "决定", meaning: "to decide" },
  { pinyin: "liúlǎn", audio: "浏览", meaning: "to browse" }
];

function Pron() {
  return (
    <PronunciationDrill
      crumb="HSK 1 · Lesson 7 · Pronunciation"
      backLabel="Lesson 7"
      title="Pronunciation — Read after the audio"
      subtitle="Play each recording and repeat aloud. The first 8 are single words; the rest are similar-sound pairs."
      items={ITEMS}
      backTo="/hsk1/lesson7"
      nextTo="/hsk1/lesson7"
      nextLabel="Back to Lesson 7"
    />
  );
}
