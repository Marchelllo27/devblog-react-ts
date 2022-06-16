import React from "react";
import { NavLink } from "react-router-dom";
import { IconContext } from "react-icons";

// STYLES
import classes from "./NavigationLinks.module.css";
import linksData from "./NavLinksData";

interface Props {
  forMobileMenu?: boolean;
}

const NavigationLinks: React.FC<Props> = props => {
  const clickLinkHandler = (e: React.MouseEvent) => {
    console.log(e);
    console.log(e.target);
  };

  // MOBILE NAVIGATION LINKS
  if (props.forMobileMenu) {
    return (
      <IconContext.Provider value={{ className: classes.icons }}>
        <ul className={classes.mobileLinks} onClick={clickLinkHandler}>
          {linksData.map(link => (
            <li>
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
    <ul className={classes.ul}>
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
  );
};

export default NavigationLinks;
