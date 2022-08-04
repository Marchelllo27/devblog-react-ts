import { useContext } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import WebhookIcon from "@mui/icons-material/Webhook";
import { useAppSelector } from "../../../hooks/redux";
//Styles
import classes from "./MainNavigation.module.css";
//Components
import MobileMenu from "./MobileMenu";
import Backdrop from "../../UIElements/backdrop";
import NavigationLinks from "./NavigationLinks";
import UIContext from "../../../store/UIContext";

const MainNavigation = () => {
  const isLogged = useAppSelector(state => state.auth.isLogged);
  const isAdmin = useAppSelector(state => state.auth.isAdmin);
  const UICtx = useContext(UIContext);
  const { toggleMobileMenu } = UICtx;

  const backdrop = UICtx.showMobileMenu && <Backdrop onClose={toggleMobileMenu} />;

  return (
    <header className={classes.header}>
      <div className={classes.logo}>
        <Link to="/">
          <WebhookIcon fontSize="large" />
        </Link>
      </div>

      {isAdmin && isLogged && <p style={{ position: "absolute", top: "10%", left: "15%", color: "black" }}> Admin</p>}

      {/* MOBILE NAVIGATION */}
      {!UICtx.showMobileMenu ? (
        <HiMenuAlt3 className={classes.hamburgerIcon} onClick={toggleMobileMenu} />
      ) : (
        <AiOutlineClose className={classes.hamburgerIcon} onClick={toggleMobileMenu} />
      )}

      {createPortal(backdrop, document.getElementById("backdrop")!)}
      {createPortal(<MobileMenu show={UICtx.showMobileMenu} />, document.getElementById("overlay")!)}

      {/* DESKTOP NAVIGATION */}
      <NavigationLinks />
    </header>
  );
};

export default MainNavigation;
