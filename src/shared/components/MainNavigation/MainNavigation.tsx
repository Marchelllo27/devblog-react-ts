import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
//Styles
import classes from "./MainNavigation.module.css";

const MainNavigation = () => {
  const toggleMobileMenu = () => {};

  return (
    <header className={classes.header}>
      <nav>
        <div className={classes.logo}>
          <Link to="/">Logo</Link>
        </div>

        <FontAwesomeIcon
          icon={faBarsStaggered}
          className={classes.hamburgerIcon}
          onClick={toggleMobileMenu}
        />

        {/* Desktop Navigation 768px+ */}
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/blogs">Blogs</NavLink>
          </li>
          <li>
            <NavLink to="/auth">Login</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default MainNavigation;
