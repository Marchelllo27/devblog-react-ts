import SignupForm from "../components/SignupForm";

const Signup = () => {
  const onSubmit = () => {
    console.log("Sending data to database!");
  };

  return <SignupForm />;
};

export default Signup;
