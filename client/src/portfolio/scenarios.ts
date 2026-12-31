export type Question = {
  situation: string;
  question: string;
  choices: [string, string, string];
  correct: 0 | 1 | 2;
  reason: string;
};

export type Topic = {
  id: string;
  title: string;
  art: number;
  practice: Question;
  exam: Question & { art?: number };
};

export const practiceHref = "/learning?practice=all";
export const examHref = "/learning?practice=exam";

export function topicHref(topic: Topic) {
  return "/learning?practice=" + topic.id;
}

export function searchTopics(topics: Topic[], term: string) {
  const words = term.trim().toLowerCase().split(/\s+/);
  return topics.filter(({ title, practice }) => {
    const text = [title, practice.situation, practice.question, practice.reason]
      .join(" ")
      .toLowerCase();
    return words.every(word => text.includes(word));
  });
}

export function examScore(topics: Topic[], answers: number[]) {
  return topics.filter(({ exam }, i) => exam.correct === answers[i]).length;
}
