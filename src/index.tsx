import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { StyledEngineProvider } from "@mui/material";
import MUIThemeProvider from "./theme";
import { Provider } from "react-redux";
import store from "./store/store";

import UIContextProvider from "./store/UIContextProvider";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <UIContextProvider>
          <StyledEngineProvider injectFirst>
            <MUIThemeProvider>
              <App />
            </MUIThemeProvider>
          </StyledEngineProvider>
        </UIContextProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
