/**
 * Persists the selected portfolio theme in sessionStorage.
 */
export type PortfolioTheme = "noel" | "mohit" | "pulik" | "akshay" | "kushwi" | "hafiq";

const STORAGE_KEY = "algoprep:theme";

export const THEME_LABELS: Record<PortfolioTheme, string> = {
  noel: "Noel",
  mohit: "Mohit",
  pulik: "Pulik",
  akshay: "Akshay",
  kushwi: "Kushwi",
  hafiq: "Hafiq",
};

export function setTheme(theme: PortfolioTheme) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

export function getTheme(): PortfolioTheme | null {
  if (typeof window === "undefined") return null;
  const v = window.sessionStorage.getItem(STORAGE_KEY);
  return v === "noel" || v === "mohit" || v === "pulik" || v === "akshay" || v === "kushwi" || v === "hafiq"
    ? v
    : null;
}

export function clearTheme() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(STORAGE_KEY);
}
