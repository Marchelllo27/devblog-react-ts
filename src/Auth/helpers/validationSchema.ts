import * as yup from "yup";

let signUpSchema = yup.object().shape({
  firstname: yup.string().required("Firstname is required"),
  lastname: yup.string().required("Lastname is required"),
  email: yup.string().email("Email is not valid").required("Email is required"),
  password: yup
    .string()
    .min(5, "Minimum 5 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Password must match")
    .required("Required"),
  phoneNumber: yup
    .number()
    .typeError("Must be numbers")
    .required("Phone number is required"),
  terms: yup
    .boolean()
    .required("The terms and conditions must be accepted.")
    .oneOf([true], "The terms and conditions must be accepted."),
});

export default signUpSchema;

export const loginSchemaValidation = yup.object().shape({
  email: yup.string().email("Email is not valid").required("Email is required"),
  password: yup
    .string()
    .min(5, "Minimum 5 characters")
    .required("Password is required"),
});

// Exemple
// const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;

// let schema2 = yup.object().shape({
//  age: yup.number().positive().integer().required("Required"),
//  password: yup.string().min(5).matches(passwordRules,{message: "Not strong password"}),
//  confirmPassword: yup.string().oneOf([yup.ref("password"), null], "Password must match").required("Required")
// });
