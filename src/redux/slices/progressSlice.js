import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  weight: [],
  measurements: [],
  totalWorkouts: 0,
  currentStreak: 0,
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    addWeight: (state, action) => {
      state.weight.push(action.payload);
    },
    addMeasurement: (state, action) => {
      state.measurements.push(action.payload);
    },
    incrementWorkouts: (state) => {
      state.totalWorkouts += 1;
    },
    updateStreak: (state, action) => {
      state.currentStreak = action.payload;
    },
  },
});

export const { addWeight, addMeasurement, incrementWorkouts, updateStreak } = progressSlice.actions;
export default progressSlice.reducer;
