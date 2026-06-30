import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientHeader } from '../components/GradientHeader';
import { QuestionCard } from '../components/QuestionCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { colors } from '../constants/colors';
import { InterviewCategory } from '../types/interview';

interface InterviewSessionScreenProps {
  category: InterviewCategory;
  answers: string[];
  currentIndex: number;
  isSubmitting: boolean;
  onBack: () => void;
  onChangeAnswer: (text: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export const InterviewSessionScreen = ({
  category,
  answers,
  currentIndex,
  isSubmitting,
  onBack,
  onChangeAnswer,
  onPrevious,
  onNext,
  onSubmit,
}: InterviewSessionScreenProps) => {
  const activeQuestion = category.questions[currentIndex];
  const lastQuestion = currentIndex === category.questions.length - 1;

  return (
    <ScreenContainer>
      <GradientHeader
        eyebrow={`Session ${category.title}`}
        title={`${category.questions.length}-question mock interview`}
        subtitle="Answer each question like a real interview round. You can revise before generating the AI report."
      />

      <View style={styles.utilityRow}>
        <Pressable style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Change Category</Text>
        </Pressable>
        <Text style={styles.progressText}>
          {answers.filter((answer) => answer.trim().length > 0).length}/{category.questions.length} answered
        </Text>
      </View>

      <QuestionCard
        index={currentIndex}
        total={category.questions.length}
        question={activeQuestion}
        value={answers[currentIndex] ?? ''}
        onChangeText={onChangeAnswer}
      />

      <View style={styles.navRow}>
        <Pressable
          style={[styles.secondaryButton, currentIndex === 0 && styles.disabledButton]}
          onPress={onPrevious}
          disabled={currentIndex === 0}
        >
          <Text style={styles.secondaryButtonText}>Previous</Text>
        </Pressable>

        {lastQuestion ? (
          <Pressable
            style={[styles.primaryButton, isSubmitting && styles.disabledButton]}
            onPress={onSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? 'Analyzing...' : 'Generate Report'}
            </Text>
          </Pressable>
        ) : (
          <Pressable style={styles.primaryButton} onPress={onNext}>
            <Text style={styles.primaryButtonText}>Next Question</Text>
          </Pressable>
        )}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  utilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  backButton: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  backButtonText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  progressText: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '700',
  },
  navRow: {
    flexDirection: 'row',
    gap: 12,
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
  disabledButton: {
    opacity: 0.6,
  },
});
