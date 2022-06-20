import * as React from "react";
import { FieldProps } from "formik";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { FormHelperText } from "@mui/material";

interface Props extends FieldProps {
  label: string;
  name: string;
  required?: boolean;
}

const MyCheckBox: React.FC<Props> = props => {
  const {
    field: { checked, name },
    form: { errors, values },
  } = props;

  return (
    <FormGroup>
      <FormControlLabel
        control={
          <Checkbox
            checked={values[name]}
            {...props.field}
            inputProps={{ "aria-label": "Accepting terma and conditions" }}
            color="warning"
            sx={{
              color: "#d32f2f",
              "&.Mui-checked": {
                color: "var(--secondary-color-500)"
              }
            }}
          />
        }
        label={props.label}
      />

      {errors[name] && !checked && (
        <FormHelperText error>{errors[name]?.toString()}</FormHelperText>
      )}
    </FormGroup>
  );
};

export default MyCheckBox;
