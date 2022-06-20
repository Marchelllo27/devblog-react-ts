import { Field, Formik, Form } from "formik";
import { Link } from "react-router-dom";
// MUI IMPORTS
import { Paper, Typography, Button } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { Box } from "@mui/system";
// EXTRA IMPORTS
import CustomInput from "./CustomInput";
import CheckboxInput from "./ChechboxInput";
import PasswordInput from "./PasswordInput";
import { initialValues, SignUpFormProps } from "../helpers/util";
import schemaValidation from "../helpers/validationSchema";
// STYLES
import classes from "./SignupForm.module.css";

const SignupForm: React.FC<SignUpFormProps> = props => {
  return (
      <Paper variant="elevation" elevation={3} className={classes.paper}>
        <Box className={classes.lockIconBox}>
          <LockIcon className={classes.lockIcon} />
        </Box>
        <Typography
          variant="h4"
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

              <Field
                label="I accept the terms and conditions."
                name="terms"
                component={CheckboxInput}
              />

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
              <div className={classes.wantSignup}>
                <Link to="/login">
                  Have an account?
                  <em style={{ fontWeight: "600" }}>Please Login! &larr;</em>
                </Link>
              </div>
      </Paper>
  );
};

export default SignupForm;
