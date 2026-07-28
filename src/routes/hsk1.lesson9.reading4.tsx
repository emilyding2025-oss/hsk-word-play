import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson9/reading4")({
  component: Reading4,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 9 · Reading Part 4 — Fill in the blank (places)" },
      { name: "description", content: "HSK 1 Lesson 9 reading Part 4: pick the right place word to complete each sentence." },
    ],
  }),
});

const OPTIONS = [
  { key: "F", chinese: "家", pinyin: "jiā", english: "home / family" },
  { key: "G", chinese: "学校", pinyin: "xuéxiào", english: "school" },
  { key: "H", chinese: "医院", pinyin: "yīyuàn", english: "hospital" },
  { key: "I", chinese: "商店", pinyin: "shāngdiàn", english: "store / shop" },
];

const QUESTIONS = [
  {
    n: 27,
    before: "你",
    after: "有几口人？",
    fullChinese: "你家有几口人？",
    fullPinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
    english: "How many people are in your family?",
    answer: "F",
  },
  {
    n: 28,
    before: "我想去",
    after: "买一个杯子。",
    fullChinese: "我想去商店买一个杯子。",
    fullPinyin: "Wǒ xiǎng qù shāngdiàn mǎi yí ge bēizi.",
    english: "I want to go to the store to buy a cup.",
    answer: "I",
  },
  {
    n: 29,
    before: "明天下午我想去",
    after: "看书。",
    fullChinese: "明天下午我想去学校看书。",
    fullPinyin: "Míngtiān xiàwǔ wǒ xiǎng qù xuéxiào kàn shū.",
    english: "Tomorrow afternoon I want to go to school to read.",
    answer: "G",
  },
  {
    n: 30,
    before: "他爸爸是医生，在",
    after: "工作。",
    fullChinese: "他爸爸是医生，在医院工作。",
    fullPinyin: "Tā bàba shì yīshēng, zài yīyuàn gōngzuò.",
    english: "His dad is a doctor — he works at a hospital.",
    answer: "H",
  },
];

function Reading4() {
  return (
    <FillInQuiz
      routeId="reading4"
      crumb="HSK 1 · Lesson 9 · Reading"
      title="Part 4 — Fill in the blank"
      intro="Choose the place word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
    />
  );
}
