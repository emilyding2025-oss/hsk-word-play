import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson5/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 5 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 5 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "M", text: "李老师的女儿今年4岁了。" }],
    question: "谁今年4岁了？",
    transcript: "李老师的女儿今年4岁了。 问：谁今年4岁了？",
    pinyin: "Lǐ lǎoshī de nǚ'ér jīnnián sì suì le. Wèn: Shéi jīnnián sì suì le?",
    english: "Teacher Li's daughter is 4 this year. — Who is 4 this year?",
    options: [
      { label: "A", chinese: "张老师", pinyin: "Zhāng lǎoshī" },
      { label: "B", chinese: "李老师", pinyin: "Lǐ lǎoshī" },
      { label: "C", chinese: "李老师的女儿", pinyin: "Lǐ lǎoshī de nǚ'ér" },
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "他是我的汉语老师，他今年45岁。" }],
    question: "我的汉语老师今年多大？",
    transcript: "他是我的汉语老师，他今年45岁。 问：我的汉语老师今年多大？",
    pinyin: "Tā shì wǒ de Hànyǔ lǎoshī, tā jīnnián sìshíwǔ suì. Wèn: Wǒ de Hànyǔ lǎoshī jīnnián duō dà?",
    english: "He is my Chinese teacher; he is 45 this year. — How old is my Chinese teacher?",
    options: [
      { label: "A", chinese: "40岁", pinyin: "sìshí suì" },
      { label: "B", chinese: "45岁", pinyin: "sìshíwǔ suì" },
      { label: "C", chinese: "50岁", pinyin: "wǔshí suì" },
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "他是我的中国朋友，他家有3口人。" }],
    question: "谁家有3口人？",
    transcript: "他是我的中国朋友，他家有3口人。 问：谁家有3口人？",
    pinyin: "Tā shì wǒ de Zhōngguó péngyou, tā jiā yǒu sān kǒu rén. Wèn: Shéi jiā yǒu sān kǒu rén?",
    english: "He is my Chinese friend; his family has three people. — Whose family has three people?",
    options: [
      { label: "A", chinese: "我家", pinyin: "wǒ jiā" },
      { label: "B", chinese: "我的中国朋友家", pinyin: "wǒ de Zhōngguó péngyou jiā" },
      { label: "C", chinese: "我的美国朋友家", pinyin: "wǒ de Měiguó péngyou jiā" },
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "他叫大卫，他是美国学生，他今年22岁。" }],
    question: "大卫今年多大？",
    transcript: "他叫大卫，他是美国学生，他今年22岁。 问：大卫今年多大？",
    pinyin: "Tā jiào Dàwèi, tā shì Měiguó xuésheng, tā jīnnián èrshí'èr suì. Wèn: Dàwèi jīnnián duō dà?",
    english: "His name is David; he is an American student; he is 22 this year. — How old is David?",
    options: [
      { label: "A", chinese: "20岁", pinyin: "èrshí suì" },
      { label: "B", chinese: "21岁", pinyin: "èrshíyī suì" },
      { label: "C", chinese: "22岁", pinyin: "èrshí'èr suì" },
    ],
    correct: "C",
  },
];
