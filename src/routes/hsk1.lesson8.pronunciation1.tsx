import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk1/lesson8/pronunciation1")({
  component: Pron,
  head: () => ({ meta: [
    { title: "HSK 1 Lesson 8 · Pronunciation — Read after the audio" },
    { name: "description", content: "HSK 1 Lesson 8 pronunciation: single words and similar-sound pairs." },
  ]}),
});

const ITEMS: DrillItem[] = [
  { pinyin: "yǔyán", audio: "语言", meaning: "language" },
  { pinyin: "guǎngbō", audio: "广播", meaning: "broadcast" },
  { pinyin: "shuǐpíng", audio: "水平", meaning: "level" },
  { pinyin: "yǒumíng", audio: "有名", meaning: "famous" },
  { pinyin: "dǎsǎo", audio: "打扫", meaning: "to clean" },
  { pinyin: "xǐhào", audio: "喜好", meaning: "hobby / like" },
  { pinyin: "kǎoshì", audio: "考试", meaning: "exam" },
  { pinyin: "yǔnxǔ", audio: "允许", meaning: "to allow" },
  { pinyin: "xiǎoxīn", audio: "小心", meaning: "careful" },
  { pinyin: "xiǎo míng", audio: "小名", meaning: "nickname" },
  { pinyin: "zǒngzhī", audio: "总之", meaning: "in short" },
  { pinyin: "zhǔnshí", audio: "准时", meaning: "on time" },
  { pinyin: "jǔxíng", audio: "举行", meaning: "to hold (event)" },
  { pinyin: "lǚxíng", audio: "旅行", meaning: "to travel" },
  { pinyin: "xiǎoshí", audio: "小时", meaning: "hour" },
  { pinyin: "shǒuzhǐ", audio: "手指", meaning: "finger" },
  { pinyin: "xuǎnzé", audio: "选择", meaning: "to choose" },
  { pinyin: "xǐ zǎo", audio: "洗澡", meaning: "to bathe" },
  { pinyin: "pǎo bù", audio: "跑步", meaning: "to run" },
  { pinyin: "zǒngshì", audio: "总是", meaning: "always" },
  { pinyin: "yěxǔ", audio: "也许", meaning: "maybe" },
  { pinyin: "gǎnmào", audio: "感冒", meaning: "to catch a cold" },
  { pinyin: "bǐjiào", audio: "比较", meaning: "to compare" },
  { pinyin: "bǐsài", audio: "比赛", meaning: "match / competition" }
];

function Pron() {
  return (
    <PronunciationDrill
      crumb="HSK 1 · Lesson 8 · Pronunciation"
      title="Pronunciation — Read after the audio"
      subtitle="Play each recording and repeat aloud. The first 8 are single words; the rest are similar-sound pairs."
      items={ITEMS}
      backTo="/hsk1/lesson8/reading3"
      backLabel="Reading Part 3"
      nextTo="/hsk1/lesson8"
      nextLabel="Back to Lesson 8"
    />
  );
}
