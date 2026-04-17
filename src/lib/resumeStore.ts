import type { ResumeData } from "./resumeData";

/**
 * Persists parsed resume data in sessionStorage so it survives
 * route changes and reloads within the same tab.
 */
const STORAGE_KEY = "algoprep:resumeData";

export function setResumeData(data: ResumeData) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota / serialization errors
  }
}

export function getResumeData(): ResumeData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ResumeData) : null;
  } catch {
    return null;
  }
}

export function clearResumeData() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(STORAGE_KEY);
}
