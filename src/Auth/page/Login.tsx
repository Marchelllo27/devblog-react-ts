// import { userInputType } from "../components/LoginForm";
import { ValuesTypes } from "../components/LoginForm";
import LoginForm from "../components/LoginForm";
import { FormikHelpers } from "formik";

const Auth: React.FC = props => {
  const submitFormHandler = async (values: ValuesTypes, actions: FormikHelpers<ValuesTypes>) => {
    // http request to find user

    const response = await fetch("http://localhost:4000/api/users");
    console.log(response);
    actions.resetForm();
  };

  return <LoginForm onSubmitForm={submitFormHandler} />;
};

export default Auth;
