import { FormikHelpers } from "formik";
import SignupForm from "../components/SignupForm";
import { FormValuesTypes } from "../helpers/util";

const Signup = () => {
  const submitHandler = async (
    values: FormValuesTypes,
    actions: FormikHelpers<FormValuesTypes>
  ) => {
    await new Promise(resolve => {
      setTimeout(resolve, 3000);
    });
    const userInputData = {
      ...values,
    };

    console.log(userInputData);
    console.log(actions);
    actions.resetForm();
  };

  return <SignupForm onSubmitForm={submitHandler} />;
};

export default Signup;
