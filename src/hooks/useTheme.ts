import { useEffect } from "react";

// Dark mode is permanent across the entire site.
export const useTheme = () => {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return { theme: "dark" as const, toggleTheme: () => {} };
};
