import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson7/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 7 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson7"
      backLabel="Lesson 7"
      nextTo="/hsk1/lesson7/pronunciation1"
      nextLabel="Pronunciation"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 7 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 7 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "M", text: "明天是3月19号，星期三。" }],
    question: "明天星期几？",
    transcript: "明天是3月19号，星期三。 问：明天星期几？",
    pinyin: "",
    english: "Tomorrow is March 19th, Wednesday. — What day is tomorrow?",
    options: [
      { label: "A", chinese: "星期一", pinyin: "xīngqī yī" },
      { label: "B", chinese: "星期二", pinyin: "xīngqī èr" },
      { label: "C", chinese: "星期三", pinyin: "xīngqī sān" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "昨天是8月20号。" }],
    question: "今天是几月几号？",
    transcript: "昨天是8月20号。 问：今天是几月几号？",
    pinyin: "",
    english: "Yesterday was August 20th. — What's today's date?",
    options: [
      { label: "A", chinese: "8月19号", pinyin: "bā yuè shíjiǔ hào" },
      { label: "B", chinese: "8月20号", pinyin: "bā yuè èrshí hào" },
      { label: "C", chinese: "8月21号", pinyin: "bā yuè èrshíyī hào" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "F", text: "妈妈的生日是1月22号。" }],
    question: "妈妈的生日是几月几号？",
    transcript: "妈妈的生日是1月22号。 问：妈妈的生日是几月几号？",
    pinyin: "",
    english: "Mom's birthday is January 22nd. — What's the date of Mom's birthday?",
    options: [
      { label: "A", chinese: "1月22号", pinyin: "yī yuè èrshí'èr hào" },
      { label: "B", chinese: "1月12号", pinyin: "yī yuè shí'èr hào" },
      { label: "C", chinese: "2月22号", pinyin: "èr yuè èrshí'èr hào" }
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "我朋友会做中国菜，明天我去他家吃中国菜。" }],
    question: "明天我做什么？",
    transcript: "我朋友会做中国菜，明天我去他家吃中国菜。 问：明天我做什么？",
    pinyin: "",
    english: "My friend can cook Chinese food; tomorrow I'll go to his home to eat. — What will I do tomorrow?",
    options: [
      { label: "A", chinese: "去学校", pinyin: "qù xuéxiào" },
      { label: "B", chinese: "看书", pinyin: "kàn shū" },
      { label: "C", chinese: "去朋友家吃中国菜", pinyin: "qù péngyou jiā chī Zhōngguó cài" }
    ],
    correct: "C",
  }
];
