import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { addMeal } from '../src/redux/slices/nutritionSlice';
import { borderRadius, colors, spacing, typography } from '../src/styles/colors';

export default function AddMealScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [mealName, setMealName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [fats, setFats] = useState('');
  const [carbs, setCarbs] = useState('');

  const handleAddMeal = () => {
    if (!mealName || !calories) {
      Alert.alert('Greška', 'Unesite naziv i kalorije obroka');
      return;
    }

    dispatch(addMeal({
      name: mealName,
      calories: parseInt(calories) || 0,
      protein: parseInt(protein) || 0,
      fats: parseInt(fats) || 0,
      carbs: parseInt(carbs) || 0,
      timestamp: new Date().toISOString(),
    }));

    Alert.alert('Uspeh! ✅', 'Obrok je dodat', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Nazad</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Dodaj Obrok</Text>
          <Text style={styles.subtitle}>Unesite informacije o obroku</Text>
        </View>

        <View style={styles.form}>
          {/* Naziv obroka */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>🍽️ Naziv Obroka</Text>
            <TextInput
              style={styles.input}
              value={mealName}
              onChangeText={setMealName}
              placeholder="npr. Piletina sa pirinčem"
              placeholderTextColor={colors.textMuted}
            />
          </View>

          {/* Kalorije */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>🔥 Kalorije</Text>
            <TextInput
              style={styles.input}
              value={calories}
              onChangeText={setCalories}
              placeholder="npr. 450"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </View>

          {/* Makronutrijenti */}
          <Text style={styles.sectionTitle}>Makronutrijenti (opciono)</Text>

          <View style={styles.macroRow}>
            <View style={[styles.inputGroup, styles.macroInput]}>
              <Text style={styles.label}>💪 Proteini (g)</Text>
              <TextInput
                style={styles.input}
                value={protein}
                onChangeText={setProtein}
                placeholder="0"
                placeholderTextColor={colors.textMuted}
                keyboardType="numeric"
              />
            </View>

            <View style={[styles.inputGroup, styles.macroInput]}>
              <Text style={styles.label}>🥑 Masti (g)</Text>
              <TextInput
                style={styles.input}
                value={fats}
                onChangeText={setFats}
                placeholder="0"
                placeholderTextColor={colors.textMuted}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>🍞 Ugljikohidrati (g)</Text>
            <TextInput
              style={styles.input}
              value={carbs}
              onChangeText={setCarbs}
              placeholder="0"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </View>

          {/* Dugmad */}
          <TouchableOpacity style={styles.addButton} onPress={handleAddMeal}>
            <Text style={styles.addButtonText}>✓ Dodaj Obrok</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
            <Text style={styles.cancelButtonText}>Otkaži</Text>
          </TouchableOpacity>
        </View>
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
  form: {
    padding: spacing.lg,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  macroRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  macroInput: {
    flex: 1,
  },
  addButton: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  addButtonText: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  cancelButton: {
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  cancelButtonText: {
    ...typography.bodyRegular,
    color: colors.textMuted,
  },
});
