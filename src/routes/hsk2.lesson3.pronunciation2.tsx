import { createFileRoute } from "@tanstack/react-router";
import { PronunciationDrill, type DrillItem } from "@/lib/pronunciation-drill";

export const Route = createFileRoute("/hsk2/lesson3/pronunciation2")({
  component: Pron2,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 3 · Pronunciation Part 2 — Stress practice" },
      { name: "description", content: "Listen to word stress and read aloud with the audio (8 reduplicated words)." },
    ],
  }),
});

// Q2 (1–8): listen and read after the recording, paying attention to word stress.
const ITEMS: DrillItem[] = [
  { pinyin: "shūshufufu",     audio: "舒舒服服", meaning: "very comfortable" },
  { pinyin: "píngpíng ān'ān", audio: "平平安安", meaning: "safe and sound" },
  { pinyin: "tòngtongkuàikuài", audio: "痛痛快快", meaning: "to one's heart's content" },
  { pinyin: "liàngliàng tāngtāng", audio: "亮亮堂堂", meaning: "bright and clear" },
  { pinyin: "húlihútú",       audio: "糊里糊涂", meaning: "muddled / confused" },
  { pinyin: "gāngān jìngjìng", audio: "干干净净", meaning: "very clean" },
  { pinyin: "hēigulōngdōng",  audio: "黑咕隆咚", meaning: "pitch dark" },
  { pinyin: "jījigūgū",       audio: "唧唧咕咕", meaning: "whispering / muttering" },
];

function Pron2() {
  return (
    <PronunciationDrill
      crumb="HSK 2 · Lesson 3 · Pronunciation"
      backLabel="Lesson 3"
      title="Part 2 — Stress practice"
      subtitle="Listen to each reduplicated phrase and repeat after the recording. Pay attention to where the stress falls."
      items={ITEMS}
      backTo="/hsk2/lesson3"
      nextTo="/hsk2/lesson3"
      nextLabel="Back to Lesson 3"
    />
  );
}
