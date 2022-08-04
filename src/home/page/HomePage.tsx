import { Avatar, Typography } from "@mui/material";
import { Box } from "@mui/system";

import NotificationBar from "../../shared/UIElements/Notification-bar";
import classes from "./HomePage.module.css";

const HomePage = () => {
  return (
    <section>
      <Avatar alt="My Photo - Tofan Marc" src="/me1.jpg" className={classes.avatar} />
      <Box className={classes.text}>
        <Typography variant="h4" component="h1">
          Hi, I'm Marc
        </Typography>
        <Typography variant="body2" component="p">
          I blog about web development - especially fullstack javascript!
        </Typography>
      </Box>
    </section>
  );
};

export default HomePage;
