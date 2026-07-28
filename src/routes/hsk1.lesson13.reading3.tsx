import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson13/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 13 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 13 reading Part 3: fill in the blank." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "在", pinyin: "zài", english: "at / in (ongoing)" },
  { key: "B", chinese: "做", pinyin: "zuò", english: "to do / make" },
  { key: "C", chinese: "呢", pinyin: "ne", english: "particle (ongoing action)" },
  { key: "D", chinese: "看", pinyin: "kàn", english: "to watch / look" },
  { key: "E", chinese: "吃", pinyin: "chī", english: "to eat" },
  { key: "F", chinese: "学习", pinyin: "xuéxí", english: "to study" },
  { key: "G", chinese: "电话", pinyin: "diànhuà", english: "phone" },
  { key: "H", chinese: "工作", pinyin: "gōngzuò", english: "to work" },
  { key: "I", chinese: "写", pinyin: "xiě", english: "to write" },
  { key: "J", chinese: "现在", pinyin: "xiànzài", english: "now" },
  { key: "K", chinese: "睡觉", pinyin: "shuì jiào", english: "to sleep" },
];

const QUESTIONS = [
  {
    n: 26,
    before: "他(",
    after: ")学习做中国菜呢。",
    fullChinese: "他在学习做中国菜呢。",
    fullPinyin: "Tā zài xuéxí zuò Zhōngguó cài ne.",
    english: "He is learning to cook Chinese food.",
    answer: "A",
  },
  {
    n: 27,
    before: "你在做什么(",
    after: ")？",
    fullChinese: "你在做什么呢？",
    fullPinyin: "Nǐ zài zuò shénme ne?",
    english: "What are you doing?",
    answer: "C",
  },
  {
    n: 28,
    before: "我很喜欢(",
    after: ")中国菜。",
    fullChinese: "我很喜欢做中国菜。",
    fullPinyin: "Wǒ hěn xǐhuan zuò Zhōngguó cài.",
    english: "I really like cooking Chinese food.",
    answer: "B",
  },
  {
    n: 29,
    before: "我在(",
    after: ")呢，不想去打球。",
    fullChinese: "我在学习呢，不想去打球。",
    fullPinyin: "Wǒ zài xuéxí ne, bù xiǎng qù dǎ qiú.",
    english: "I'm studying; I don't want to go play ball.",
    answer: "F",
  },
  {
    n: 30,
    before: "你(",
    after: ")饭了吗？",
    fullChinese: "你吃饭了吗？",
    fullPinyin: "Nǐ chī fàn le ma?",
    english: "Have you eaten?",
    answer: "E",
  },
  {
    n: 31,
    before: "他在(",
    after: ")汉字。",
    fullChinese: "他在写汉字。",
    fullPinyin: "Tā zài xiě Hànzì.",
    english: "He is writing Chinese characters.",
    answer: "I",
  },
  {
    n: 32,
    before: "你(",
    after: ")在做什么？",
    fullChinese: "你现在在做什么？",
    fullPinyin: "Nǐ xiànzài zài zuò shénme?",
    english: "What are you doing now?",
    answer: "J",
  },
  {
    n: 33,
    before: "这是我的(",
    after: ")号码。",
    fullChinese: "这是我的电话号码。",
    fullPinyin: "Zhè shì wǒ de diànhuà hàomǎ.",
    english: "This is my phone number.",
    answer: "G",
  },
  {
    n: 34,
    before: "他在(",
    after: ")呢，别打扰他。",
    fullChinese: "他在工作呢，别打扰他。",
    fullPinyin: "Tā zài gōngzuò ne, bié dǎrǎo tā.",
    english: "He's working; don't disturb him.",
    answer: "H",
  },
  {
    n: 35,
    before: "他在(",
    after: ")呢，小声点。",
    fullChinese: "他在睡觉呢，小声点。",
    fullPinyin: "Tā zài shuì jiào ne, xiǎo shēng diǎn.",
    english: "He's sleeping; keep your voice down.",
    answer: "K",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 13 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence."
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson13"
      backLabel="Lesson 13"
      nextTo="/hsk1/lesson13/pronunciation1"
      nextLabel="Pronunciation"
    />
  );
}
