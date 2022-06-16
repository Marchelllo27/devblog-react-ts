import { createContext } from "react";

export interface UIContextType {
  showMenu: boolean;
  toggleMobileMenu: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
}

const UIContext = createContext<UIContextType>({
  showMenu: false,
  toggleMobileMenu: () => {},
  openMobileMenu: () => {},
  closeMobileMenu: () => {},
});

export default UIContext;
