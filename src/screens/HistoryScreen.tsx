import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientHeader } from '../components/GradientHeader';
import { ScoreCard } from '../components/ScoreCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { colors } from '../constants/colors';
import { InterviewSession } from '../types/interview';
import { formatSessionDate } from '../utils/analyticsHelper';

interface HistoryScreenProps {
  sessions: InterviewSession[];
  onBack: () => void;
  onOpenSession: (session: InterviewSession) => void;
}

export const HistoryScreen = ({ sessions, onBack, onOpenSession }: HistoryScreenProps) => (
  <ScreenContainer>
    <GradientHeader
      eyebrow="Session History"
      title="Track your interview growth"
      subtitle="Review past mock sessions, compare scores, and reopen any detailed report."
    />

    <Pressable style={styles.backButton} onPress={onBack}>
      <Text style={styles.backButtonText}>Back to Home</Text>
    </Pressable>

    {sessions.length === 0 ? (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>No interview sessions yet</Text>
        <Text style={styles.emptyBody}>
          Complete your first 5-question mock interview to start building performance history.
        </Text>
      </View>
    ) : (
      sessions.map((session) => (
        <Pressable key={session.id} style={styles.card} onPress={() => onOpenSession(session)}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>{session.categoryName} Interview</Text>
              <Text style={styles.cardSubtitle}>{formatSessionDate(session.createdAt)}</Text>
            </View>
            <Text style={styles.score}>{session.overallScore}</Text>
          </View>

          <View style={styles.grid}>
            <ScoreCard label="Confidence" value={session.dimensionAverages.confidence} />
            <ScoreCard label="Technical" value={session.dimensionAverages.technicalKnowledge} accent={colors.warning} />
          </View>
        </Pressable>
      ))
    )}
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
  emptyState: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyBody: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 21,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: colors.mutedText,
    fontSize: 13,
    marginTop: 4,
  },
  score: {
    color: colors.success,
    fontSize: 28,
    fontWeight: '800',
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
  },
});
