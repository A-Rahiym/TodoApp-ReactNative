"use client"

import { useState, useEffect } from "react"
import * as SecureStore from "expo-secure-store"

/**
 * useDarkMode Hook
 * Manages dark mode state with persistence
 */
export const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    // Load saved preference (optional - requires expo-secure-store)
    const loadTheme = async () => {
      try {
        const savedTheme = await SecureStore.getItemAsync("theme")
        if (savedTheme) {
          setIsDarkMode(savedTheme === "dark")
        }
      } catch (error) {
        console.log("Error loading theme preference")
      }
    }
    loadTheme()
  }, [])

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    try {
      await SecureStore.setItemAsync("theme", newMode ? "dark" : "light")
    } catch (error) {
      console.log("Error saving theme preference")
    }
  }

  return { isDarkMode, toggleDarkMode }
}
