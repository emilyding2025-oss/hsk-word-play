import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson15/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 15 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson15"
      backLabel="Lesson 15"
      nextTo="/hsk1/lesson15/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 15 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 15 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "F", text: "我们是2008年在北京认识的。" }],
    question: "他们是什么时候认识的？",
    transcript: "我们是2008年在北京认识的。 问：他们是什么时候认识的？",
    pinyin: "",
    english: "We met in Beijing in 2008. — When did they meet?",
    options: [
      { label: "A", chinese: "2007年", pinyin: "èr líng líng qī nián" },
      { label: "B", chinese: "2008年", pinyin: "èr líng líng bā nián" },
      { label: "C", chinese: "2009年", pinyin: "èr líng líng jiǔ nián" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "我的衣服都是在美国买的，我喜欢美国的衣服。" }],
    question: "他喜欢哪儿的衣服？",
    transcript: "我的衣服都是在美国买的，我喜欢美国的衣服。 问：他喜欢哪儿的衣服？",
    pinyin: "",
    english: "All my clothes are bought in the US; I like American clothes. — Whose clothes does he like?",
    options: [
      { label: "A", chinese: "中国", pinyin: "Zhōngguó" },
      { label: "B", chinese: "美国", pinyin: "Měiguó" },
      { label: "C", chinese: "法国", pinyin: "Fǎguó" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "F", text: "王老师不是坐出租车去的。" }],
    question: "王老师是怎么去的？",
    transcript: "王老师不是坐出租车去的。 问：王老师是怎么去的？",
    pinyin: "",
    english: "Teacher Wang did not go by taxi. — How did Teacher Wang go?",
    options: [
      { label: "A", chinese: "坐出租车", pinyin: "zuò chūzūchē" },
      { label: "B", chinese: "坐飞机", pinyin: "zuò fēijī" },
      { label: "C", chinese: "不知道", pinyin: "bù zhīdào" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "李老师是八点去学校的，九点前会到。" }],
    question: "李老师是什么时候去学校的？",
    transcript: "李老师是八点去学校的，九点前会到。 问：李老师是什么时候去学校的？",
    pinyin: "",
    english: "Teacher Li went to school at eight; he'll arrive before nine. — When did Teacher Li go to school?",
    options: [
      { label: "A", chinese: "八点", pinyin: "bā diǎn" },
      { label: "B", chinese: "九点", pinyin: "jiǔ diǎn" },
      { label: "C", chinese: "八点半", pinyin: "bā diǎn bàn" }
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "F", text: "张先生是坐飞机来的。" }],
    question: "张先生是怎么来的？",
    transcript: "张先生是坐飞机来的。 问：张先生是怎么来的？",
    pinyin: "",
    english: "Mr. Zhang came by airplane. — How did Mr. Zhang come?",
    options: [
      { label: "A", chinese: "坐火车", pinyin: "zuò huǒchē" },
      { label: "B", chinese: "开车", pinyin: "kāi chē" },
      { label: "C", chinese: "坐飞机", pinyin: "zuò fēijī" }
    ],
    correct: "C",
  }
];
