// context/AppContext.js
import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [room, setRoom] = useState('Retail Room');

  return (
    <AppContext.Provider
      value={{
        room, setRoom
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
