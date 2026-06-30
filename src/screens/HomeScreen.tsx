import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientHeader } from '../components/GradientHeader';
import { InterviewCard } from '../components/InterviewCard';
import { ScoreCard } from '../components/ScoreCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { colors } from '../constants/colors';
import { DashboardMetrics, InterviewCategory } from '../types/interview';

interface HomeScreenProps {
  metrics: DashboardMetrics;
  featuredCategories: InterviewCategory[];
  onStartInterview: () => void;
  onOpenHistory: () => void;
  onOpenAnalytics: () => void;
}

export const HomeScreen = ({
  metrics,
  featuredCategories,
  onStartInterview,
  onOpenHistory,
  onOpenAnalytics,
}: HomeScreenProps) => (
  <ScreenContainer>
    <GradientHeader
      eyebrow="InterviewLens Pro"
      title="Practice like a real interview"
      subtitle="Run full mock sessions, review AI analysis, and track how your answers improve over time."
    />

    <View style={styles.quickActions}>
      <Pressable style={styles.primaryButton} onPress={onStartInterview}>
        <Text style={styles.primaryButtonText}>Start Interview</Text>
      </Pressable>
      <Pressable style={styles.secondaryButton} onPress={onOpenAnalytics}>
        <Text style={styles.secondaryButtonText}>View Analytics</Text>
      </Pressable>
    </View>

    <View style={styles.grid}>
      <ScoreCard label="Interviews Completed" value={metrics.interviewsCompleted} helper="Full mock sessions saved locally." />
      <ScoreCard label="Average Score" value={metrics.averageScore || '--'} accent={colors.success} helper="Your cross-session benchmark." />
      <ScoreCard label="Best Score" value={metrics.bestScore || '--'} accent={colors.warning} helper="Your strongest recorded session." />
      <ScoreCard
        label="Improvement Trend"
        value={`${metrics.improvementTrend >= 0 ? '+' : ''}${metrics.improvementTrend}%`}
        accent={metrics.improvementTrend >= 0 ? colors.success : colors.danger}
        helper="Compared with the previous session."
      />
    </View>

    <Text style={styles.sectionTitle}>Quick actions</Text>
    <View style={styles.quickActions}>
      <Pressable style={styles.secondaryButton} onPress={onStartInterview}>
        <Text style={styles.secondaryButtonText}>Category Selection</Text>
      </Pressable>
      <Pressable style={styles.secondaryButton} onPress={onOpenHistory}>
        <Text style={styles.secondaryButtonText}>View History</Text>
      </Pressable>
    </View>

    <Text style={styles.sectionTitle}>Recommended interview tracks</Text>
    {featuredCategories.map((category) => (
      <InterviewCard
        key={category.id}
        title={category.title}
        subtitle={category.subtitle}
        description={category.description}
        actionLabel="Start 5-question session"
        onPress={onStartInterview}
      />
    ))}
  </ScreenContainer>
);

const styles = StyleSheet.create({
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 18,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 4,
  },
});
