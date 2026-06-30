import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientHeader } from '../components/GradientHeader';
import { InsightCard } from '../components/InsightCard';
import { ProgressBar } from '../components/ProgressBar';
import { ScoreCard } from '../components/ScoreCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { colors } from '../constants/colors';
import { InterviewSession } from '../types/interview';

interface AnalysisReportScreenProps {
  session: InterviewSession;
  onBackHome: () => void;
  onOpenAnalytics: () => void;
}

export const AnalysisReportScreen = ({
  session,
  onBackHome,
  onOpenAnalytics,
}: AnalysisReportScreenProps) => (
  <ScreenContainer>
    <GradientHeader
      eyebrow="AI Analysis Report"
      title={`${session.overallScore}/100 • ${session.overallLabel}`}
      subtitle={`Detailed evaluation for your ${session.categoryName} mock interview.`}
    />

    <View style={styles.grid}>
      <ScoreCard label="Overall Score" value={session.overallScore} accent={colors.success} />
      <ScoreCard label="Confidence" value={session.dimensionAverages.confidence} />
      <ScoreCard label="Technical" value={session.dimensionAverages.technicalKnowledge} accent={colors.warning} />
      <ScoreCard label="Communication" value={session.dimensionAverages.communication} accent={colors.secondary} />
    </View>

    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Skill radar snapshot</Text>
      <ProgressBar label="Confidence" value={session.dimensionAverages.confidence} color={colors.primary} />
      <ProgressBar label="Communication" value={session.dimensionAverages.communication} color={colors.secondary} />
      <ProgressBar label="Technical Knowledge" value={session.dimensionAverages.technicalKnowledge} color={colors.warning} />
      <ProgressBar label="Clarity" value={session.dimensionAverages.clarity} color={colors.success} />
      <ProgressBar label="Structure" value={session.dimensionAverages.structure} color={'#F472B6'} />
    </View>

    <InsightCard title="Key strengths" items={session.strengths} tone="positive" />
    <InsightCard title="Areas for improvement" items={session.improvementAreas} tone="warning" />
    <InsightCard title="Personalized learning plan" items={session.focusAreas} tone="positive" />

    <Text style={styles.sectionTitle}>Per-question coaching</Text>
    {session.analyses.map((analysis, index) => (
      <View style={styles.card} key={analysis.questionId}>
        <Text style={styles.questionLabel}>Question {index + 1}</Text>
        <Text style={styles.questionTitle}>{analysis.question}</Text>

        <Text style={styles.subheading}>Your answer</Text>
        <Text style={styles.body}>{analysis.answer || 'No answer provided.'}</Text>

        <Text style={styles.subheading}>AI enhanced answer</Text>
        <Text style={styles.body}>{analysis.improvedAnswer}</Text>

        <Text style={styles.subheading}>Coach notes</Text>
        {analysis.suggestedImprovements.map((item) => (
          <Text style={styles.listItem} key={item}>
            • {item}
          </Text>
        ))}
      </View>
    ))}

    <View style={styles.buttonRow}>
      <Pressable style={styles.secondaryButton} onPress={onBackHome}>
        <Text style={styles.secondaryButtonText}>Back Home</Text>
      </Pressable>
      <Pressable style={styles.primaryButton} onPress={onOpenAnalytics}>
        <Text style={styles.primaryButtonText}>Open Analytics</Text>
      </Pressable>
    </View>
  </ScreenContainer>
);

const styles = StyleSheet.create({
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
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  questionLabel: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  questionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
    marginBottom: 14,
  },
  subheading: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 10,
  },
  body: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 21,
  },
  listItem: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 22,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 15,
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
    paddingVertical: 15,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
});
