import { TextField } from "@mui/material";
import { FieldProps } from "formik";
import classes from "./CustomInput.module.css";

interface Props extends FieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}

const CustomInput: React.FC<Props> = props => {
  const {
    field: { name },
  } = props;

  const showError =
    Boolean(props.form.errors[name]) && Boolean(props.form.touched[name]);

  return (
    <TextField
      id={name}
      type={props.type ? props.type : "text"}
      helperText={showError && props.form.errors[name]?.toString()}
      error={showError}
      {...props}
      {...props.field}
      className={classes.customInput}
    />
  );
};

export default CustomInput;
