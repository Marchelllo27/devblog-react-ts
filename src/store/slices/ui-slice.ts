import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface IUiState {
  showNotificationBar: boolean;
  text: string;
}

const initialUiSlice: IUiState = {
  showNotificationBar: false,
  text: "",
};

const uiSlice = createSlice({
  name: "ui",
  initialState: initialUiSlice,
  reducers: {
    showNotificationBar(state, action: PayloadAction<string>) {
      state.showNotificationBar = true;
      state.text = action.payload;
    },
    closeNotificationBar(state) {
      state.showNotificationBar = false;
    },
  },
});

export const { showNotificationBar, closeNotificationBar } = uiSlice.actions;

export default uiSlice.reducer;
