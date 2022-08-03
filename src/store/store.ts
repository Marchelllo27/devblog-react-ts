import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/auth-slice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
  },
});

// Create types called RootState and AppDispatch for our entire store and dispatch function
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
