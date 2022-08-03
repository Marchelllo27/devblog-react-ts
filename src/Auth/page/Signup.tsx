import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormikHelpers } from "formik";
import SignupForm from "../components/SignupForm";
import { FormValuesTypes } from "../helpers/util";
import httpRequest from "../../utils/httpRequest";

const Signup = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (values: FormValuesTypes, actions: FormikHelpers<FormValuesTypes>) => {
    let response;
    try {
      response = await httpRequest(`${process.env.REACT_APP_API}/users`, "POST", values, {
        "Content-Type": "application/json",
      });
    } catch (error) {
      if (error instanceof Error) {
        return setError("Can't sign up you. Something went wrong on the server.");
      }
    }

    if (response.status === 400 && response.errors) {
      const { param, msg } = response.errors[0];
      return actions.setFieldError(param, msg);
    }

    if (response.status === 422 && response.message) {
      return actions.setFieldError("email", response.message);
    }

    navigate("/");
    actions.resetForm();
  };

  return <SignupForm onSubmitForm={submitHandler} error={error} />;
};

export default Signup;
