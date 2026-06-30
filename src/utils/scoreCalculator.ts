import { DimensionScores, InterviewReport, QuestionAnalysis } from '../types/interview';

export const emptyDimensionScores = (): DimensionScores => ({
  confidence: 0,
  communication: 0,
  technicalKnowledge: 0,
  clarity: 0,
  structure: 0,
});

export const averageDimensions = (analyses: QuestionAnalysis[]): DimensionScores => {
  if (analyses.length === 0) {
    return emptyDimensionScores();
  }

  const totals = analyses.reduce(
    (accumulator, analysis) => ({
      confidence: accumulator.confidence + analysis.scores.confidence,
      communication: accumulator.communication + analysis.scores.communication,
      technicalKnowledge: accumulator.technicalKnowledge + analysis.scores.technicalKnowledge,
      clarity: accumulator.clarity + analysis.scores.clarity,
      structure: accumulator.structure + analysis.scores.structure,
    }),
    emptyDimensionScores()
  );

  return {
    confidence: Math.round(totals.confidence / analyses.length),
    communication: Math.round(totals.communication / analyses.length),
    technicalKnowledge: Math.round(totals.technicalKnowledge / analyses.length),
    clarity: Math.round(totals.clarity / analyses.length),
    structure: Math.round(totals.structure / analyses.length),
  };
};

export const calculateOverallScore = (dimensionAverages: DimensionScores): number => {
  const values = Object.values(dimensionAverages);
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
};

export const labelFromScore = (score: number): string => {
  if (score >= 90) {
    return 'Outstanding Candidate';
  }
  if (score >= 82) {
    return 'Strong Candidate';
  }
  if (score >= 72) {
    return 'Promising Candidate';
  }
  if (score >= 60) {
    return 'Developing Candidate';
  }
  return 'Early Stage Candidate';
};

export const topFocusAreas = (dimensionAverages: DimensionScores): string[] => {
  const mapping = [
    ['confidence', 'Confidence and delivery'],
    ['communication', 'Communication polish'],
    ['technicalKnowledge', 'Technical depth'],
    ['clarity', 'Clearer explanations'],
    ['structure', 'Story structure and STAR format'],
  ] as const;

  return [...mapping]
    .sort((a, b) => dimensionAverages[a[0]] - dimensionAverages[b[0]])
    .slice(0, 3)
    .map((entry) => entry[1]);
};

export const reportFromAnalyses = (
  analyses: QuestionAnalysis[],
  strengths: string[],
  improvementAreas: string[]
): InterviewReport => {
  const dimensionAverages = averageDimensions(analyses);
  const overallScore = calculateOverallScore(dimensionAverages);

  return {
    overallScore,
    overallLabel: labelFromScore(overallScore),
    dimensionAverages,
    strengths,
    improvementAreas,
    focusAreas: topFocusAreas(dimensionAverages),
    analyses,
  };
};
