import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../constants';

export default function StatusBadge({ label }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
  },
  label: {
    color: colors.textOnSecondary,
    fontSize: typography.body,
    fontWeight: '700',
  },
});
