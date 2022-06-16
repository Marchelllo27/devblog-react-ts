import { AiFillHome } from "react-icons/ai";
import { AiFillRead } from "react-icons/ai";
import { RiLoginBoxFill } from "react-icons/ri";
import { MdContactMail } from "react-icons/md";
import { BiSupport } from "react-icons/bi";

const navLinksData = [
  {
    title: "Home",
    path: "/",
    icon: <AiFillHome />,
  },
  {
    title: "Blogs",
    path: "/blogs",
    icon: <AiFillRead />,
  },
  {
    title: "Auth",
    path: "/auth",
    icon: <RiLoginBoxFill />,
  },
  {
    title: "Contact",
    path: "/contact",
    icon: <MdContactMail />,
  },
  {
    title: "Support",
    path: "/support",
    icon: <BiSupport />,
  },
];

export default navLinksData;
