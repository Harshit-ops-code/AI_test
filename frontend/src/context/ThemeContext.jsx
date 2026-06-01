import { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children, value }) {
  const [internalTheme, setInternalTheme] = useState('organic');

  const contextValue = value || {
    theme: internalTheme,
    toggleTheme: () => setInternalTheme(prev => prev === 'light' ? 'dark' : 'light'),
    setTheme: setInternalTheme
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}