import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson12/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 12 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson12"
      backLabel="Lesson 12"
      nextTo="/hsk1/lesson12/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 12 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 12 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "F", text: "星期五天气很好，星期六会下雨。" }],
    question: "星期五天气怎么样？",
    transcript: "星期五天气很好，星期六会下雨。 问：星期五天气怎么样？",
    pinyin: "",
    english: "Friday's weather is nice; Saturday will rain. — How is Friday's weather?",
    options: [
      { label: "A", chinese: "很好", pinyin: "hěn hǎo" },
      { label: "B", chinese: "会下雨", pinyin: "huì xià yǔ" },
      { label: "C", chinese: "太热", pinyin: "tài rè" }
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "今天太冷了，我不想去了。" }],
    question: "今天天气怎么样？",
    transcript: "今天太冷了，我不想去了。 问：今天天气怎么样？",
    pinyin: "",
    english: "It's too cold today; I don't want to go. — How is today's weather?",
    options: [
      { label: "A", chinese: "不错", pinyin: "bú cuò" },
      { label: "B", chinese: "太冷", pinyin: "tài lěng" },
      { label: "C", chinese: "太热", pinyin: "tài rè" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "F", text: "明天上午不会下雨，下午会下雨。" }],
    question: "明天什么时候会下雨？",
    transcript: "明天上午不会下雨，下午会下雨。 问：明天什么时候会下雨？",
    pinyin: "",
    english: "It won't rain tomorrow morning; it will rain in the afternoon. — When will it rain tomorrow?",
    options: [
      { label: "A", chinese: "上午", pinyin: "shàngwǔ" },
      { label: "B", chinese: "晚上", pinyin: "wǎnshang" },
      { label: "C", chinese: "下午", pinyin: "xiàwǔ" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "王小姐八点前会来。" }],
    question: "王小姐什么时候会来？",
    transcript: "王小姐八点前会来。 问：王小姐什么时候会来？",
    pinyin: "",
    english: "Miss Wang will come before eight. — When will Miss Wang come?",
    options: [
      { label: "A", chinese: "八点后", pinyin: "bā diǎn hòu" },
      { label: "B", chinese: "八点前", pinyin: "bā diǎn qián" },
      { label: "C", chinese: "九点", pinyin: "jiǔ diǎn" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "F", text: "我爸爸这个星期身体不太好。" }],
    question: "他爸爸身体怎么样？",
    transcript: "我爸爸这个星期身体不太好。 问：他爸爸身体怎么样？",
    pinyin: "",
    english: "My dad's health hasn't been very good this week. — How is his dad's health?",
    options: [
      { label: "A", chinese: "很好", pinyin: "hěn hǎo" },
      { label: "B", chinese: "不太好", pinyin: "bú tài hǎo" },
      { label: "C", chinese: "不错", pinyin: "bú cuò" }
    ],
    correct: "B",
  }
];
