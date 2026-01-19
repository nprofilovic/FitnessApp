import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  dailyCalories: 2500,
  dailyProtein: 200,
  dailyFats: 65,
  dailyCarbs: 250,
  dailyWater: 8,
  consumedCalories: 0,
  consumedProtein: 0,
  consumedFats: 0,
  consumedCarbs: 0,
  consumedWater: 0,
  meals: [],
};

const nutritionSlice = createSlice({
  name: 'nutrition',
  initialState,
  reducers: {
    addMeal: (state, action) => {
      state.meals.push(action.payload);
      state.consumedCalories += action.payload.calories;
      state.consumedProtein += action.payload.protein;
      state.consumedFats += action.payload.fats;
      state.consumedCarbs += action.payload.carbs;
    },
    addWater: (state) => {
      state.consumedWater += 1;
    },
    resetDaily: (state) => {
      state.consumedCalories = 0;
      state.consumedProtein = 0;
      state.consumedFats = 0;
      state.consumedCarbs = 0;
      state.consumedWater = 0;
      state.meals = [];
    },
  },
});

export const { addMeal, addWater, resetDaily } = nutritionSlice.actions;
export default nutritionSlice.reducer;
