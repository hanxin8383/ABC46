export interface Word {
  id: number;
  englishWord: string;
  phonetic: string;
  chineseDefinition: string;
  englishExamples: string[]; // Changed to array
  chineseExamples: string[]; // Changed to array
  quizQuestion: string; // Fill-in-the-blank sentence
  quizOptions: string[]; // 4 options
  correctOptionIndex: number;
  isLearned: boolean;
}

export interface StudyRecord {
  id: string; // UUID equivalent
  date: number; // Timestamp
  score: number;
  isPassed: boolean;
}

export enum AppView {
  HOME = 'HOME',
  LEARNING = 'LEARNING',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT',
}

export enum QuizState {
  IDLE = 'IDLE',
  CORRECT = 'CORRECT',
  WRONG = 'WRONG',
}
