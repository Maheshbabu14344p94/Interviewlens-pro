import { PropsWithChildren } from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View } from 'react-native';

import { colors } from '../constants/colors';

interface ScreenContainerProps extends PropsWithChildren {
  padded?: boolean;
}

export const ScreenContainer = ({ children, padded = true }: ScreenContainerProps) => (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar barStyle="light-content" />
    <ScrollView contentContainerStyle={[styles.content, padded && styles.padded]}>
      <View>{children}</View>
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  padded: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});
