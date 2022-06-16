import React, { ReactDOM, useContext } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
//Styles
import classes from "./MainNavigation.module.css";
//Components
import MobileMenu from "./MobileMenu";
import Backdrop from "../../UIElements/backdrop";
import NavigationLinks from "./NavigationLinks";
import UIContext from "../../../store/UIContext";

const MainNavigation = () => {
  const UICtx = useContext(UIContext);

  const toggleMobileMenu = () => {
    UICtx.toggleMobileMenu();
  };

  return (
    <header className={classes.header}>
      <div className={classes.logo}>
        <Link to="/">Logo</Link>
      </div>

      {/* MOBILE NAVIGATION */}
      {!UICtx.showMenu ? (
        <HiMenuAlt3
          className={classes.hamburgerIcon}
          onClick={toggleMobileMenu}
        />
      ) : (
        <AiOutlineClose
          className={classes.hamburgerIcon}
          onClick={toggleMobileMenu}
        />
      )}
      {UICtx.showMenu && <Backdrop onClose={toggleMobileMenu} />}
      {ReactDOM.createPortal(
        <MobileMenu show={UICtx.showMenu} />,
        document.getElementById("overlay")!
      )}

      {/* DESKTOP NAVIGATION 768px+ */}
      <NavigationLinks />
    </header>
  );
};

export default MainNavigation;
