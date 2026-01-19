import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  userData: null,
  fitnessGoal: null,
  fitnessLevel: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.userData = action.payload;
      state.isAuthenticated = true;
    },
    setFitnessGoal: (state, action) => {
      state.fitnessGoal = action.payload;
    },
    setFitnessLevel: (state, action) => {
      state.fitnessLevel = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.userData = null;
    },
  },
});

export const { setUser, setFitnessGoal, setFitnessLevel, logout } = userSlice.actions;
export default userSlice.reducer;
