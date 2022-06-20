// import { useState } from "react";
// import { Field, useFormik } from "formik";

// // MUI IMPORTS
// import {
//   Paper,
//   Container,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
// } from "@mui/material";
// import LockIcon from "@mui/icons-material/Lock";
// import { Box } from "@mui/system";
// import { Visibility, VisibilityOff } from "@mui/icons-material";
// import { FormGroup, Checkbox, FormControlLabel } from "@mui/material";

// import schemaValidation from "../validationSchema";
// import PasswordField from "./PasswordField";
// import classes from "./SignupForm.module.css";

// interface formValTypes {
//   firstname: string;
//   lastname: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
//   phoneNumber: string;
// }

// const initialValues: formValTypes = {
//   firstname: "",
//   lastname: "",
//   email: "",
//   password: "",
//   confirmPassword: "",
//   phoneNumber: "",
// };

// const SignupForm: React.FC = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   // const [password, setPassword] = useState("");
//   // const [checked, setChecked] = useState(true);

//   const formik = useFormik({
//     initialValues: initialValues,
//     validationSchema: schemaValidation,
//     onSubmit: values => {
//       console.log(values);
//       console.log("submitted!");
//     },
//   });

//   // const handleCheck = () => {
//   //   setChecked(prevState => !prevState);
//   // };

//   const handleClickShowPassword = () => {
//     setShowPassword(prevState => !prevState);
//   };

//   return (
//     <Container className={classes.container} maxWidth="xs">
//       <Paper variant="elevation" elevation={3} className={classes.paper}>
//         <Box className={classes.lockIconBox}>
//           <LockIcon className={classes.lockIcon} />
//         </Box>
//         <Typography
//           variant="h5"
//           component="h1"
//           m={3}
//           color={"var(--main-color-500)"}
//         >
//           Sign up
//         </Typography>

//         <form className={classes.form} onSubmit={formik.handleSubmit}>
//           <Box className={classes.nameControl}>
//             <TextField
//               label="First Name"
//               type="text"
//               id="firstname"
//               required
//               helperText={
//                 formik.errors.firstname &&
//                 formik.touched.firstname &&
//                 formik.errors.firstname
//               }
//               error={
//                 Boolean(formik.errors.firstname) && formik.touched.firstname
//               }
//               {...formik.getFieldProps("firstname")}
//             />

//             <TextField
//               label="Last Name"
//               type="text"
//               id="lastname"
//               required
//               helperText={
//                 formik.errors.lastname &&
//                 formik.touched.lastname &&
//                 formik.errors.lastname
//               }
//               error={Boolean(formik.errors.lastname) && formik.touched.lastname}
//               {...formik.getFieldProps("lastname")}
//             />
//           </Box>

//           <TextField
//             label="Email"
//             type="email"
//             id="email"
//             required
//             helperText={
//               formik.errors.email && formik.touched.email && formik.errors.email
//             }
//             error={Boolean(formik.errors.email) && formik.touched.email}
//             {...formik.getFieldProps("email")}
//           />
//           <TextField
//             label="Password"
//             type={showPassword ? "text" : "password"}
//             id="password"
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton
//                     aria-label="toggle password visibility"
//                     onClick={handleClickShowPassword}
//                     edge="end"
//                   >
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//             required
//             helperText={
//               formik.errors.password &&
//               formik.touched.password &&
//               formik.errors.password
//             }
//             error={Boolean(formik.errors.password) && formik.touched.password}
//             {...formik.getFieldProps("password")}
//           />

//           <TextField
//             label="Phone Number"
//             type="text"
//             id="phoneNumber"
//             required
//             helperText={
//               formik.errors.phoneNumber &&
//               formik.touched.phoneNumber &&
//               formik.errors.phoneNumber
//             }
//             error={
//               Boolean(formik.errors.phoneNumber) && formik.touched.phoneNumber
//             }
//             {...formik.getFieldProps("phoneNumber")}
//           />

//           {/* <FormGroup>
//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={checked}
//                   onChange={handleCheck}
//                   sx={{
//                     "&.Mui-checked": {
//                       color: "var(--secondary-color-500)",
//                     },
//                   }}
//                 />
//               }
//               label="I accept the terms and conditions."
//             />
//           </FormGroup> */}

//           <Button
//             variant="contained"
//             className={classes.signupButton}
//             type="submit"
//           >
//             Sign Up!
//           </Button>
//         </form>
//       </Paper>
//     </Container>
//   );
// };

// export default SignupForm;
