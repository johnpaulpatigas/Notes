import * as FileSystem from "expo-file-system/legacy";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

type Theme = "light" | "dark";
type Layout = "grid" | "list";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  layout: Layout;
  setLayout: (layout: Layout) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_FILE_PATH = `${FileSystem.documentDirectory}theme_preference.json`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<Theme>(
    systemColorScheme === "dark" ? "dark" : "light",
  );
  const [layout, setLayoutState] = useState<Layout>("grid");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const fileInfo = await FileSystem.getInfoAsync(THEME_FILE_PATH);
        if (fileInfo.exists) {
          const content = await FileSystem.readAsStringAsync(THEME_FILE_PATH);
          const { savedTheme, savedLayout } = JSON.parse(content);
          if (savedTheme) {
            setTheme(savedTheme as Theme);
          }
          if (savedLayout) {
            setLayoutState(savedLayout as Layout);
          }
        }
      } catch (error) {
        console.log("Using default settings");
      }
    };
    loadSettings();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    try {
      await FileSystem.writeAsStringAsync(
        THEME_FILE_PATH,
        JSON.stringify({ savedTheme: newTheme, savedLayout: layout }),
      );
    } catch (error) {
      console.error("Failed to save theme:", error);
    }
  };

  const setLayout = async (newLayout: Layout) => {
    setLayoutState(newLayout);
    try {
      await FileSystem.writeAsStringAsync(
        THEME_FILE_PATH,
        JSON.stringify({ savedTheme: theme, savedLayout: newLayout }),
      );
    } catch (error) {
      console.error("Failed to save layout:", error);
    }
  };

  const isDark = theme === "dark";

  return (
    <ThemeContext.Provider
      value={{ theme, isDark, toggleTheme, layout, setLayout }}
    >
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
