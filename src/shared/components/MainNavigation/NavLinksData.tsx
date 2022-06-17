import { AiFillHome } from "react-icons/ai";
import { AiFillRead } from "react-icons/ai";
import { AiOutlineUser } from "react-icons/ai";
import { MdContactMail } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import { IoAccessibilitySharp } from "react-icons/io5";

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
    icon: <IoAccessibilitySharp />,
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
