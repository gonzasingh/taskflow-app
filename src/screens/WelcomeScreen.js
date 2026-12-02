import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import StatusBadge from '../components/StatusBadge';
import { colors, spacing, typography } from '../theme';

// Pantalla de bienvenida: confirma que la estructura base y el renderizado funcionan.
export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Checkpoint 1: Estructura Base</Text>
      <StatusBadge label="Estructura base lista" />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center', // centra horizontalmente
    justifyContent: 'center', // centra verticalmente
    padding: spacing.lg,
  },
  title: {
    fontSize: typography.title,
    fontWeight: '800',
    color: colors.textOnPrimary,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: typography.subtitle,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
});
