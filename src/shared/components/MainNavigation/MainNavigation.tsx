import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
//Styles
import classes from "./MainNavigation.module.css";
//Components
import MobileMenu from "./MobileMenu";
import Backdrop from "../../UIElements/backdrop";
import NavigationLinks from "./NavigationLinks";

const MainNavigation = () => {
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);

  const toggleMobileMenu = () => {
    setShowMobileMenu(prevState => !prevState);
  };

  return (
    <header className={classes.header}>
      <div className={classes.logo}>
        <Link to="/">Logo</Link>
      </div>

      {/* MOBILE NAVIGATION */}
      {!showMobileMenu ? (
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
      {showMobileMenu && <Backdrop onClose={toggleMobileMenu} />}

      <MobileMenu show={showMobileMenu} />

      {/* DESKTOP NAVIGATION 768px+ */}
      <NavigationLinks />
    </header>
  );
};

export default MainNavigation;
