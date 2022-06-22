import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { IconContext } from "react-icons";
import UIContext from "../../../store/UIContext";

// STYLES
import classes from "./NavigationLinks.module.css";
import linksData from "./NavLinksData";

interface Props {
  forMobileMenu?: boolean;
}

const NavigationLinks: React.FC<Props> = props => {
  const UICtx = useContext(UIContext);

  const clickLinkHandler = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).localName !== "ul") {
      UICtx.toggleMobileMenu();
    }
  };

  // MOBILE NAVIGATION LINKS
  if (props.forMobileMenu) {
    return (
      <IconContext.Provider value={{ className: classes.icons }}>
        <ul className={classes.mobileLinks} onClick={clickLinkHandler}>
          {linksData.map(link => (
            <li key={link.id}>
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
      <li>
        <NavLink to="/login">Login</NavLink>
      </li>
      <li>
        <NavLink to="/signup">Sign Up</NavLink>
      </li>
    </ul>
  );
};

export default NavigationLinks;
