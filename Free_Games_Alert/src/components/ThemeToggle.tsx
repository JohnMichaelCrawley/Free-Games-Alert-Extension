import { useState, useEffect } from "react"

export default function ThemeToggle() {

  const [dark, setDark] = useState(false)

  useEffect(() => {

    chrome.storage.local.get("theme", (data: { theme?: string }) => {

      const isDark = data.theme === "dark"

      setDark(isDark)

      if (isDark) {
        document.body.classList.add("dark")
      } else {
        document.body.classList.remove("dark")
      }

    })

  }, [])

  function toggleTheme() {

    const newTheme = !dark
    setDark(newTheme)

    if (newTheme) {

      document.body.classList.add("dark")
      chrome.storage.local.set({ theme: "dark" })

    } else {

      document.body.classList.remove("dark")
      chrome.storage.local.set({ theme: "light" })

    }

  }

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  )

}