import classes from "./backdrop.module.css";

interface Props {
  onClose: () => void;
  children?: React.ReactNode;
}

const Backdrop: React.FC<Props> = props => {
  const closeHandler = () => {
    props.onClose();
  };

  return (
    <div className={classes.backdrop} onClick={closeHandler}>
      {props.children}
    </div>
  );
};

export default Backdrop;
