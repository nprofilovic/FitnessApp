import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, colors, spacing, typography } from '../styles/colors';

const WorkoutScreen = () => {
  const workoutPrograms = [
    { id: 1, name: '💪 Upper Body', duration: '45 min', level: 'Srednji' },
    { id: 2, name: '🦵 Lower Body', duration: '50 min', level: 'Napredni' },
    { id: 3, name: '🔥 Full Body', duration: '60 min', level: 'Srednji' },
    { id: 4, name: '⚡ HIIT', duration: '30 min', level: 'Napredni' },
    { id: 5, name: '🏃 Cardio', duration: '40 min', level: 'Početnik' },
    { id: 6, name: '🧘 Yoga', duration: '35 min', level: 'Početnik' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Treninzi</Text>
        <Text style={styles.subtitle}>Izaberi svoj program</Text>
      </View>

      {workoutPrograms.map(program => (
        <TouchableOpacity key={program.id} style={styles.programCard}>
          <Text style={styles.programName}>{program.name}</Text>
          <View style={styles.programDetails}>
            <Text style={styles.programInfo}>⏱️ {program.duration}</Text>
            <Text style={styles.programInfo}>📊 {program.level}</Text>
          </View>
        </TouchableOpacity>
      ))}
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

export default WorkoutScreen;
