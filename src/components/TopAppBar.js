import { Platform, StatusBar, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../constants';

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : 44;

export default function TopAppBar({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingTop: STATUS_BAR_HEIGHT,
    paddingHorizontal: spacing.md,
  },
  title: {
    ...typography.titleLarge,
    color: colors.onSurface,
    paddingVertical: 18,
  },
});
