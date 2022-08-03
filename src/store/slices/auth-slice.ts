import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

const initialAuthState = {
  isLogged: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    login(state) {
      state.isLogged = true;
    },

    logout(state) {
      state.isLogged = false;
    },
  },
});

export const { login, logout } = authSlice.actions;

export const selectIsLogged = (state: RootState) => state.auth.isLogged;

export default authSlice.reducer;
