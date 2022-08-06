import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/auth-slice";
import uiSlice from "./slices/ui-slice";
import mainApi from "./api/mainApi";

const store = configureStore({
  reducer: {
    auth: authSlice,
    ui: uiSlice,
    [mainApi.reducerPath]: mainApi.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,and other useful features of `rtk-query`.
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(mainApi.middleware),
});

// Create types called RootState and AppDispatch for our entire store and dispatch function
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
