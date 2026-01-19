// app/workout-detail.js
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { workoutPrograms } from '../src/data/exercises';
import { startWorkout } from '../src/redux/slices/workoutSlice';
import { borderRadius, colors, spacing, typography } from '../src/styles/colors';

export default function WorkoutDetailScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { workoutId } = useLocalSearchParams();

  const workout = workoutPrograms[workoutId];

  if (!workout) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Trening nije pronađen</Text>
      </SafeAreaView>
    );
  }

  const handleStartWorkout = () => {
    dispatch(startWorkout({
      id: workout.id,
      name: workout.name,
      exercises: workout.exercises,
      startTime: new Date().toISOString(),
    }));
    
    router.push({
      pathname: '/exercise-tracking',
      params: { workoutId: workout.id }
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{workout.name}</Text>
          <View style={styles.metaContainer}>
            <Text style={styles.metaText}>⏱️ {workout.duration} min</Text>
            <Text style={styles.metaText}>📊 {workout.level}</Text>
            <Text style={styles.metaText}>🏋️ {workout.exercises.length} vježbi</Text>
          </View>
        </View>

        <View style={styles.exercisesContainer}>
          <Text style={styles.sectionTitle}>Vježbe u treningu:</Text>
          
          {workout.exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <Text style={styles.exerciseNumber}>{index + 1}</Text>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{exercise.nameSr}</Text>
                  <Text style={styles.exerciseDetail}>
                    {exercise.sets} x {exercise.reps} ponavljanja
                  </Text>
                  <Text style={styles.exerciseDetail}>
                    💪 {exercise.muscleGroupSr} • 🔧 {exercise.equipment}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.startButton}
          onPress={handleStartWorkout}
        >
          <Text style={styles.startButtonText}>🔥 Započni Trening</Text>
        </TouchableOpacity>

        <View style={styles.spacer} />
      </ScrollView>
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
    backgroundColor: colors.surface,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  metaContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metaText: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
  },
  exercisesContainer: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  exerciseCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  exerciseHeader: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  exerciseNumber: {
    ...typography.h2,
    color: colors.primary,
    width: 40,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  exerciseDetail: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  startButton: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  startButtonText: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  spacer: {
    height: spacing.xl,
  },
  errorText: {
    ...typography.h3,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
