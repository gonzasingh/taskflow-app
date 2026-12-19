import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';

import EmptyState from '../components/EmptyState';
import ProfileCard from '../components/ProfileCard';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import TopAppBar from '../components/TopAppBar';
import { colors, spacing, typography } from '../constants';
import TaskDetailScreen from './TaskDetailScreen';

const USER = {
  name: 'Gonza Singh',
  role: 'Estudiante de Desarrollo Mobile',
  image: require('../assets/images/profile.jpg'),
};

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const addTask = (data) => {
    const task = {
      id: Date.now().toString(),
      ...data,
      completed: false,
      createdAt: new Date(),
    };
    setTasks((prev) => [task, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  if (selectedTask) {
    return (
      <TaskDetailScreen task={selectedTask} onBack={() => setSelectedTask(null)} />
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TopAppBar title="TaskFlow" />

      <FlatList
        data={tasks}
        keyExtractor={(task) => task.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() => setSelectedTask(item)}
            onToggle={() => toggleTask(item.id)}
          />
        )}
        ListHeaderComponent={
          <View>
            <ProfileCard name={USER.name} role={USER.role} image={USER.image} />
            <Text style={styles.sectionTitle}>Nueva tarea</Text>
            <TaskForm onSubmit={addTask} />
            <Text style={styles.sectionTitle}>Mis tareas</Text>
          </View>
        }
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.titleMedium,
    color: colors.onSurface,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
});
