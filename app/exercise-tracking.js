// app/exercise-tracking.js
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { workoutPrograms } from '../src/data/exercises';
import { incrementWorkouts } from '../src/redux/slices/progressSlice';
import { endWorkout } from '../src/redux/slices/workoutSlice';
import { borderRadius, colors, spacing, typography } from '../src/styles/colors';

export default function ExerciseTrackingScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { workoutId } = useLocalSearchParams();

  const workout = workoutPrograms[workoutId];
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [isResting, setIsResting] = useState(false);
  const [restTimeLeft, setRestTimeLeft] = useState(0);

  const currentExercise = workout.exercises[currentExerciseIndex];
  const totalExercises = workout.exercises.length;
  const progress = ((currentExerciseIndex + 1) / totalExercises) * 100;

  useEffect(() => {
    let interval;
    if (isResting && restTimeLeft > 0) {
      interval = setInterval(() => {
        setRestTimeLeft(prev => {
          if (prev <= 1) {
            setIsResting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeLeft]);

  const handleSetComplete = () => {
    if (currentSet < currentExercise.sets) {
      setCurrentSet(currentSet + 1);
      setIsResting(true);
      setRestTimeLeft(currentExercise.restTime);
      setReps('');
    } else {
      handleExerciseComplete();
    }
  };

  const handleExerciseComplete = () => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(1);
      setWeight('');
      setReps('');
      setIsResting(false);
    } else {
      handleWorkoutComplete();
    }
  };

  const handleWorkoutComplete = () => {
    dispatch(endWorkout());
    dispatch(incrementWorkouts());
    
    Alert.alert(
      'Čestitamo! 🎉',
      'Uspješno ste završili trening!',
      [
        {
          text: 'OK',
          onPress: () => router.push('/(tabs)')
        }
      ]
    );
  };

  const handleSkipExercise = () => {
    Alert.alert(
      'Preskoči vježbu?',
      'Da li ste sigurni?',
      [
        { text: 'Ne', style: 'cancel' },
        { 
          text: 'Da', 
          onPress: handleExerciseComplete,
          style: 'destructive'
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            Vježba {currentExerciseIndex + 1} od {totalExercises}
          </Text>
        </View>

        {/* Exercise Info */}
        <View style={styles.exerciseContainer}>
          <Text style={styles.exerciseName}>{currentExercise.nameSr}</Text>
          <Text style={styles.muscleGroup}>💪 {currentExercise.muscleGroupSr}</Text>
          
          <View style={styles.setInfo}>
            <Text style={styles.setInfoText}>
              Set {currentSet} / {currentExercise.sets}
            </Text>
            <Text style={styles.setInfoText}>
              {currentExercise.reps} ponavljanja
            </Text>
          </View>
        </View>

        {/* Rest Timer */}
        {isResting ? (
          <View style={styles.restContainer}>
            <Text style={styles.restTitle}>Odmor</Text>
            <Text style={styles.restTimer}>{restTimeLeft}s</Text>
            <TouchableOpacity 
              style={styles.skipRestButton}
              onPress={() => {
                setIsResting(false);
                setRestTimeLeft(0);
              }}
            >
              <Text style={styles.skipRestText}>Preskoči odmor</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.inputContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Težina (kg)</Text>
              <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={colors.textMuted}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Ponavljanja</Text>
              <TextInput
                style={styles.input}
                value={reps}
                onChangeText={setReps}
                keyboardType="numeric"
                placeholder={currentExercise.reps.toString()}
                placeholderTextColor={colors.textMuted}
              />
            </View>
          </View>
        )}

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          {!isResting && (
            <TouchableOpacity 
              style={styles.completeButton}
              onPress={handleSetComplete}
            >
              <Text style={styles.completeButtonText}>
                ✓ Završi Set
              </Text>
            </TouchableOpacity>
          )}

          <View style={styles.secondaryButtons}>
            <TouchableOpacity 
              style={styles.skipButton}
              onPress={handleSkipExercise}
            >
              <Text style={styles.skipButtonText}>Preskoči vježbu</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.endButton}
              onPress={() => {
                Alert.alert(
                  'Završi trening?',
                  'Da li ste sigurni?',
                  [
                    { text: 'Ne', style: 'cancel' },
                    { 
                      text: 'Da', 
                      onPress: handleWorkoutComplete,
                      style: 'destructive'
                    }
                  ]
                );
              }}
            >
              <Text style={styles.endButtonText}>Završi trening</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    backgroundColor: colors.background,  // ← PROMENJENO SA colors.surface
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  progressContainer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.surface2,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  progressText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  exerciseContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  exerciseName: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  muscleGroup: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  setInfo: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginTop: spacing.lg,
  },
  setInfoText: {
    ...typography.h3,
    color: colors.primary,
  },
  restContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  restTitle: {
    ...typography.h2,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  restTimer: {
    fontSize: 80,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xl,
  },
  skipRestButton: {
    padding: spacing.md,
  },
  skipRestText: {
    ...typography.bodyLarge,
    color: colors.secondary,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.xl,
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  buttonContainer: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  completeButton: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  completeButtonText: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  secondaryButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  skipButton: {
    flex: 1,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  skipButtonText: {
    ...typography.bodyRegular,
    color: colors.textMuted,
  },
  endButton: {
    flex: 1,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  endButtonText: {
    ...typography.bodyRegular,
    color: colors.error,
  },
});
