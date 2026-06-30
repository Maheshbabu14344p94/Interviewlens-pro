import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../constants/colors';
import { InterviewQuestion } from '../types/interview';

interface QuestionCardProps {
  index: number;
  total: number;
  question: InterviewQuestion;
  value: string;
  onChangeText: (text: string) => void;
}

export const QuestionCard = ({
  index,
  total,
  question,
  value,
  onChangeText,
}: QuestionCardProps) => (
  <View style={styles.card}>
    <Text style={styles.step}>
      Question {index + 1} of {total}
    </Text>
    <Text style={styles.question}>{question.prompt}</Text>
    {question.hint ? <Text style={styles.hint}>{question.hint}</Text> : null}
    <TextInput
      multiline
      value={value}
      onChangeText={onChangeText}
      placeholder="Type your interview answer here..."
      placeholderTextColor={colors.mutedText}
      style={styles.input}
      textAlignVertical="top"
    />
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  step: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  question: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 30,
    marginBottom: 8,
  },
  hint: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  input: {
    minHeight: 190,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 16,
    padding: 14,
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
});
