import React, { useState, createContext, useContext } from "react";

const themeContext = createContext();
function ThemeContext({children}) {
  const [theme, setTheme] = useState(false);
  return (
    <>
      <themeContext.Provider value={{ theme, setTheme }}>
        {children}
      </themeContext.Provider>
    </>
  );
}
export const useTheme = () => {
  return useContext(themeContext)
}
export default ThemeContext;
