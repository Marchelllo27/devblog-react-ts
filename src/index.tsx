import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { StyledEngineProvider } from "@mui/material";
import MUIThemeProvider from "./theme";

import UIContextProvider from "./store/UIContextProvider";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <UIContextProvider>
        <StyledEngineProvider injectFirst>
          <MUIThemeProvider>
            <App />
          </MUIThemeProvider>
        </StyledEngineProvider>
      </UIContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);
