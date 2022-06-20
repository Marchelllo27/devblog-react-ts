import React, { useState } from "react";

import UIContext, { UIContextType } from "./UIContext";

interface ProviderProps {
  children: React.ReactNode;
}

const UIContextProvider: React.FC<ProviderProps> = props => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMobileMenu = () => {
    setShowMenu(prevState => !prevState);
  };

  const contextValue: UIContextType = {
    showMenu,
    toggleMobileMenu,
  };

  return (
    <UIContext.Provider value={contextValue}>
      {props.children}
    </UIContext.Provider>
  );
};

export default UIContextProvider;
