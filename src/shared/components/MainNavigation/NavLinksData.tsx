import { AiFillHome } from "react-icons/ai";
import { AiFillRead } from "react-icons/ai";
import { AiOutlineUser } from "react-icons/ai";
import { MdContactMail } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import LockIcon from "@mui/icons-material/Lock";

const navLinksData = [
  {
    id: "l1",
    title: "Home",
    path: "/",
    icon: <AiFillHome />,
  },
  {
    id: "l2",
    title: "Blogs",
    path: "/blogs",
    icon: <AiFillRead />,
  },
  {
    id: "l3",
    title: "Login",
    path: "/login",
    icon: <AiOutlineUser />,
  },
  {
    id: "l4",
    title: "Signup",
    path: "/signup",
    icon: <LockIcon />,
  },
  {
    id: "l5",
    title: "Contact",
    path: "/contact",
    icon: <MdContactMail />,
  },
  {
    id: "l6",
    title: "Support",
    path: "/support",
    icon: <BiSupport />,
  },
];

export default navLinksData;
