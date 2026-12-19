import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { colors, shape, spacing, typography } from '../constants';

export default function Button({ label, onPress, variant = 'filled' }) {
  const outlined = variant === 'outlined';

  return (
    <TouchableOpacity
      style={[styles.button, outlined ? styles.outlined : styles.filled]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.label, outlined ? styles.labelOutlined : styles.labelFilled]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: shape.full,
  },
  filled: {
    backgroundColor: colors.primary,
  },
  outlined: {
    borderWidth: 1,
    borderColor: colors.outline,
  },
  label: {
    ...typography.labelLarge,
  },
  labelFilled: {
    color: colors.onPrimary,
  },
  labelOutlined: {
    color: colors.primary,
  },
});
