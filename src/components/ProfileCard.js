import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../constants';

export default function ProfileCard({ name, role, image }) {
  const [imageFailed, setImageFailed] = useState(false);

  const source = typeof image === 'string' ? { uri: image } : image;
  const showImage = Boolean(source) && !imageFailed;

  return (
    <View style={styles.card}>
      {showImage ? (
        <Image
          source={source}
          style={styles.avatar}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback]}>
          <Text style={styles.initials}>{getInitials(name)}</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
      </View>
    </View>
  );
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

const AVATAR_SIZE = 72;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: colors.border,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  initials: {
    color: colors.textOnPrimary,
    fontSize: typography.subtitle + 4,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    color: colors.text,
    fontSize: typography.subtitle,
    fontWeight: '700',
  },
  role: {
    color: colors.textMuted,
    fontSize: typography.body,
    marginTop: spacing.xs,
  },
});
