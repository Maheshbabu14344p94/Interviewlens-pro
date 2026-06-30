import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

interface GradientHeaderProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
}

export const GradientHeader = ({ title, subtitle, eyebrow }: GradientHeaderProps) => (
  <LinearGradient colors={[...colors.gradientPrimary]} style={styles.container}>
    {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
    <View style={styles.glow} />
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 18,
  },
  eyebrow: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 14,
    lineHeight: 20,
    maxWidth: '88%',
  },
  glow: {
    position: 'absolute',
    right: -30,
    bottom: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
});
