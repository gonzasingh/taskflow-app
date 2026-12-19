import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors, shape, spacing, typography } from '../constants';

export default function TaskItem({ task, onPress, onToggle }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
      <TouchableOpacity
        onPress={onToggle}
        hitSlop={spacing.sm}
        accessibilityLabel={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
      >
        <MaterialIcons
          name={task.completed ? 'check-circle' : 'radio-button-unchecked'}
          size={24}
          color={task.completed ? colors.primary : colors.onSurfaceVariant}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          style={[styles.title, task.completed && styles.titleCompleted]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        <Text style={styles.category}>{task.category}</Text>
      </View>

      <MaterialIcons name="chevron-right" size={24} color={colors.onSurfaceVariant} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: shape.medium,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.titleMedium,
    color: colors.onSurface,
  },
  titleCompleted: {
    color: colors.onSurfaceVariant,
    textDecorationLine: 'line-through',
  },
  category: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
});
