import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk1/lesson11/reading3")({
  component: Reading3,
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 11 · Reading Part 3 — Fill in the blank" },
      { name: "description", content: "HSK 1 Lesson 11 reading Part 3: pick the right word to complete each sentence." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "点", pinyin: "diǎn", english: "o'clock" },
  { key: "B", chinese: "分", pinyin: "fēn", english: "minute" },
  { key: "C", chinese: "时候", pinyin: "shíhou", english: "time / when" },
  { key: "D", chinese: "名字", pinyin: "míngzi", english: "name" },
  { key: "E", chinese: "前", pinyin: "qián", english: "before / in front" },
  { key: "F", chinese: "住", pinyin: "zhù", english: "to stay / live" },
];

const QUESTIONS = [
  {
    n: 26,
    before: "我在王方家(",
    after: ")一个星期，星期六回家。",
    fullChinese: "我在王方家住一个星期，星期六回家。",
    fullPinyin: "Wǒ zài Wáng Fāng jiā zhù yí ge xīngqī, xīngqī liù huí jiā.",
    english: "I'm staying at Wang Fang's house for a week and going home on Saturday.",
    answer: "F",
  },
  {
    n: 27,
    before: "你什么(",
    after: ")有时间？我们去看电影。",
    fullChinese: "你什么时候有时间？我们去看电影。",
    fullPinyin: "Nǐ shénme shíhou yǒu shíjiān? Wǒmen qù kàn diànyǐng.",
    english: "When do you have time? Let's go see a movie.",
    answer: "C",
  },
  {
    n: 28,
    before: "现在中午十二(",
    after: ")，你去吃饭吗？",
    fullChinese: "现在中午十二点，你去吃饭吗？",
    fullPinyin: "Xiànzài zhōngwǔ shí'èr diǎn, nǐ qù chī fàn ma?",
    english: "It's twelve noon now — are you going to eat?",
    answer: "A",
  },
  {
    n: 29,
    before: "我现在工作，十二点十(",
    after: ")去吃饭。",
    fullChinese: "我现在工作，十二点十分去吃饭。",
    fullPinyin: "Wǒ xiànzài gōngzuò, shí'èr diǎn shí fēn qù chī fàn.",
    english: "I'm working now — I'll go eat at 12:10.",
    answer: "B",
  },
  {
    n: 30,
    before: "我八点(",
    after: ")在家。",
    fullChinese: "我八点前在家。",
    fullPinyin: "Wǒ bā diǎn qián zài jiā.",
    english: "I'm at home before 8 o'clock.",
    answer: "E",
  },
];

function Reading3() {
  return (
    <FillInQuiz
      routeId="reading3"
      crumb="HSK 1 · Lesson 11 · Reading"
      title="Part 3 — Fill in the blank"
      intro="Choose the word that best completes each sentence. (Example: 你叫什么(名字)? → D)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk1/lesson11"
      backLabel="Lesson 11"
      nextTo="/hsk1/lesson11/pronunciation1"
      nextLabel="Pronunciation Part 1"
    />
  );
}
