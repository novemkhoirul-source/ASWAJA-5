export type GameView = 'MAP' | 'PLAYING' | 'SUMMARY' | 'REWARDS' | 'STUDY' | 'SYLLABUS';

export type ChapterKind = 'CHAPTER' | 'UTS' | 'UAS';

export interface SubTopic {
  code: string;
  title: string;
  page: number;
  summaryPoints: string[];
}

export interface Question {
  id: string;
  chapterId: string;
  subBab: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface ChapterStage {
  id: string;
  order: number;
  kind: ChapterKind;
  shortLabel: string;
  title: string;
  subtitle: string;
  pageStart: number;
  pointsPerQuestion: number;
  subTopics: SubTopic[];
  questionIds?: string[]; // For UTS/UAS curated pools or direct chapter questions
}

export interface RewardItem {
  id: string;
  name: string;
  category: 'BADGE' | 'TITLE' | 'MYSTERY';
  cost: number;
  description: string;
  titleGrant?: string;
  iconKey: string;
}

export interface StageRecord {
  bestScore: number;
  bestAccuracy: number;
  stars: 0 | 1 | 2 | 3;
  attempts: number;
}

export interface StudentProgress {
  studentName: string;
  points: number;
  totalPointsEarned: number;
  totalQuestionsAnswered: number;
  totalCorrect: number;
  bestStreak: number;
  unlockedRewardIds: string[];
  equippedTitle: string;
  stageRecords: Record<string, StageRecord>;
  soundEnabled: boolean;
  timerEnabled: boolean;
}

export interface QuizSessionResult {
  stageId: string;
  stageTitle: string;
  totalQuestions: number;
  correctCount: number;
  pointsEarned: number;
  bonusPoints: number;
  maxStreak: number;
  starsEarned: 0 | 1 | 2 | 3;
  isNewBest: boolean;
  answersLog: {
    question: Question;
    selectedIndex: number | null;
    isCorrect: boolean;
  }[];
}
