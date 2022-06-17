import { useState } from "react";
import {
  Paper,
  Container,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { Box } from "@mui/system";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";

import classes from "./SignupForm.module.css";

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [checked, setChecked] = useState(true);

  const handleCheck = () => {
    setChecked(prevState => !prevState);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleClickShowPassword = () => {
    setShowPassword(prevState => !prevState);
  };

  return (
    <Container className={classes.container} maxWidth="xs">
      <Paper variant="elevation" elevation={3} className={classes.paper}>
        <Box className={classes.lockIconBox}>
          <LockIcon className={classes.lockIcon} />
        </Box>
        <Typography
          variant="h5"
          component="h1"
          m={3}
          color={"var(--main-color-500)"}
        >
          Sign up
        </Typography>

        <form className={classes.form}>
          <Box className={classes.nameControl}>
            <TextField
              label="First Name"
              type="text"
              id="firstName"
              name="firstName"
              required
            />
            <TextField
              label="Last Name"
              type="text"
              id="lastName"
              name="lastName"
              required
            />
          </Box>

          <TextField
            label="Email"
            type="email"
            id="email"
            name="email"
            required
          />
          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={password}
            onChange={handleChange}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            required
          />
          <TextField
            label="Phone Number"
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            required
          />

          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={checked}
                  onChange={handleCheck}
                  defaultChecked
                  sx={{
                    "&.Mui-checked": {
                      "color": "var(--secondary-color-500)",
                    },
                  }}
                />
              }
              label="I want to receive inspiration, marketing promotions and updates via email."
            />
          </FormGroup>

          <Button variant="contained" className={classes.signupButton}>
            Sign Up!
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupForm;
