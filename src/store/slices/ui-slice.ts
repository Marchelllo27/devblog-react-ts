import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type TStatus = "error" | "warning" | "info" | "success";

interface IUiState {
  showNotificationBar: boolean;
  text: string;
  status: TStatus;
}

const initialUiSlice: IUiState = {
  showNotificationBar: false,
  text: "",
  status: "info",
};

const uiSlice = createSlice({
  name: "ui",
  initialState: initialUiSlice,
  reducers: {
    openNotificationBar(state, action: PayloadAction<{ text: string; status: TStatus }>) {
      state.showNotificationBar = true;
      state.text = action.payload.text;
      state.status = action.payload.status;
    },
    closeNotificationBar(state) {
      state.showNotificationBar = false;
      state.text = "";
      state.status = "info";
    },
  },
});

export const { openNotificationBar, closeNotificationBar } = uiSlice.actions;

export default uiSlice.reducer;
