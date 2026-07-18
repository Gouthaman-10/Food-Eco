import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [darkMode,    setDarkMode]    = useState(() => localStorage.getItem('darkMode') === 'true');
  const [colorTheme,  setColorTheme]  = useState(() => localStorage.getItem('colorTheme') || 'yellow');

  useEffect(() => {
    const body = document.body;
    body.classList.toggle('dark',  darkMode);
    body.classList.toggle('light', !darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const themes = ['orange','red','blue','green','purple','yellow'];
    const body   = document.body;
    themes.forEach(t => body.classList.remove(`theme-${t}`));
    body.classList.add(`theme-${colorTheme}`);
    localStorage.setItem('colorTheme', colorTheme);
  }, [colorTheme]);

  return (
    <ThemeContext.Provider value={{
      darkMode, colorTheme,
      toggleDarkMode:  () => setDarkMode(p => !p),
      changeColorTheme: t  => setColorTheme(t),
    }}>
      {children}
    </ThemeContext.Provider>
  );
};
