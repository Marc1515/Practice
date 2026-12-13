import { useState } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";
import ThemeDisplay from "./ThemeDisplay";

export default function ThemeProvider() {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === "dark") {
        return "light";
      } else {
        return "dark";
      }
    });
  };

  return (
    <ThemeContext.Provider value={{ theme: theme, toggleTheme }}>
      <ThemeDisplay />
    </ThemeContext.Provider>
  );
}
