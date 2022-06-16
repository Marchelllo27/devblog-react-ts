import { useRef } from "react";
import { CSSTransition } from "react-transition-group";
//STYLES
import classes from "./MobileMenu.module.css";
// COMPONENTS
import NavigationLinks from "./NavigationLinks";

type Props = {
  show: boolean;
};

const MobileMenu: React.FC<Props> = props => {
  const asideRef = useRef<HTMLElement>(null);

  return (
    <>
      <CSSTransition
        nodeRef={asideRef}
        in={props.show}
        timeout={300}
        mountOnEnter
        unmountOnExit
        classNames={{
          enter: "",
          enterActive: classes.open,
          exit: "",
          exitActive: classes.close,
        }}
      >
        <aside className={classes.aside} ref={asideRef}>
          <nav>
            <NavigationLinks forMobileMenu/>
          </nav>
        </aside>
      </CSSTransition>
    </>
  );
};

export default MobileMenu;
