export type AppScreen =
  | 'home'
  | 'categories'
  | 'interview'
  | 'analysis'
  | 'history'
  | 'analytics';

export interface InterviewQuestion {
  id: string;
  prompt: string;
  hint?: string;
}

export interface InterviewCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: [string, string];
  questions: InterviewQuestion[];
}

export interface DimensionScores {
  confidence: number;
  communication: number;
  technicalKnowledge: number;
  clarity: number;
  structure: number;
}

export interface QuestionAnalysis {
  questionId: string;
  question: string;
  answer: string;
  improvedAnswer: string;
  scores: DimensionScores;
  strengths: string[];
  weaknesses: string[];
  missingPoints: string[];
  suggestedImprovements: string[];
}

export interface InterviewReport {
  overallScore: number;
  overallLabel: string;
  dimensionAverages: DimensionScores;
  strengths: string[];
  improvementAreas: string[];
  focusAreas: string[];
  analyses: QuestionAnalysis[];
}

export interface InterviewSession extends InterviewReport {
  id: string;
  categoryId: string;
  categoryName: string;
  createdAt: string;
  questions: InterviewQuestion[];
  answers: string[];
}

export interface DashboardMetrics {
  interviewsCompleted: number;
  averageScore: number;
  bestScore: number;
  improvementTrend: number;
  lastWeekScore: number;
  latestScore: number;
  dimensionAverages: DimensionScores;
}
