import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface IAuthState {
  isAdmin: boolean;
  isLogged: boolean;
  token: string | null;
}

interface IUser {
  isAdmin: boolean;
  token: string;
}

// GET UserData from localStorage
const user: IUser = JSON.parse(localStorage.getItem("user")!);

const initialAuthState: IAuthState = {
  isAdmin: user?.isAdmin || false,
  isLogged: user?.token ? true : false,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    login(state, action: PayloadAction<IUser>) {
      state.isLogged = true;
      state.isAdmin = action.payload.isAdmin;
      state.token = action.payload.token;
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
