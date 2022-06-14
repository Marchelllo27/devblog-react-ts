import { useState, ChangeEvent } from "react";
import { Link } from "react-router-dom";
// ICONS
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
//COMPONENTS
import Input from "../../shared/components/Form/Input";
import Button from "../../shared/components/Form/Button";
// STYLES
import classes from "./Auth.module.css";

export type userInputType = {
  email: string;
  password: string;
};

interface formProps {
  onSubmit: (data: userInputType) => void;
  error?: string;
}

const LoginForm: React.FC<formProps> = props => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !email.includes("@") || !password) {
      setError("Invalid inputs. Please try again");
      return;
    }

    setEmail("");
    setPassword("");

    props.onSubmit({
      email: email,
      password: password,
    });
  };

  return (
    <div className="center" style={{ height: "100%" }}>
      <form className={classes.form} onSubmit={submitHandler}>
        <div className={classes.userLogo}>
          <FontAwesomeIcon icon={faUser} />
        </div>

        <div className={classes.formBox}>
          <h1>Login</h1>
          <div className={classes.formControl}>
            <Input
              id="email"
              type="email"
              name="email"
              placeholder="Your Email"
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              value={email}
              required
            />
          </div>
          <div className={classes.formControl}>
            <Input
              id="password"
              type="password"
              name="password"
              placeholder="Password"
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setPassword(e.target.value)
              }
              value={password}
              required
            />
          </div>
          <Button type="submit">Login</Button>
          {error && <small className="error">{error}</small>}
        </div>

        <div className={classes.forgot}>
          <Link to="/">
            <p>Don&apos;t have an account?</p>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
