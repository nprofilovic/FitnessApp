// src/redux/store.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistReducer, persistStore } from 'redux-persist';

import nutritionReducer from './slices/nutritionSlice';
import progressReducer from './slices/progressSlice';
import userReducer from './slices/userSlice';
import workoutReducer from './slices/workoutSlice';

// Persist konfiguracija
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['user', 'workout', 'nutrition', 'progress'], // Šta čuvamo
};

// Kombinirani reducer
const rootReducer = combineReducers({
  user: userReducer,
  workout: workoutReducer,
  nutrition: nutritionReducer,
  progress: progressReducer,
});

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Store sa middleware podešavanjima
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignorišemo redux-persist akcije (nisu serializabilne)
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);
