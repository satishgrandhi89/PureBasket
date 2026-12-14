import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

// ThemeContext stores 'light' or 'dark' and remembers it in localStorage.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('pb_theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('pb_theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
