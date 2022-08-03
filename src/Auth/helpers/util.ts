import { FormikHelpers } from "formik";

export interface FormValuesTypes {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  terms: boolean;
}

export interface SignUpFormProps {
  error: string;
  onSubmitForm: (values: FormValuesTypes, actions: FormikHelpers<FormValuesTypes>) => void;
}

export const initialValues: FormValuesTypes = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",
  terms: true,
};
