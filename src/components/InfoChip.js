import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, shape, spacing, typography } from '../constants';

export default function InfoChip({ icon, label }) {
  return (
    <View style={styles.chip}>
      <MaterialIcons name={icon} size={18} color={colors.onSecondaryContainer} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 32,
    paddingHorizontal: 12,
    borderRadius: shape.small,
    backgroundColor: colors.secondaryContainer,
  },
  label: {
    ...typography.labelLarge,
    color: colors.onSecondaryContainer,
  },
});
