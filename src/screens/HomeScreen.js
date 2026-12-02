import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import ProfileCard from '../components/ProfileCard';
import { colors, radius, spacing, typography } from '../constants';

const TASKS = [
  { id: '1', title: 'Definir la estructura de carpetas', done: true },
  { id: '2', title: 'Crear el componente ProfileCard', done: true },
  { id: '3', title: 'Armar la pantalla de tareas', done: false },
];

const TEAM = [
  {
    id: '1',
    name: 'Gonza Singh',
    role: 'Estudiante de Desarrollo Mobile',
    image: require('../assets/images/profile.jpg'),
  },
  {
    id: '2',
    name: 'Lucía Fernández',
    role: 'Diseñadora UX',
    image: 'https://i.pravatar.cc/300?img=47',
  },
  {
    id: '3',
    name: 'Martín Gómez',
    role: 'Desarrollador Backend',
    image: 'https://i.pravatar.cc/300?img=33',
  },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mis tareas</Text>

        {TASKS.map((task) => (
          <View key={task.id} style={styles.task}>
            <View style={task.done ? styles.dotDone : styles.dotPending} />
            <Text style={task.done ? styles.taskTextDone : styles.taskText}>
              {task.title}
            </Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Equipo</Text>

        {TEAM.map((member) => (
          <View key={member.id} style={styles.cardWrapper}>
            <ProfileCard
              name={member.name}
              role={member.role}
              image={member.image}
            />
          </View>
        ))}
      </ScrollView>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '800',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: typography.subtitle,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  task: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  dotDone: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.secondary,
    marginRight: spacing.md,
  },
  dotPending: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.primary,
    marginRight: spacing.md,
  },
  taskText: {
    flex: 1,
    color: colors.text,
    fontSize: typography.body,
  },
  taskTextDone: {
    flex: 1,
    color: colors.textMuted,
    fontSize: typography.body,
    textDecorationLine: 'line-through',
  },
  cardWrapper: {
    marginBottom: spacing.md,
  },
});
