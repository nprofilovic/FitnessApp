import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addWater } from '../redux/slices/nutritionSlice';
import { borderRadius, colors, spacing, typography } from '../styles/colors';

const NutritionScreen = () => {
  const dispatch = useDispatch();
  const { consumedWater, dailyWater } = useSelector(state => state.nutrition);

  const meals = [
    { id: 1, name: 'Doručak', calories: 0 },
    { id: 2, name: 'Ručak', calories: 0 },
    { id: 3, name: 'Večera', calories: 0 },
    { id: 4, name: 'Užina', calories: 0 },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ishrana</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>💧 Unos Vode</Text>
        <Text style={styles.waterCount}>{consumedWater} / {dailyWater} čaša</Text>
        <TouchableOpacity 
          style={styles.addWaterButton}
          onPress={() => dispatch(addWater())}
        >
          <Text style={styles.addWaterText}>+ Dodaj čašu vode</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🍽️ Obroci</Text>
        {meals.map(meal => (
          <View key={meal.id} style={styles.mealItem}>
            <Text style={styles.mealName}>{meal.name}</Text>
            <Text style={styles.mealCal}>{meal.calories} kal</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.addMealButton}>
          <Text style={styles.addMealText}>+ Dodaj obrok</Text>
        </TouchableOpacity>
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
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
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
  waterCount: {
    ...typography.h2,
    color: colors.secondary,
    textAlign: 'center',
    marginVertical: spacing.md,
  },
  addWaterButton: {
    backgroundColor: colors.secondary,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  addWaterText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface2,
  },
  mealName: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  mealCal: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
  },
  addMealButton: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  addMealText: {
    ...typography.bodyRegular,
    color: colors.primary,
  },
});

export default NutritionScreen;
