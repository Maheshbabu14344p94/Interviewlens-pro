import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientHeader } from '../components/GradientHeader';
import { ProgressBar } from '../components/ProgressBar';
import { ScoreCard } from '../components/ScoreCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { colors } from '../constants/colors';
import { DashboardMetrics } from '../types/interview';

interface AnalyticsScreenProps {
  metrics: DashboardMetrics;
  onBack: () => void;
}

export const AnalyticsScreen = ({ metrics, onBack }: AnalyticsScreenProps) => (
  <ScreenContainer>
    <GradientHeader
      eyebrow="Analytics Dashboard"
      title="Measure interview progress"
      subtitle="See how many interviews you have completed, where your scores are strongest, and what to improve next."
    />

    <Pressable style={styles.backButton} onPress={onBack}>
      <Text style={styles.backButtonText}>Back to Home</Text>
    </Pressable>

    <View style={styles.grid}>
      <ScoreCard label="Interviews Completed" value={metrics.interviewsCompleted} />
      <ScoreCard label="Average Score" value={metrics.averageScore} accent={colors.success} />
      <ScoreCard label="Best Score" value={metrics.bestScore} accent={colors.warning} />
      <ScoreCard
        label="Weekly Progress"
        value={`${metrics.improvementTrend >= 0 ? '+' : ''}${metrics.improvementTrend}`}
        accent={metrics.improvementTrend >= 0 ? colors.success : colors.danger}
      />
    </View>

    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Skill radar analysis</Text>
      <ProgressBar label="Communication" value={metrics.dimensionAverages.communication} color={colors.secondary} />
      <ProgressBar label="Technical" value={metrics.dimensionAverages.technicalKnowledge} color={colors.warning} />
      <ProgressBar label="Confidence" value={metrics.dimensionAverages.confidence} color={colors.primary} />
      <ProgressBar label="Clarity" value={metrics.dimensionAverages.clarity} color={colors.success} />
      <ProgressBar label="Structure" value={metrics.dimensionAverages.structure} color={'#F472B6'} />
    </View>

    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Progress tracking</Text>
      <Text style={styles.body}>Last Week: {metrics.lastWeekScore}</Text>
      <Text style={styles.body}>Today: {metrics.latestScore}</Text>
      <Text style={styles.body}>
        Improvement: {metrics.improvementTrend >= 0 ? '+' : ''}
        {metrics.improvementTrend}
      </Text>
    </View>
  </ScreenContainer>
);

const styles = StyleSheet.create({
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  backButtonText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 18,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  body: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 24,
  },
});
