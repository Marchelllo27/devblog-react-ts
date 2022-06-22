import { useContext } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import WebhookIcon from "@mui/icons-material/Webhook";
//Styles
import classes from "./MainNavigation.module.css";
//Components
import MobileMenu from "./MobileMenu";
import Backdrop from "../../UIElements/backdrop";
import NavigationLinks from "./NavigationLinks";
import UIContext from "../../../store/UIContext";

const MainNavigation = () => {
  const UICtx = useContext(UIContext);
  const { toggleMobileMenu } = UICtx;

  const backdrop = UICtx.showMenu && <Backdrop onClose={toggleMobileMenu} />;

  return (
    <header className={classes.header}>
      <div className={classes.logo}>
        <Link to="/">
          <WebhookIcon fontSize="large" />
        </Link>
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

      {createPortal(backdrop, document.getElementById("backdrop")!)}
      {createPortal(
        <MobileMenu show={UICtx.showMenu} />,
        document.getElementById("overlay")!
      )}

      {/* DESKTOP NAVIGATION */}
      <NavigationLinks />
    </header>
  );
};

export default MainNavigation;
