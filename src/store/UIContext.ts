import { createContext } from "react";

export interface UIContextType {
  showMobileMenu: boolean;
  toggleMobileMenu: () => void;
}

const UIContext = createContext<UIContextType>({
  showMobileMenu: false,
  toggleMobileMenu: () => {},
});

export default UIContext;
