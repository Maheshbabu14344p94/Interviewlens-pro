import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

interface InterviewCardProps {
  title: string;
  subtitle: string;
  description: string;
  actionLabel?: string;
  onPress?: () => void;
}

export const InterviewCard = ({
  title,
  subtitle,
  description,
  actionLabel = 'Open',
  onPress,
}: InterviewCardProps) => (
  <Pressable style={styles.card} onPress={onPress}>
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{subtitle}</Text>
    </View>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.description}>{description}</Text>
    <Text style={styles.action}>{actionLabel}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.chip,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 10,
  },
  badgeText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 6,
  },
  description: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  action: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
