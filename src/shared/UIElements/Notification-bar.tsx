import React, { useState } from "react";
import { useAppDispatch } from "../../hooks/redux";
import { closeNotificationBar } from "../../store/slices/ui-slice";
import { useAppSelector } from "../../hooks/redux";

// MUI
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

interface IBar {
  open: boolean;
  text: string;
}

const NotificationBar: React.FC<IBar> = props => {
  const showNotificationBar = useAppSelector(state => state.ui.showNotificationBar);
  const textForNotification = useAppSelector(state => state.ui.text);
  const dispatch = useAppDispatch();

  const handleClose = (event: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") {
      return;
    }

    dispatch(closeNotificationBar());
  };

  const action = (
    <React.Fragment>
      <IconButton size="small" aria-label="close" color="inherit" onClick={handleClose}>
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <div>
      <Snackbar
        open={showNotificationBar}
        autoHideDuration={8000}
        onClose={handleClose}
        message={textForNotification}
        action={action}
      />
    </div>
  );
};

export default NotificationBar;
