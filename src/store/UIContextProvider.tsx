import React, { useState } from "react";

import UIContext, { UIContextType } from "./UIContext";

interface ProviderProps {
  children: React.ReactNode;
}

const UIContextProvider: React.FC<ProviderProps> = props => {
  const [showMobileMenu, setShowMenu] = useState(false);

  const toggleMobileMenu = () => {
    setShowMenu(prevState => !prevState);
  };

  const contextValue: UIContextType = {
    showMobileMenu,
    toggleMobileMenu,
  };

  return <UIContext.Provider value={contextValue}>{props.children}</UIContext.Provider>;
};

export default UIContextProvider;
