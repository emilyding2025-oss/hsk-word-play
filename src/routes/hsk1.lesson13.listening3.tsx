import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson13/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 13 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson13"
      backLabel="Lesson 13"
      nextTo="/hsk1/lesson13/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 13 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 13 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "F", text: "下午我和朋友在家里喝茶。" }],
    question: "我和朋友在哪儿喝茶？",
    transcript: "下午我和朋友在家里喝茶。 问：我和朋友在哪儿喝茶？",
    pinyin: "",
    english: "In the afternoon my friend and I drink tea at home. — Where do they drink tea?",
    options: [
      { label: "A", chinese: "学校", pinyin: "xuéxiào" },
      { label: "B", chinese: "家里", pinyin: "jiā li" },
      { label: "C", chinese: "商店", pinyin: "shāngdiàn" }
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "今天天气不好，我们在家吃饭吧。" }],
    question: "今天天气怎么样？",
    transcript: "今天天气不好，我们在家吃饭吧。 问：今天天气怎么样？",
    pinyin: "",
    english: "The weather is bad today; let's eat at home. — How is today's weather?",
    options: [
      { label: "A", chinese: "很好", pinyin: "hěn hǎo" },
      { label: "B", chinese: "不错", pinyin: "bú cuò" },
      { label: "C", chinese: "不好", pinyin: "bù hǎo" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "88302755是张老师的电话。" }],
    question: "张老师的电话是多少？",
    transcript: "88302755是张老师的电话。 问：张老师的电话是多少？",
    pinyin: "",
    english: "88302755 is Teacher Zhang's phone number. — What is Teacher Zhang's phone?",
    options: [
      { label: "A", chinese: "88302775", pinyin: "bā-bā-sān-líng-èr-qī-qī-wǔ" },
      { label: "B", chinese: "88320755", pinyin: "bā-bā-sān-èr-líng-qī-wǔ-wǔ" },
      { label: "C", chinese: "88302755", pinyin: "bā-bā-sān-líng-èr-qī-wǔ-wǔ" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "F", text: "我没看电视，我在学习呢。" }],
    question: "他在做什么呢？",
    transcript: "我没看电视，我在学习呢。 问：他在做什么呢？",
    pinyin: "",
    english: "I'm not watching TV; I'm studying. — What is he doing?",
    options: [
      { label: "A", chinese: "看电视", pinyin: "kàn diànshì" },
      { label: "B", chinese: "睡觉", pinyin: "shuì jiào" },
      { label: "C", chinese: "学习", pinyin: "xuéxí" }
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "她没在打电话，她在睡觉呢。" }],
    question: "她在做什么呢？",
    transcript: "她没在打电话，她在睡觉呢。 问：她在做什么呢？",
    pinyin: "",
    english: "She isn't on the phone; she's sleeping. — What is she doing?",
    options: [
      { label: "A", chinese: "打电话", pinyin: "dǎ diànhuà" },
      { label: "B", chinese: "睡觉", pinyin: "shuì jiào" },
      { label: "C", chinese: "看电视", pinyin: "kàn diànshì" }
    ],
    correct: "B",
  }
];
