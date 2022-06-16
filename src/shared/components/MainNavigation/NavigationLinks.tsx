import { NavLink } from "react-router-dom";
import { IconContext } from "react-icons";
import { AiFillHome } from "react-icons/ai";
import { AiFillRead } from "react-icons/ai";
import { RiLoginBoxFill } from "react-icons/ri";
import { MdContactMail } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import classes from "./NavigationLinks.module.css";

interface Props {
  forMobileMenu?: boolean;
}

const NavigationLinks: React.FC<Props> = props => {
  if (props.forMobileMenu) {
    return (
      <IconContext.Provider value={{ className: classes.icons }}>
        <ul className={classes.mobileLinks}>
          <li>
            <AiFillHome />
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <AiFillRead />
            <NavLink to="/blogs">Blogs</NavLink>
          </li>
          <li>
            <RiLoginBoxFill />
            <NavLink to="/auth">Login</NavLink>
          </li>
          <li>
            <MdContactMail />
            <NavLink to="/contact">Contact</NavLink>
          </li>
          <li>
            <BiSupport />
            <NavLink to="/contact">Support</NavLink>
          </li>
        </ul>
      </IconContext.Provider>
    );
  }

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
