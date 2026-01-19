import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, colors, spacing, typography } from '../../src/styles/colors';

export default function WorkoutScreen() {
  const router = useRouter();

  const workoutPrograms = [
    { 
      id: 'upperBody', 
      name: '💪 Upper Body', 
      nameSr: 'Gornji deo tela',
      duration: '45 min', 
      level: 'Srednji',
      exercises: 5
    },
    { 
      id: 'lowerBody', 
      name: '🦵 Lower Body', 
      nameSr: 'Donji deo tela',
      duration: '50 min', 
      level: 'Napredni',
      exercises: 5
    },
    { 
      id: 'fullBody', 
      name: '🔥 Full Body', 
      nameSr: 'Celo telo',
      duration: '60 min', 
      level: 'Srednji',
      exercises: 3
    },
    { 
      id: 'hiit', 
      name: '⚡ HIIT', 
      nameSr: 'HIIT Cardio',
      duration: '30 min', 
      level: 'Napredni',
      exercises: 3
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Treninzi</Text>
        <Text style={styles.subtitle}>Izaberi svoj program</Text>
      </View>

      {workoutPrograms.map(program => (
        <TouchableOpacity 
          key={program.id} 
          style={styles.programCard}
          onPress={() => router.push({
            pathname: '/workout-detail',
            params: { workoutId: program.id }
          })}
        >
          <Text style={styles.programName}>{program.name} {program.nameSr}</Text>
          <View style={styles.programDetails}>
            <Text style={styles.programInfo}>⏱️ {program.duration}</Text>
            <Text style={styles.programInfo}>📊 {program.level}</Text>
            <Text style={styles.programInfo}>🏋️ {program.exercises} vježbi</Text>
          </View>
        </TouchableOpacity>
      ))}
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
  subtitle: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  programCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  programName: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  programDetails: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  programInfo: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
