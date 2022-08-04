import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormikHelpers } from "formik";
import { useAppDispatch } from "../../hooks/redux";
import { login } from "../../store/slices/auth-slice";
import { showNotificationBar } from "../../store/slices/ui-slice";

// EXTRA
import { ValuesTypes } from "../components/LoginForm";
import LoginForm from "../components/LoginForm";
import httpRequest from "../../utils/httpRequest";

const Auth: React.FC = props => {
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const submitFormHandler = async (values: ValuesTypes, actions: FormikHelpers<ValuesTypes>) => {
    try {
      const { token, isAdmin } = await httpRequest(`${process.env.REACT_APP_API}/users/login`, "POST", values, {
        "Content-Type": "application/json",
      });
      dispatch(login({ token, isAdmin }));
      dispatch(showNotificationBar("You have been successfully signed up!"));
    } catch (error) {
      if (error instanceof Error) {
        return setError(error.message);
      }
    }

    navigate("/");
    actions.resetForm();
  };

  return <LoginForm onSubmitForm={submitFormHandler} error={error} />;
};

export default Auth;
