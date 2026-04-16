import type { ResumeData } from "./resumeData";

/**
 * Lightweight client-side store for passing parsed resume data
 * between the upload page and the portfolio preview.
 * Replaced by a real store/db in future phases.
 */
let _storedResume: ResumeData | null = null;

export function setResumeData(data: ResumeData) {
  _storedResume = data;
}

export function getResumeData(): ResumeData | null {
  return _storedResume;
}

export function clearResumeData() {
  _storedResume = null;
}
