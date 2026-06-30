import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientHeader } from '../components/GradientHeader';
import { ScreenContainer } from '../components/ScreenContainer';
import { colors } from '../constants/colors';
import { InterviewCategory } from '../types/interview';

interface CategorySelectionScreenProps {
  categories: InterviewCategory[];
  onBack: () => void;
  onSelectCategory: (category: InterviewCategory) => void;
}

export const CategorySelectionScreen = ({
  categories,
  onBack,
  onSelectCategory,
}: CategorySelectionScreenProps) => (
  <ScreenContainer>
    <GradientHeader
      eyebrow="Categories"
      title="Choose your interview track"
      subtitle="Start with a focused 5-question session tailored to the role you want next."
    />

    <Pressable style={styles.backButton} onPress={onBack}>
      <Text style={styles.backButtonText}>Back to Home</Text>
    </Pressable>

    {categories.map((category) => (
      <Pressable
        key={category.id}
        style={styles.card}
        onPress={() => onSelectCategory(category)}
      >
        <View style={styles.headerRow}>
          <Text style={styles.title}>{category.title}</Text>
          <View style={styles.countChip}>
            <Text style={styles.countText}>{category.questions.length} Questions</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>{category.subtitle}</Text>
        <Text style={styles.description}>{category.description}</Text>
      </Pressable>
    ))}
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
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  countChip: {
    backgroundColor: colors.chip,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  countText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
  },
});
