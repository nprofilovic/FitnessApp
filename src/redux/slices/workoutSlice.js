import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentWorkout: null,
  workoutHistory: [],
  exercises: [],
};

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    startWorkout: (state, action) => {
      state.currentWorkout = action.payload;
    },
    endWorkout: (state) => {
      if (state.currentWorkout) {
        state.workoutHistory.push(state.currentWorkout);
        state.currentWorkout = null;
      }
    },
    addExercise: (state, action) => {
      state.exercises.push(action.payload);
    },
  },
});

export const { startWorkout, endWorkout, addExercise } = workoutSlice.actions;
export default workoutSlice.reducer;
