import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormikHelpers } from "formik";
import { useAppDispatch } from "../../hooks/redux";
import { login } from "../../store/slices/auth-slice";
import { openNotificationBar } from "../../store/slices/ui-slice";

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
      dispatch(openNotificationBar({ text: "You have been successfully logged in :) !", status: "success" }));
    } catch (error) {
      if (error instanceof Error) {
        if (error.message !== "Invalid Credentials.Please try again.") {
          return dispatch(openNotificationBar({ text: "Something went wrong, please try again.", status: "error" }));
        }

        return setError(error.message);
      }
    }

    navigate("/");
    actions.resetForm();
  };

  return <LoginForm onSubmitForm={submitFormHandler} error={error} />;
};

export default Auth;
