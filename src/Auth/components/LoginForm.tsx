import { Link } from "react-router-dom";
import { Field, Formik, Form, FormikHelpers } from "formik";

// MUI IMPORTS
import { Paper, Typography, Button } from "@mui/material";
import { Box } from "@mui/system";
import { AiOutlineUser } from "react-icons/ai";
import CircularProgress from "@mui/material/CircularProgress";

// EXTRA IMPORTS
import { loginSchemaValidation } from "../helpers/validationSchema";
import CustomInput from "./CustomInput";
// STYLES
import classes from "./LoginForm.module.css";
import PasswordInput from "./PasswordInput";

interface LoginFormProps {
  error: string;
  onSubmitForm: (values: ValuesTypes, actions: FormikHelpers<ValuesTypes>) => void;
}

export interface ValuesTypes {
  email: string;
  password: string;
}

const initialValues: ValuesTypes = {
  email: "",
  password: "",
};

const LoginForm: React.FC<LoginFormProps> = props => {
  return (
    <Paper variant="elevation" elevation={3} className={classes.paper}>
      <Box className={classes.lockIconBox}>
        <AiOutlineUser className={classes.lockIcon} />
      </Box>
      <Typography variant="h4" component="h1" m={3} color={"var(--main-color-500)"}>
        Login
      </Typography>

      <Formik
        initialValues={initialValues}
        validationSchema={loginSchemaValidation}
        onSubmit={(values, actions) => props.onSubmitForm(values, actions)}
      >
        {({ isSubmitting }) => (
          <Form className={classes.form}>
            <Field label="Email address" name="email" required component={CustomInput} />

            <Field label="Password" name="password" required component={PasswordInput} />

            <Button variant="contained" className={classes.signupButton} type="submit" disabled={isSubmitting}>
              {isSubmitting ? <CircularProgress /> : "Login!"}
            </Button>
            <p style={{ color: "red" }}>{props.error && props.error}</p>
          </Form>
        )}
      </Formik>
      <div className={classes.wantSignup}>
        <Link to="/signup">
          <p>Don&apos;t have an account?</p>
        </Link>
      </div>
    </Paper>
  );
};

export default LoginForm;
