import * as FileSystem from "expo-file-system/legacy";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_FILE_PATH = `${FileSystem.documentDirectory}theme_preference.json`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<Theme>(
    systemColorScheme === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const fileInfo = await FileSystem.getInfoAsync(THEME_FILE_PATH);
        if (fileInfo.exists) {
          const content = await FileSystem.readAsStringAsync(THEME_FILE_PATH);
          const { savedTheme } = JSON.parse(content);
          if (savedTheme) {
            setTheme(savedTheme as Theme);
          }
        }
      } catch (error) {
        console.log("Using default theme");
      }
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    try {
      await FileSystem.writeAsStringAsync(
        THEME_FILE_PATH,
        JSON.stringify({ savedTheme: newTheme }),
      );
    } catch (error) {
      console.error("Failed to save theme:", error);
    }
  };

  const isDark = theme === "dark";

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
