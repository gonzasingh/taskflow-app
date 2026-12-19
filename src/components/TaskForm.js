import { useRef, useState } from 'react';

import { DEFAULT_CATEGORY } from '../constants';
import Button from './Button';
import CategorySelector from './CategorySelector';
import FormInput from './FormInput';

const MIN_TITLE = 5;
const MIN_DESCRIPTION = 10;

export default function TaskForm({ onSubmit }) {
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

    return errors;
  };

  const errors = validateForm();

  const visibleError = (field) =>
    touched[field] || submitted ? errors[field] : undefined;

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory(DEFAULT_CATEGORY);
    setTouched({ title: false, description: false });
    setSubmitted(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
    });
    resetForm();
  };

  return (
    <>
      <FormInput
        label="Título"
        placeholder="Ej: Preparar la entrega"
        value={title}
        onChangeText={setTitle}
        onBlur={() => setTouched((prev) => ({ ...prev, title: true }))}
        error={visibleError('title')}
        autoCapitalize="sentences"
        keyboardType="default"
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
        multiline
      />

      <CategorySelector value={category} onChange={setCategory} />

      <Button label="Guardar tarea" onPress={handleSubmit} />
    </>
  );
}
