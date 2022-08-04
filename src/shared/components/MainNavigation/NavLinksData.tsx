import { AiFillHome } from "react-icons/ai";
import { AiFillRead } from "react-icons/ai";
import { AiOutlineUser } from "react-icons/ai";
import { MdContactMail } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import LockIcon from "@mui/icons-material/Lock";
import { logout } from "../../../store/slices/auth-slice";
import { useAppDispatch } from "../../../hooks/redux";

const navLinksData = [
  {
    id: "l1",
    title: "Home",
    path: "/",
    icon: <AiFillHome />,
    showIfLoggedIn: true,
    showIfNotLoggedIn: true,
  },
  {
    id: "l2",
    title: "Blogs",
    path: "/blogs",
    icon: <AiFillRead />,
    showIfLoggedIn: true,
    showIfNotLoggedIn: true,
  },
  {
    id: "l3",
    title: "Login",
    path: "/login",
    icon: <AiOutlineUser />,
    showIfLoggedIn: false,
    showIfNotLoggedIn: true,
  },
  {
    id: "l4",
    title: "Signup",
    path: "/signup",
    icon: <LockIcon />,
    showIfLoggedIn: false,
    showIfNotLoggedIn: true,
  },
  {
    id: "l5",
    title: "Contact",
    path: "/contact",
    icon: <MdContactMail />,
    showIfLoggedIn: true,
    showIfNotLoggedIn: true,
  },
  {
    id: "l6",
    title: "Support",
    path: "/support",
    icon: <BiSupport />,
    showIfLoggedIn: true,
    showIfNotLoggedIn: true,
  },
  {
    id: "l7",
    title: "Log Out",
    path: "/",
    icon: <BiSupport />,
    showIfLoggedIn: true,
    showIfNotLoggedIn: false,
  },
];

export default navLinksData;
