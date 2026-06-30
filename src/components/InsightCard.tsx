import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

interface InsightCardProps {
  title: string;
  items: string[];
  tone?: 'positive' | 'warning';
}

export const InsightCard = ({
  title,
  items,
  tone = 'positive',
}: InsightCardProps) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    {items.map((item) => (
      <View key={item} style={styles.row}>
        <Text style={[styles.marker, tone === 'positive' ? styles.positive : styles.warning]}>
          {tone === 'positive' ? '✓' : '•'}
        </Text>
        <Text style={styles.item}>{item}</Text>
      </View>
    ))}
  </View>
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
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 10,
  },
  marker: {
    fontSize: 14,
    fontWeight: '800',
    marginTop: 1,
  },
  positive: {
    color: colors.success,
  },
  warning: {
    color: colors.warning,
  },
  item: {
    flex: 1,
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
  },
});
