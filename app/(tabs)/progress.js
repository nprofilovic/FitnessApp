import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { borderRadius, colors, spacing, typography } from '../../src/styles/colors';

export default function ProgressScreen() {
  const router = useRouter();
  const { totalWorkouts, currentStreak } = useSelector(state => state.progress);

  const achievements = [
    { id: 1, icon: '🥇', title: 'Prvi Trening', desc: 'Završio prvi trening' },
    { id: 2, icon: '🔥', title: '7 Dana Streak', desc: 'Vježbao 7 dana zaredom' },
    { id: 3, icon: '💪', title: '10 Treninga', desc: 'Završio 10 treninga' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Napredak</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalWorkouts}</Text>
          <Text style={styles.statLabel}>Ukupno treninga</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{currentStreak}</Text>
          <Text style={styles.statLabel}>Dani streak</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.historyButton}
        onPress={() => router.push('/workout-history')}
      >
        <Text style={styles.historyButtonText}>📅 Pogledaj istoriju treninga</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🏆 Dostignuća</Text>
        {achievements.map(achievement => (
          <View key={achievement.id} style={styles.achievement}>
            <Text style={styles.achievementIcon}>{achievement.icon}</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDesc}>{achievement.desc}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h1,
    color: colors.primary,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  historyButton: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  historyButtonText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface2,
  },
  achievementIcon: {
    fontSize: 40,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  achievementDesc: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
