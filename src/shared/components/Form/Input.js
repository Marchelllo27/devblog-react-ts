import React from "react";

import classes from "./Input.module.css";

const Input = props => {
  const { type, className } = props;

  return (
    <input
      //it copies ALL props properties(not only type & className)
      {...props}
      className={`${classes.inputStyles} ${className}`}
      type={type || "text"}
    />
  );
};

export default Input;
