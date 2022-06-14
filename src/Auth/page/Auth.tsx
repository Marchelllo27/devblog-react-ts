import { userInputType } from "../components/AuthForm";
import AuthForm from "../components/AuthForm";

const Auth: React.FC = props => {
  const submitFormHandler = (data: userInputType) => {
    // http request to find user
    console.log(data);
  };

  return <AuthForm onSubmit={submitFormHandler} />;
};

export default Auth;
