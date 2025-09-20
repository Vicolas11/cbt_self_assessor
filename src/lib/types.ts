export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Exam {
  questions: Question[];
}

export interface ExamResult {
  id: string;
  theme: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  timeTaken: number; // in seconds
  date: string;
  questions: Question[];
  userAnswers: (string | null)[];
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  score: number;
}
