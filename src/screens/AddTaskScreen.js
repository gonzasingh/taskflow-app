import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import CategorySelector from '../components/CategorySelector';
import FormInput from '../components/FormInput';
import { colors, DEFAULT_CATEGORY, radius, spacing, typography } from '../constants';

const MIN_TITLE = 5;
const MIN_DESCRIPTION = 10;

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [touched, setTouched] = useState({ title: false, description: false });
  const [submitted, setSubmitted] = useState(false);

  const descriptionRef = useRef(null);

  const validateForm = () => {
    const errors = {};

    if (!title.trim()) {
      errors.title = 'El título es obligatorio';
    } else if (title.trim().length < MIN_TITLE) {
      errors.title = `El título debe tener al menos ${MIN_TITLE} caracteres`;
    }

    if (!description.trim()) {
      errors.description = 'La descripción es obligatoria';
    } else if (description.trim().length < MIN_DESCRIPTION) {
      errors.description = `La descripción debe tener al menos ${MIN_DESCRIPTION} caracteres`;
    }

    if (!category) {
      errors.category = 'Seleccioná una categoría';
    }

    return errors;
  };

  const errors = validateForm();

  const visibleError = (field) =>
    touched[field] || submitted ? errors[field] : undefined;

  const hasVisibleErrors = Boolean(
    visibleError('title') || visibleError('description')
  );

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory(DEFAULT_CATEGORY);
    setTouched({ title: false, description: false });
    setSubmitted(false);
  };

  const handleAddTask = () => {
    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      return;
    }

    const task = {
      title: title.trim(),
      description: description.trim(),
      category,
      createdAt: new Date(),
    };

    console.log('Nueva tarea:', task);
    Alert.alert('Éxito', 'Tarea capturada localmente');
    resetForm();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Nueva tarea</Text>

        <FormInput
          label="Título"
          placeholder="Ej: Preparar la entrega"
          value={title}
          onChangeText={setTitle}
          onBlur={() => setTouched((prev) => ({ ...prev, title: true }))}
          error={visibleError('title')}
          autoCapitalize="sentences"
          returnKeyType="next"
          maxLength={60}
          onSubmitEditing={() => descriptionRef.current?.focus()}
        />

        <FormInput
          ref={descriptionRef}
          label="Descripción"
          placeholder="Contá de qué trata la tarea"
          value={description}
          onChangeText={setDescription}
          onBlur={() => setTouched((prev) => ({ ...prev, description: true }))}
          error={visibleError('description')}
          autoCapitalize="sentences"
          returnKeyType="done"
          multiline
        />

        <CategorySelector value={category} onChange={setCategory} />

        <TouchableOpacity
          style={hasVisibleErrors ? styles.buttonDisabled : styles.button}
          onPress={handleAddTask}
          disabled={hasVisibleErrors}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Guardar</Text>
        </TouchableOpacity>
      </ScrollView>
      <StatusBar style="dark" />
    </KeyboardAvoidingView>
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
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.primaryDisabled,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.textOnPrimary,
    fontSize: typography.subtitle - 2,
    fontWeight: '700',
  },
});
