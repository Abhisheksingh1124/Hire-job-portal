import { useEffect, useState } from "react"
import { ThemeContext } from "./theme-context.jsx"

export const THEMES = [
  {
    id: "midnight",
    label: "Midnight AI",
    colors: ["#0a0f1e", "#3b82f6", "#8b5cf6"],
  },
  {
    id: "cyber",
    label: "Cyber Glass",
    colors: ["#0d1117", "#06b6d4", "#a855f7"],
  },
  {
    id: "light",
    label: "AI Light",
    colors: ["#f8fafc", "#6366f1", "#8b5cf6"],
  },
  {
    id: "minimal",
    label: "Minimal Pro",
    colors: ["#ffffff", "#2563eb", "#7c3aed"],
  },
]

const DEFAULT_THEME = "midnight"

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("app-theme")
    return THEMES.find((t) => t.id === saved) ? saved : DEFAULT_THEME
  })

  // Keep legacy darkMode boolean for components that still use it
  const darkMode = theme !== "light" && theme !== "minimal"

  useEffect(() => {
    const root = document.documentElement

    // Remove all theme classes
    THEMES.forEach((t) => root.classList.remove(`theme-${t.id}`))

    // Add current theme class
    root.classList.add(`theme-${theme}`)

    // Keep dark/light class for Tailwind dark: variants
    if (darkMode) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }

    localStorage.setItem("app-theme", theme)
    localStorage.setItem("theme", darkMode ? "dark" : "light")
  }, [theme, darkMode])

  const toggleTheme = () => {
    // Legacy toggle: cycle between midnight and light
    setTheme((prev) => (prev === "light" || prev === "minimal" ? "midnight" : "light"))
  }

  const setAppTheme = (id) => {
    if (THEMES.find((t) => t.id === id)) setTheme(id)
  }

  return (
    <ThemeContext.Provider value={{ theme, setAppTheme, darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
