import { FormikHelpers } from "formik";

export interface FormValuesTypes {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  terms: boolean;
}

export interface SignUpFormProps {
  onSubmitForm: (
    values: FormValuesTypes,
    actions: FormikHelpers<FormValuesTypes>
  ) => void;
}

export const initialValues: FormValuesTypes = {
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",
  terms: true,
};
