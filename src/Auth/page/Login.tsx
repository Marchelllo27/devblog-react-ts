// import { userInputType } from "../components/LoginForm";
import { ValuesTypes } from "../components/LoginForm";
import LoginForm from "../components/LoginForm";
import { FormikHelpers } from "formik";

const Auth: React.FC = props => {
  const submitFormHandler = (
    values: ValuesTypes,
    actions: FormikHelpers<ValuesTypes>
  ) => {
    // http request to find user
    console.log(values);
    console.log(actions);
    actions.resetForm();
  };

  return <LoginForm onSubmitForm={submitFormHandler} />;
};

export default Auth;
