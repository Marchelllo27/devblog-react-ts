import { useState } from "react";
import { Field, Formik, Form, FormikHelpers } from "formik";

// MUI IMPORTS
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
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { FormGroup, Checkbox, FormControlLabel } from "@mui/material";
// EXTRA IMPORTS
import schemaValidation from "../helpers/validationSchema";
import PasswordField from "./PasswordInput";
import CustomInput from "./CustomInput";
import {
  FormValuesTypes,
  initialValues,
  SignUpFormProps,
} from "../helpers/util";
// STYLES
import classes from "./SignupForm.module.css";
import PasswordInput from "./PasswordInput";

const SignupForm: React.FC<SignUpFormProps> = props => {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(prevState => !prevState);
  };

  // const [checked, setChecked] = useState(true);
  // const handleCheck = () => {
  //   setChecked(prevState => !prevState);
  // };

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

        <Formik
          initialValues={initialValues}
          validationSchema={schemaValidation}
          onSubmit={(values, actions) => props.onSubmitForm(values, actions)}
        >
          {({ isSubmitting }) => (
            <Form className={classes.form}>
              <Box className={classes.nameControl}>
                <Field
                  label="First Name"
                  name="firstname"
                  component={CustomInput}
                  required
                />

                <Field
                  label="Last Name"
                  name="lastname"
                  required
                  component={CustomInput}
                />
              </Box>

              <Field
                label="Email address"
                name="email"
                required
                component={CustomInput}
              />

              <Field
                label="Password"
                name="password"
                required
                component={PasswordInput}
              />

              <Field
                label="Confirm Password"
                name="confirmPassword"
                required
                component={PasswordInput}
              />

              <Field
                label="Phone Number"
                name="phoneNumber"
                required
                component={CustomInput}
              />

              {/* <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={checked}
                  onChange={handleCheck}
                  sx={{
                    "&.Mui-checked": {
                      color: "var(--secondary-color-500)",
                    },
                  }}
                />
              }
              label="I accept the terms and conditions."
            />
          </FormGroup> */}

              <Button
                variant="contained"
                className={classes.signupButton}
                type="submit"
                disabled={isSubmitting}
              >
                Sign Up!
              </Button>
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  );
};

export default SignupForm;
