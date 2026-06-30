import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

interface ScoreCardProps {
  label: string;
  value: string | number;
  accent?: string;
  helper?: string;
}

export const ScoreCard = ({ label, value, accent = colors.primary, helper }: ScoreCardProps) => (
  <View style={styles.card}>
    <View style={[styles.dot, { backgroundColor: accent }]} />
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
    {helper ? <Text style={styles.helper}>{helper}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
  },
  label: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '600',
  },
  value: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  helper: {
    color: colors.mutedText,
    fontSize: 12,
    lineHeight: 18,
  },
});
