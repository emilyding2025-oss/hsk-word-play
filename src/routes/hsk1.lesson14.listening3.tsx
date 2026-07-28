import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson14/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 14 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson14"
      backLabel="Lesson 14"
      nextTo="/hsk1/lesson14/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 14 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 14 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "F", text: "我上午买了不少菜，中午做饭。" }],
    question: "她上午做什么了？",
    transcript: "我上午买了不少菜，中午做饭。 问：她上午做什么了？",
    pinyin: "",
    english: "This morning I bought a lot of groceries and cooked at noon. — What did she do this morning?",
    options: [
      { label: "A", chinese: "买菜", pinyin: "mǎi cài" },
      { label: "B", chinese: "做饭", pinyin: "zuò fàn" },
      { label: "C", chinese: "吃饭", pinyin: "chī fàn" }
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "这些衣服很漂亮，都是张小姐的。" }],
    question: "这些衣服都是谁的？",
    transcript: "这些衣服很漂亮，都是张小姐的。 问：这些衣服都是谁的？",
    pinyin: "",
    english: "These clothes are pretty; they all belong to Miss Zhang. — Whose clothes are they?",
    options: [
      { label: "A", chinese: "王小姐", pinyin: "Wáng xiǎojiě" },
      { label: "B", chinese: "张小姐", pinyin: "Zhāng xiǎojiě" },
      { label: "C", chinese: "李小姐", pinyin: "Lǐ xiǎojiě" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "F", text: "王老师去学校了，她三点后能回来。" }],
    question: "王老师什么时候能回来？",
    transcript: "王老师去学校了，她三点后能回来。 问：王老师什么时候能回来？",
    pinyin: "",
    english: "Teacher Wang went to school; she can come back after three. — When can Teacher Wang come back?",
    options: [
      { label: "A", chinese: "三点前", pinyin: "sān diǎn qián" },
      { label: "B", chinese: "三点", pinyin: "sān diǎn" },
      { label: "C", chinese: "三点后", pinyin: "sān diǎn hòu" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "下午我和大卫去学开车了。" }],
    question: "下午大卫做什么了？",
    transcript: "下午我和大卫去学开车了。 问：下午大卫做什么了？",
    pinyin: "",
    english: "David and I went to learn to drive this afternoon. — What did David do this afternoon?",
    options: [
      { label: "A", chinese: "学习", pinyin: "xuéxí" },
      { label: "B", chinese: "学开车", pinyin: "xué kāi chē" },
      { label: "C", chinese: "开车", pinyin: "kāi chē" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "F", text: "我不爱喝水，不爱吃水果。" }],
    question: "他不爱吃什么？",
    transcript: "我不爱喝水，不爱吃水果。 问：他不爱吃什么？",
    pinyin: "",
    english: "I don't like drinking water or eating fruit. — What doesn't he like to eat?",
    options: [
      { label: "A", chinese: "水果", pinyin: "shuǐguǒ" },
      { label: "B", chinese: "菜", pinyin: "cài" },
      { label: "C", chinese: "米饭", pinyin: "mǐfàn" }
    ],
    correct: "A",
  }
];
