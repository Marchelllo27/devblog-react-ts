import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { IconContext } from "react-icons";
import { useAppSelector } from "../../../hooks/redux";
import { useAppDispatch } from "../../../hooks/redux";
import { logout } from "../../../store/slices/auth-slice";

import UIContext from "../../../store/UIContext";
// STYLES
import classes from "./NavigationLinks.module.css";
import linksData from "./NavLinksData";

interface Props {
  forMobileMenu?: boolean;
}

const NavigationLinks: React.FC<Props> = props => {
  const isLoggedIn = useAppSelector(state => state.auth.isLogged);
  const dispatch = useAppDispatch();

  const UICtx = useContext(UIContext);

  const mobileNavClickHandler = (e: React.MouseEvent) => {
    if (e.currentTarget.textContent === "Log Out") {
      dispatch(logout());
      localStorage.removeItem("user");
    }

    UICtx.toggleMobileMenu();
  };

  const desktopLogoutHandler = () => {
    dispatch(logout());
    localStorage.removeItem("user");
  };

  // MOBILE NAVIGATION LINKS
  if (props.forMobileMenu) {
    const notLoggedInLinks = linksData.filter(link => link.showIfNotLoggedIn === true);
    const loggedInLinks = linksData.filter(link => link.showIfLoggedIn === true);
    const navLinks = isLoggedIn ? loggedInLinks : notLoggedInLinks;

    return (
      <IconContext.Provider value={{ className: classes.icons }}>
        <ul className={classes.mobileLinks}>
          {navLinks.map(link => (
            <li key={link.id} onClick={mobileNavClickHandler}>
              <NavLink to={link.path}>
                {link.icon}
                <span className={classes.title}>{link.title}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </IconContext.Provider>
    );
  }

  // DESKTOP NAVIGATION LINKS
  return (
    <ul className={classes.desktopLinks}>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/blogs">Blogs</NavLink>
      </li>

      {!isLoggedIn && (
        <>
          <li>
            <NavLink to="/login">Login</NavLink>
          </li>
          <li>
            <NavLink to="/signup">Sign Up</NavLink>
          </li>
        </>
      )}
      {isLoggedIn && (
        <li onClick={desktopLogoutHandler}>
          <NavLink to="/">Log Out</NavLink>
        </li>
      )}
    </ul>
  );
};

export default NavigationLinks;
