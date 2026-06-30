import { DashboardMetrics, InterviewSession } from '../types/interview';
import { emptyDimensionScores } from './scoreCalculator';

export const calculateDashboardMetrics = (sessions: InterviewSession[]): DashboardMetrics => {
  if (sessions.length === 0) {
    return {
      interviewsCompleted: 0,
      averageScore: 0,
      bestScore: 0,
      improvementTrend: 0,
      lastWeekScore: 0,
      latestScore: 0,
      dimensionAverages: emptyDimensionScores(),
    };
  }

  const sorted = [...sessions].sort(
    (left, right) => new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime()
  );

  const latest = sorted[sorted.length - 1];
  const previous = sorted[Math.max(0, sorted.length - 2)];
  const averageScore = Math.round(
    sorted.reduce((sum, session) => sum + session.overallScore, 0) / sorted.length
  );
  const bestScore = Math.max(...sorted.map((session) => session.overallScore));

  const dimensionTotals = sorted.reduce(
    (accumulator, session) => ({
      confidence: accumulator.confidence + session.dimensionAverages.confidence,
      communication: accumulator.communication + session.dimensionAverages.communication,
      technicalKnowledge: accumulator.technicalKnowledge + session.dimensionAverages.technicalKnowledge,
      clarity: accumulator.clarity + session.dimensionAverages.clarity,
      structure: accumulator.structure + session.dimensionAverages.structure,
    }),
    emptyDimensionScores()
  );

  const lastWeekScore = previous?.overallScore ?? latest.overallScore;
  const latestScore = latest.overallScore;
  const improvementTrend = latestScore - lastWeekScore;

  return {
    interviewsCompleted: sorted.length,
    averageScore,
    bestScore,
    improvementTrend,
    lastWeekScore,
    latestScore,
    dimensionAverages: {
      confidence: Math.round(dimensionTotals.confidence / sorted.length),
      communication: Math.round(dimensionTotals.communication / sorted.length),
      technicalKnowledge: Math.round(dimensionTotals.technicalKnowledge / sorted.length),
      clarity: Math.round(dimensionTotals.clarity / sorted.length),
      structure: Math.round(dimensionTotals.structure / sorted.length),
    },
  };
};

export const formatSessionDate = (dateString: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateString));
