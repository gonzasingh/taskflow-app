import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../theme';

// Pieza reutilizable de UI: muestra un mensaje de estado dentro de una "píldora".
export default function StatusBadge({ label }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 999,
  },
  label: {
    color: colors.textOnAccent,
    fontSize: typography.body,
    fontWeight: '700',
  },
});
