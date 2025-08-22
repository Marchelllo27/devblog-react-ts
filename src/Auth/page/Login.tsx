import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FormikHelpers } from "formik";

// EXTRA
import { useAppDispatch } from "../../hooks/redux";
import { login } from "../../store/slices/auth-slice";
import { openNotificationBar } from "../../store/slices/ui-slice";
import { ValuesTypes } from "../components/LoginForm";
import LoginForm from "../components/LoginForm";
import { useLoginUserMutation } from "../../store/api/auth-endpoints";

const Auth: React.FC = () => {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [startLoginUser, { data: fetchedUserData, isLoading, isError, error }] = useLoginUserMutation();

  useEffect(() => {
    if (fetchedUserData) {
      const { token, isAdmin } = fetchedUserData;
      localStorage.setItem("user", JSON.stringify({ token, isAdmin }));
      dispatch(login({ token, isAdmin }));
    }

    if (error) {
      if (error && "data" in error) {
        setErrorMsg(error.data.message);
      }
    }
  }, [fetchedUserData, error, dispatch]);

  const submitFormHandler = async (values: ValuesTypes, actions: FormikHelpers<ValuesTypes>) => {
    const response = await startLoginUser(values);
    // if (!response || response.error) return;

    navigate("/");
    actions.resetForm();
  };

  return <LoginForm onSubmitForm={submitFormHandler} error={errorMsg} />;
};

export default Auth;

// const submitFormHandler = async (values: ValuesTypes, actions: FormikHelpers<ValuesTypes>) => {
//   try {
//     const { token, isAdmin } = await httpRequest(`${process.env.REACT_APP_API}/users/login`, "POST", values, {
//       "Content-Type": "application/json",
//     });

//     dispatch(login({ token, isAdmin }));
//     dispatch(openNotificationBar({ text: "You have been successfully logged in :) !", status: "success" }));
//   } catch (error) {
//     if (error instanceof Error) {
//       if (error.message !== "Invalid Credentials.Please try again.") {
//         return dispatch(openNotificationBar({ text: "Something went wrong, please try again.", status: "error" }));
//       }

//       return setError(error.message);
//     }
//   }

//   navigate("/");
//   actions.resetForm();
// };
