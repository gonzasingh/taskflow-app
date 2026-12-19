import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Button from '../components/Button';
import InfoChip from '../components/InfoChip';
import TopAppBar from '../components/TopAppBar';
import { colors, shape, spacing, typography } from '../constants';
import formatDate from '../utils/formatDate';

export default function TaskDetailScreen({ task, onBack }) {
  return (
    <View style={styles.container}>
      <TopAppBar title="Detalle de la tarea" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>{task.title}</Text>

          <View style={styles.chips}>
            <InfoChip
              icon={task.completed ? 'check-circle' : 'schedule'}
              label={task.completed ? 'Completada' : 'Pendiente'}
            />
            <InfoChip icon="label" label={task.category} />
          </View>

          <Text style={styles.sectionLabel}>Descripción</Text>
          <Text style={styles.text}>{task.description}</Text>

          <Text style={styles.sectionLabel}>Fecha de creación</Text>
          <Text style={styles.text}>{formatDate(task.createdAt)}</Text>
        </View>

        <Button label="Volver" variant="outlined" onPress={onBack} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.md,
  },
  card: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: shape.medium,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.headlineSmall,
    color: colors.onSurface,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  sectionLabel: {
    ...typography.labelLarge,
    color: colors.primary,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  text: {
    ...typography.bodyLarge,
    color: colors.onSurface,
  },
});
