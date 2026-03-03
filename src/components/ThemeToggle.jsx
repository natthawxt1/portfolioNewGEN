import { useEffect, useState } from "react";
import "../styles/theme.css";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  // โหลดค่าจาก localStorage
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else if (saved === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      // ถ้าไม่เคยเซฟ → ใช้ system preference
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDark(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  // update class + localStorage
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <div className="toggle-wrap fixed-top-right">
      <span>Light</span>

      <input
        type="checkbox"
        id="theme-toggle"
        checked={isDark}
        onChange={() => setIsDark(!isDark)}
      />

      <label
        htmlFor="theme-toggle"
        className="toggle-label"
        aria-label="Toggle dark mode"
      >
      </label>

      <span>Dark</span>
    </div>
  );
}