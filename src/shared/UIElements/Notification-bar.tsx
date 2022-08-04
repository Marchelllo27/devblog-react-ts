import React from "react";
import { closeNotificationBar } from "../../store/slices/ui-slice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";

// MUI
import Slide, { SlideProps } from "@mui/material/Slide";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const NotificationBar: React.FC = props => {
  const showNotificationBar = useAppSelector(state => state.ui.showNotificationBar);
  const textForNotification = useAppSelector(state => state.ui.text);
  const status = useAppSelector(state => state.ui.status);
  const dispatch = useAppDispatch();

  const handleClose = (event: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") {
      return;
    }

    dispatch(closeNotificationBar());
  };

  function SlideTransition(props: SlideProps) {
    return <Slide {...props} direction="up" timeout={500} />;
  }

  return (
    <Snackbar
      open={showNotificationBar}
      autoHideDuration={8000}
      onClose={handleClose}
      TransitionComponent={SlideTransition}
      // message={"some message"}
      key={SlideTransition.name}
    >
      <MuiAlert elevation={6} variant="filled" onClose={handleClose} severity={status} sx={{ width: "100%" }}>
        {textForNotification}
      </MuiAlert>
    </Snackbar>
  );
};

export default NotificationBar;
