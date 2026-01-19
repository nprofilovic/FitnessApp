// app/(tabs)/nutrition.js
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addWater } from '../../src/redux/slices/nutritionSlice';
import { borderRadius, colors, spacing, typography } from '../../src/styles/colors';

export default function NutritionScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { consumedWater, dailyWater, consumedCalories, dailyCalories, consumedProtein, dailyProtein, consumedFats, dailyFats, consumedCarbs, dailyCarbs, meals } = useSelector(state => state.nutrition);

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
      <View style={styles.header}>
        <Text style={styles.title}>Ishrana</Text>
        <Text style={styles.subtitle}>Praćenje kalorija i makroa</Text>
      </View>

      {/* Dnevni Kalorijski Cilj */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔥 Dnevni Kalorije</Text>
        <View style={styles.calorieDisplay}>
          <Text style={styles.calorieNumber}>{consumedCalories}</Text>
          <Text style={styles.calorieTotal}>/ {dailyCalories} kal</Text>
        </View>
        
        <MacroBar label="Proteini" current={consumedProtein} total={dailyProtein} color={colors.macroProtein} />
        <MacroBar label="Masti" current={consumedFats} total={dailyFats} color={colors.macroFats} />
        <MacroBar label="Ugljikohidrati" current={consumedCarbs} total={dailyCarbs} color={colors.macroCarbs} />
      </View>

      {/* Unos Vode */}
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

      {/* Obroci */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>🍽️ Danas uneto</Text>
          <TouchableOpacity onPress={() => router.push('/add-meal')}>
            <Text style={styles.addMealLink}>+ Dodaj obrok</Text>
          </TouchableOpacity>
        </View>

        {meals.length === 0 ? (
          <View style={styles.emptyMeals}>
            <Text style={styles.emptyMealsText}>Još nema unetih obroka</Text>
          </View>
        ) : (
          meals.map((meal, index) => (
            <View key={index} style={styles.mealItem}>
              <View>
                <Text style={styles.mealName}>{meal.name}</Text>
                <Text style={styles.mealMacros}>
                  P: {meal.protein}g • M: {meal.fats}g • U: {meal.carbs}g
                </Text>
              </View>
              <Text style={styles.mealCal}>{meal.calories} kal</Text>
            </View>
          ))
        )}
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
  subtitle: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginTop: spacing.xs,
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addMealLink: {
    ...typography.bodyRegular,
    color: colors.primary,
  },
  calorieDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  calorieNumber: {
    ...typography.h1,
    fontSize: 48,
    color: colors.primary,
  },
  calorieTotal: {
    ...typography.h3,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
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
  emptyMeals: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyMealsText: {
    ...typography.bodyRegular,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface2,
  },
  mealName: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  mealMacros: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  mealCal: {
    ...typography.h4,
    color: colors.primary,
  },
});
