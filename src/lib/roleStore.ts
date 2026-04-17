/**
 * Persists the selected developer role in sessionStorage so it survives
 * route changes within the same tab.
 */
export type DevRole = "sde" | "frontend" | "backend";

const STORAGE_KEY = "algoprep:role";

export const ROLE_LABELS: Record<DevRole, string> = {
  sde: "Software Developer",
  frontend: "Frontend Developer",
  backend: "Backend Developer",
};

export function setRole(role: DevRole) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, role);
  } catch {
    // ignore
  }
}

export function getRole(): DevRole | null {
  if (typeof window === "undefined") return null;
  const v = window.sessionStorage.getItem(STORAGE_KEY);
  return v === "sde" || v === "frontend" || v === "backend" ? v : null;
}

export function clearRole() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(STORAGE_KEY);
}
