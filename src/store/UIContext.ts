import { createContext } from "react";

export interface UIContextType {
  showMenu: boolean;
  toggleMobileMenu: () => void;
}

const UIContext = createContext<UIContextType>({
  showMenu: false,
  toggleMobileMenu: () => {},
});

export default UIContext;
