import { useState, ChangeEvent } from "react";
import { Link } from "react-router-dom";
// ICONS
import { AiOutlineUser } from "react-icons/ai";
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
    <section className={classes.section}>
      <div className={classes.wrapper}>

        <div className={classes.userIconBox}>
          <AiOutlineUser />
        </div>

        <form className={classes.form} onSubmit={submitHandler}>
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
        </form>

        <div className={classes.wantSignup}>
          <Link to="/signup">
            <p>Don&apos;t have an account?</p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LoginForm;
