import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { borderRadius, colors, spacing, typography } from '../src/styles/colors';

export default function WorkoutHistoryScreen() {
  const router = useRouter();
  const { workoutHistory } = useSelector(state => state.workout);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('sr-RS', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateDuration = (startTime) => {
    // Simuliramo trajanje (u realnoj app-i čuvamo i endTime)
    return '45 min'; // Placeholder
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Nazad</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Istorija Treninga</Text>
          <Text style={styles.subtitle}>
            {workoutHistory.length} {workoutHistory.length === 1 ? 'trening' : 'treninga'}
          </Text>
        </View>

        <ScrollView style={styles.scrollView}>
          {workoutHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🏋️</Text>
              <Text style={styles.emptyTitle}>Još nema treninga</Text>
              <Text style={styles.emptyText}>Započni svoj prvi trening!</Text>
            </View>
          ) : (
            workoutHistory.slice().reverse().map((workout, index) => (
              <View key={index} style={styles.workoutCard}>
                <View style={styles.workoutHeader}>
                  <Text style={styles.workoutName}>{workout.name}</Text>
                  <Text style={styles.workoutDate}>
                    {formatDate(workout.startTime)}
                  </Text>
                </View>

                <View style={styles.workoutStats}>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>
                      {workout.exercises?.length || 0}
                    </Text>
                    <Text style={styles.statLabel}>vježbi</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>
                      {calculateDuration(workout.startTime)}
                    </Text>
                    <Text style={styles.statLabel}>trajanje</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>✓</Text>
                    <Text style={styles.statLabel}>završeno</Text>
                  </View>
                </View>

                {/* Lista vježbi */}
                <View style={styles.exercisesList}>
                  {workout.exercises?.slice(0, 3).map((exercise, idx) => (
                    <Text key={idx} style={styles.exerciseItem}>
                      • {exercise.nameSr}
                    </Text>
                  ))}
                  {workout.exercises?.length > 3 && (
                    <Text style={styles.moreExercises}>
                      +{workout.exercises.length - 3} još...
                    </Text>
                  )}
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  backButton: {
    marginBottom: spacing.sm,
  },
  backText: {
    ...typography.bodyLarge,
    color: colors.primary,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xxl * 2,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
  },
  workoutCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  workoutHeader: {
    marginBottom: spacing.md,
  },
  workoutName: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  workoutDate: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  workoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.surface2,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h3,
    color: colors.primary,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  exercisesList: {
    marginTop: spacing.md,
  },
  exerciseItem: {
    ...typography.bodyRegular,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  moreExercises: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
});
