import classes from "./Button.module.css";

const Button = props => {
  const { type, onClick, className, children } = props;

  return (
    <button
      type={type || "button"}
      className={`${classes.button} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
