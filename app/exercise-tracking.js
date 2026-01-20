import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import ExerciseMedia from '../src/components/ExerciseMedia';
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
      handleNextExercise();
    }
  };

  const handleNextExercise = () => {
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

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setCurrentSet(1);
      setWeight('');
      setReps('');
      setIsResting(false);
    } else {
      Alert.alert('Već si na prvoj vježbi', 'Ne možeš se vratiti nazad.');
    }
  };

  const handleSkipExercise = () => {
    Alert.alert(
      'Preskoči vježbu?',
      `Da li želiš da preskočiš "${currentExercise.nameSr}"?`,
      [
        { text: 'Ne', style: 'cancel' },
        { 
          text: 'Da, preskoči', 
          onPress: handleNextExercise,
          style: 'destructive'
        }
      ]
    );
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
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

        {/* Media - Video/Slika */}
        {!isResting && (
          <View style={styles.mediaContainer}>
            <ExerciseMedia exercise={currentExercise} />
          </View>
        )}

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

          {/* Navigacioni dugmići - Prethodna/Sledeća */}
          <View style={styles.navigationButtons}>
            <TouchableOpacity 
              style={[
                styles.navButton, 
                currentExerciseIndex === 0 && styles.navButtonDisabled
              ]}
              onPress={handlePreviousExercise}
              disabled={currentExerciseIndex === 0}
            >
              <Text style={[
                styles.navButtonText,
                currentExerciseIndex === 0 && styles.navButtonTextDisabled
              ]}>
                ← Prethodna
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.skipButton}
              onPress={handleSkipExercise}
            >
              <Text style={styles.skipButtonText}>⏭️ Preskoči</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.navButton}
              onPress={handleNextExercise}
            >
              <Text style={styles.navButtonText}>Sledeća →</Text>
            </TouchableOpacity>
          </View>

          {/* Kraj treninga */}
          <TouchableOpacity 
            style={styles.endButton}
            onPress={() => {
              Alert.alert(
                'Završi trening?',
                'Da li ste sigurni da želite da završite trening?',
                [
                  { text: 'Ne', style: 'cancel' },
                  { 
                    text: 'Da, završi', 
                    onPress: handleWorkoutComplete,
                    style: 'destructive'
                  }
                ]
              );
            }}
          >
            <Text style={styles.endButtonText}>🏁 Završi Trening</Text>
          </TouchableOpacity>
        </View>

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
  mediaContainer: {
    paddingHorizontal: spacing.lg,
  },
  restContainer: {
    minHeight: 300,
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
  navigationButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  navButton: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  navButtonDisabled: {
    backgroundColor: colors.surface2,
    borderColor: colors.textMuted,
  },
  navButtonText: {
    ...typography.bodyLarge,
    color: colors.secondary,
    fontWeight: 'bold',
  },
  navButtonTextDisabled: {
    color: colors.textMuted,
  },
  skipButton: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  skipButtonText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  endButton: {
    padding: spacing.lg,
    backgroundColor: colors.error,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  endButtonText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  spacer: {
    height: spacing.xxl,
  },
});
