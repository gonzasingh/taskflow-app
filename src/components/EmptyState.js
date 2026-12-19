import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../constants';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="checklist" size={40} color={colors.onPrimaryContainer} />
      </View>
      <Text style={styles.title}>¡No tienes tareas pendientes!</Text>
      <Text style={styles.message}>Empieza por crear una arriba.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryContainer,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.titleMedium,
    color: colors.onSurface,
  },
  message: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
});
