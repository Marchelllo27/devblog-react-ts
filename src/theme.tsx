import React from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import { teal, grey } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: teal[400],
    },
    secondary: {
      main: grey[700],
    },
  },
});

interface Props {
  children: React.ReactNode;
}

const MUIThemeProvider: React.FC<Props> = props => {
  return <ThemeProvider theme={theme}>{props.children}</ThemeProvider>;
};

export default MUIThemeProvider;
