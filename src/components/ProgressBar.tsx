import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

interface ProgressBarProps {
  label: string;
  value: number;
  color?: string;
}

export const ProgressBar = ({ label, value, color = colors.secondary }: ProgressBarProps) => (
  <View style={styles.wrapper}>
    <View style={styles.header}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.min(value, 100)}%`, backgroundColor: color }]} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  value: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '700',
  },
  track: {
    height: 10,
    backgroundColor: colors.chip,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});
