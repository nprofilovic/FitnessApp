import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/userSlice';
import { borderRadius, colors, spacing, typography } from '../styles/colors';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector(state => state.user);

  const settings = [
    { id: 1, icon: '🎯', title: 'Fitness Cilj' },
    { id: 2, icon: '📊', title: 'Fitness Nivo' },
    { id: 3, icon: '🔔', title: 'Notifikacije' },
    { id: 4, icon: '🌍', title: 'Jezik' },
    { id: 5, icon: '⚙️', title: 'Postavke' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{userData?.name?.charAt(0) || 'K'}</Text>
        </View>
        <Text style={styles.name}>{userData?.name || 'Korisnik'}</Text>
        <Text style={styles.email}>{userData?.email || 'email@example.com'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Postavke</Text>
        {settings.map(setting => (
          <TouchableOpacity key={setting.id} style={styles.settingItem}>
            <Text style={styles.settingIcon}>{setting.icon}</Text>
            <Text style={styles.settingText}>{setting.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={() => dispatch(logout())}
      >
        <Text style={styles.logoutText}>Odjavi se</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  name: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  email: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    paddingLeft: spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  settingText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  logoutButton: {
    backgroundColor: colors.error,
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  logoutText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
});

export default ProfileScreen;
