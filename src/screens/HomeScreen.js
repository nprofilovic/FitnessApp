import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { borderRadius, colors, spacing, typography } from '../styles/colors';

const HomeScreen = ({ navigation }) => {
  const { consumedCalories, dailyCalories, consumedProtein, dailyProtein, consumedCarbs, dailyCarbs, consumedFats, dailyFats } = useSelector(state => state.nutrition);
  const { userData } = useSelector(state => state.user);
  const { currentStreak, totalWorkouts } = useSelector(state => state.progress);

  const MacroBar = ({ label, current, total, color }) => {
    const percentage = (current / total) * 100;
    return (
      <View style={styles.macroContainer}>
        <View style={styles.macroHeader}>
          <Text style={styles.macroLabel}>{label}</Text>
          <Text style={styles.macroValue}>{current}g / {total}g</Text>
        </View>
        <View style={styles.macroBarBackground}>
          <View style={[styles.macroBarFill, { width: `${Math.min(percentage, 100)}%`, backgroundColor: color }]} />
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Dobar dan, {userData?.name || 'Korisniče'}! 👋</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('sr-RS', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
      </View>

      {/* Dnevni Pregled */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Dnevni Pregled</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{consumedCalories}</Text>
            <Text style={styles.statLabel}>/ {dailyCalories} kal</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>dana streak</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalWorkouts}</Text>
            <Text style={styles.statLabel}>treninga</Text>
          </View>
        </View>

        <MacroBar label="Proteini" current={consumedProtein} total={dailyProtein} color={colors.macroProtein} />
        <MacroBar label="Masti" current={consumedFats} total={dailyFats} color={colors.macroFats} />
        <MacroBar label="Ugljikohidrati" current={consumedCarbs} total={dailyCarbs} color={colors.macroCarbs} />
      </View>

      {/* Započni Trening CTA */}
      <TouchableOpacity 
        style={styles.ctaButton}
        onPress={() => navigation.navigate('Workout')}
      >
        <Text style={styles.ctaButtonText}>🔥 Započni Trening</Text>
      </TouchableOpacity>

      {/* Preporučeni Trening */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Preporučeno za danas</Text>
        <View style={styles.workoutRecommendation}>
          <Text style={styles.workoutTitle}>💪 Upper Body Strength</Text>
          <Text style={styles.workoutDetails}>45 min • Srednji nivo • Teretana</Text>
        </View>
      </View>

      {/* Motivacijski Citat */}
      <View style={[styles.card, styles.quoteCard]}>
        <Text style={styles.quote}>"Jedini loš trening je onaj koji nisi uradio."</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  greeting: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  date: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    color: colors.primary,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  macroContainer: {
    marginBottom: spacing.md,
  },
  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  macroLabel: {
    ...typography.bodyRegular,
    color: colors.textPrimary,
  },
  macroValue: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
  },
  macroBarBackground: {
    height: 8,
    backgroundColor: colors.surface2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  macroBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  ctaButton: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  ctaButtonText: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  workoutRecommendation: {
    padding: spacing.md,
    backgroundColor: colors.surface2,
    borderRadius: borderRadius.md,
  },
  workoutTitle: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  workoutDetails: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  quoteCard: {
    backgroundColor: colors.primary,
    marginBottom: spacing.xl,
  },
  quote: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

export default HomeScreen;
