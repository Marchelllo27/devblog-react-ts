import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface IAuthState {
  isAdmin: boolean;
  isLogged: boolean;
  token: string | null;
}

const initialAuthState: IAuthState = {
  isAdmin: false,
  isLogged: false,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    login(state, action: PayloadAction<{ token: string; isAdmin: boolean }>) {
      state.isLogged = true;
      state.token = action.payload.token;
      state.isAdmin = action.payload.isAdmin;
    },

    logout(state) {
      state.isLogged = false;
      state.isAdmin = false;
      state.token = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export const selectIsLogged = (state: RootState) => state.auth.isLogged;

export default authSlice.reducer;
