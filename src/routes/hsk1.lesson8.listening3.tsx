import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson8/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 8 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson8"
      backLabel="Lesson 8"
      nextTo="/hsk1/lesson8/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 8 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 8 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "M", text: "明天他想去商店买一个杯子。" }],
    question: "他想买什么？",
    transcript: "明天他想去商店买一个杯子。 问：他想买什么？",
    pinyin: "",
    english: "Tomorrow he wants to go to the store to buy a cup. — What does he want to buy?",
    options: [
      { label: "A", chinese: "书", pinyin: "shū" },
      { label: "B", chinese: "茶", pinyin: "chá" },
      { label: "C", chinese: "杯子", pinyin: "bēizi" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "F", text: "我想喝茶。你呢？" }],
    question: "她想喝什么？",
    transcript: "我想喝茶。你呢？ 问：她想喝什么？",
    pinyin: "",
    english: "I want to drink tea. And you? — What does she want to drink?",
    options: [
      { label: "A", chinese: "茶", pinyin: "chá" },
      { label: "B", chinese: "水", pinyin: "shuǐ" },
      { label: "C", chinese: "咖啡", pinyin: "kāfēi" }
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "大卫今天下午去中国朋友家喝茶。" }],
    question: "大卫今天下午去哪儿？",
    transcript: "大卫今天下午去中国朋友家喝茶。 问：大卫今天下午去哪儿？",
    pinyin: "",
    english: "David is going to his Chinese friend's home to drink tea this afternoon. — Where is David going?",
    options: [
      { label: "A", chinese: "学校", pinyin: "xuéxiào" },
      { label: "B", chinese: "商店", pinyin: "shāngdiàn" },
      { label: "C", chinese: "中国朋友家", pinyin: "Zhōngguó péngyou jiā" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "这个菜38块，那个菜49块。" }],
    question: "那个菜多少钱？",
    transcript: "这个菜38块，那个菜49块。 问：那个菜多少钱？",
    pinyin: "",
    english: "This dish is 38 kuai; that dish is 49 kuai. — How much is that dish?",
    options: [
      { label: "A", chinese: "38块", pinyin: "sānshíbā kuài" },
      { label: "B", chinese: "39块", pinyin: "sānshíjiǔ kuài" },
      { label: "C", chinese: "49块", pinyin: "sìshíjiǔ kuài" }
    ],
    correct: "C",
  }
];
