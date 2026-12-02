import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import ProfileCard from '../components/ProfileCard';
import { colors, spacing, typography } from '../constants';

const USER = {
  name: 'Gonza Singh',
  role: 'Estudiante de Desarrollo Mobile',
  image: require('../assets/images/profile.jpg'),
};

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi perfil</Text>
      <ProfileCard name={USER.name} role={USER.role} image={USER.image} />
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '800',
    marginBottom: spacing.lg,
  },
});
