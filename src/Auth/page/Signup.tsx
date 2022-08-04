import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormikHelpers } from "formik";

// MY IMPORTS
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { openNotificationBar } from "../../store/slices/ui-slice";
import SignupForm from "../components/SignupForm";
import { FormValuesTypes } from "../helpers/util";
import httpRequest from "../../utils/httpRequest";

const Signup = () => {
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const submitHandler = async (values: FormValuesTypes, actions: FormikHelpers<FormValuesTypes>) => {
    let response;
    try {
      response = await httpRequest(`${process.env.REACT_APP_API}/users`, "POST", values, {
        "Content-Type": "application/json",
      });
    } catch (error) {
      dispatch(openNotificationBar({ text: "Something went wrong, please try again.", status: "error" }));
    }

    if (response.errors) {
      const { param, msg } = response.errors[0];
      return actions.setFieldError(param, msg);
    }

    navigate("/login");
    actions.resetForm();
  };

  return <SignupForm onSubmitForm={submitHandler} error={error} />;
};

export default Signup;
