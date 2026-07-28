import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson4/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 4 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson4"
      backLabel="Lesson 4"
      nextTo="/hsk1/lesson4/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 4 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 4 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "M", text: "他叫李朋，他是中国人。" }],
    question: "他是哪国人？",
    transcript: "他叫李朋，他是中国人。 问：他是哪国人？",
    pinyin: "Tā jiào Lǐ Péng, tā shì Zhōngguó rén. Wèn: Tā shì nǎ guó rén?",
    english: "His name is Li Peng; he is Chinese. — What nationality is he?",
    options: [
      { label: "A", chinese: "美国人", pinyin: "Měiguó rén" },
      { label: "B", chinese: "法国人", pinyin: "Fǎguó rén" },
      { label: "C", chinese: "中国人", pinyin: "Zhōngguó rén" },
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "F", text: "她是中国人，她是我的汉语老师。" }],
    question: "她是谁？",
    transcript: "她是中国人，她是我的汉语老师。 问：她是谁？",
    pinyin: "Tā shì Zhōngguó rén, tā shì wǒ de Hànyǔ lǎoshī. Wèn: Tā shì shéi?",
    english: "She is Chinese; she is my Chinese teacher. — Who is she?",
    options: [
      { label: "A", chinese: "我的朋友", pinyin: "wǒ de péngyou" },
      { label: "B", chinese: "我的同学", pinyin: "wǒ de tóngxué" },
      { label: "C", chinese: "我的老师", pinyin: "wǒ de lǎoshī" },
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "她叫安妮，她不是我同学，她是我朋友。" }],
    question: "她是谁？",
    transcript: "她叫安妮，她不是我同学，她是我朋友。 问：她是谁？",
    pinyin: "Tā jiào Ānnī, tā bú shì wǒ tóngxué, tā shì wǒ péngyou. Wèn: Tā shì shéi?",
    english: "Her name is Annie; she is not my classmate, she is my friend. — Who is she?",
    options: [
      { label: "A", chinese: "我的朋友", pinyin: "wǒ de péngyou" },
      { label: "B", chinese: "我的同学", pinyin: "wǒ de tóngxué" },
      { label: "C", chinese: "我的老师", pinyin: "wǒ de lǎoshī" },
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "F", text: "她叫李心，是我的中国朋友。" }],
    question: "她叫什么名字？",
    transcript: "她叫李心，是我的中国朋友。 问：她叫什么名字？",
    pinyin: "Tā jiào Lǐ Xīn, shì wǒ de Zhōngguó péngyou. Wèn: Tā jiào shénme míngzi?",
    english: "Her name is Li Xin; she is my Chinese friend. — What is her name?",
    options: [
      { label: "A", chinese: "王方", pinyin: "Wáng Fāng" },
      { label: "B", chinese: "李心", pinyin: "Lǐ Xīn" },
      { label: "C", chinese: "安妮", pinyin: "Ānnī" },
    ],
    correct: "B",
  },
];
