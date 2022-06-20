import { useState } from "react";
import { FieldProps } from "formik";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

interface Props extends FieldProps {
  label: string;
  name: string;
  required?: boolean;
}

const PasswordInput: React.FC<Props> = props => {
  const {
    field: { name },
    field,
    form,
  } = props;
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(prevState => !prevState);
  };

  const showError = Boolean(form.errors[name]) && Boolean(form.touched[name]);

  return (
    <TextField
      {...field}
      {...props}
      id={name}
      type={showPassword ? "text" : "password"}
      error={showError}
      helperText={showError && form.errors[name]?.toString()}
      required
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={handleClickShowPassword}
              edge="end"
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default PasswordInput;
