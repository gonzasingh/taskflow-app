import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { CATEGORIES, colors, shape, spacing, typography } from '../constants';

export default function CategorySelector({ value, onChange }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>Categoría</Text>
      <View style={styles.options}>
        {CATEGORIES.map((category) => {
          const selected = category === value;
          return (
            <TouchableOpacity
              key={category}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => onChange(category)}
              activeOpacity={0.7}
            >
              {selected && (
                <MaterialIcons
                  name="check"
                  size={18}
                  color={colors.onSecondaryContainer}
                />
              )}
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodySmall,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.sm,
    marginHorizontal: spacing.md,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 32,
    paddingHorizontal: 12,
    borderRadius: shape.small,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  chipSelected: {
    backgroundColor: colors.secondaryContainer,
    borderColor: colors.secondaryContainer,
  },
  chipText: {
    ...typography.labelLarge,
    color: colors.onSurfaceVariant,
  },
  chipTextSelected: {
    color: colors.onSecondaryContainer,
  },
});
