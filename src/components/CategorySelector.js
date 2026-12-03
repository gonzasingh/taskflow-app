import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { CATEGORIES, colors, radius, spacing, typography } from '../constants';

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
              style={selected ? styles.chipSelected : styles.chip}
              onPress={() => onChange(category)}
              activeOpacity={0.7}
            >
              <Text style={selected ? styles.chipTextSelected : styles.chipText}>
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
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  chipText: {
    color: colors.text,
    fontSize: typography.body,
  },
  chipTextSelected: {
    color: colors.textOnPrimary,
    fontSize: typography.body,
    fontWeight: '700',
  },
});
