import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function PersistentTheme() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    } else {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    if (theme !== null) {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  function handleTheme() {
    if (theme === null) {
      return;
    }

    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }

  return (
    <div>
      <p>Current theme: {theme ?? "Loading..."}</p>

      <button onClick={handleTheme} disabled={theme === null}>
        Change Theme
      </button>
    </div>
  );
}
