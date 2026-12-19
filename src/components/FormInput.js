import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, shape, spacing, typography } from '../constants';

export default function FormInput({ label, error, multiline, onBlur, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      <View
        style={[
          styles.container,
          focused && styles.containerFocused,
          error && styles.containerError,
        ]}
      >
        <Text
          style={[
            styles.label,
            focused && styles.labelFocused,
            error && styles.labelError,
          ]}
        >
          {label}
        </Text>
        <TextInput
          {...props}
          multiline={multiline}
          style={[styles.input, multiline && styles.inputMultiline]}
          placeholderTextColor={colors.outline}
          selectionColor={colors.primary}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
        />
      </View>
      {error ? <Text style={styles.supportingText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: spacing.md,
  },
  container: {
    backgroundColor: colors.surfaceContainerHighest,
    borderTopLeftRadius: shape.extraSmall,
    borderTopRightRadius: shape.extraSmall,
    borderBottomWidth: 1,
    borderBottomColor: colors.onSurfaceVariant,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  containerFocused: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  containerError: {
    borderBottomWidth: 2,
    borderBottomColor: colors.error,
  },
  label: {
    ...typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  labelFocused: {
    color: colors.primary,
  },
  labelError: {
    color: colors.error,
  },
  input: {
    ...typography.bodyLarge,
    color: colors.onSurface,
    paddingVertical: spacing.xs,
    paddingBottom: spacing.sm,
  },
  inputMultiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  supportingText: {
    ...typography.bodySmall,
    color: colors.error,
    marginTop: spacing.xs,
    marginHorizontal: spacing.md,
  },
});
