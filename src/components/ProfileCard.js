import { Image, StyleSheet, Text, View } from 'react-native';

import { colors, shape, spacing, typography } from '../constants';

const AVATAR_SIZE = 56;

export default function ProfileCard({ name, role, image }) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: shape.medium,
    padding: spacing.md,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    ...typography.titleMedium,
    color: colors.onSurface,
  },
  role: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
});
