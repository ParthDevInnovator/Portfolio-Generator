import type { ResumeData, ExperienceItem, ProjectItem, EducationItem } from "./resumeData";

/**
 * Basic heuristic parser that converts raw resume text into structured ResumeData.
 * This is a best-effort extraction — AI structuring replaces this in a later phase.
 */
export function parseResumeText(raw: string): ResumeData {
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);

  const name = extractName(lines);
  const email = extractPattern(raw, /[\w.+-]+@[\w-]+\.[\w.]+/);
  const phone = extractPattern(raw, /\+?\d[\d\s().-]{7,}\d/);
  const linkedin = extractPattern(raw, /https?:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?/i);
  const github = extractPattern(raw, /https?:\/\/(www\.)?github\.com\/[\w-]+\/?/i);
  const website = extractPattern(
    raw,
    /https?:\/\/(?!.*(?:linkedin|github))[\w.-]+\.[a-z]{2,}[\w/.-]*/i
  );

  const skills = extractSkills(raw);
  const experience = extractExperience(lines);
  const projects = extractProjects(lines);
  const education = extractEducation(lines);
  const title = guessTitle(lines, experience);
  const summary = extractSummary(lines);

  return {
    name,
    title,
    summary,
    email: email || undefined,
    phone: phone || undefined,
    linkedin: linkedin || undefined,
    github: github || undefined,
    website: website || undefined,
    skills,
    experience,
    projects,
    education,
  };
}

/* ── helpers ────────────────────────────────────────────── */

function extractName(lines: string[]): string {
  // First non-empty line that looks like a name (2-4 words, no special chars)
  for (const line of lines.slice(0, 5)) {
    const cleaned = line.replace(/[|•·—–-]/g, "").trim();
    if (/^[A-Z][a-z]+(\s[A-Z][a-z]+){0,3}$/.test(cleaned) && cleaned.length < 40) {
      return cleaned;
    }
  }
  return lines[0]?.slice(0, 40) || "Unknown";
}

function extractPattern(text: string, regex: RegExp): string | null {
  const match = text.match(regex);
  return match ? match[0] : null;
}

function guessTitle(lines: string[], experience: ExperienceItem[]): string {
  // Check lines near the top for a title-like phrase
  for (const line of lines.slice(1, 6)) {
    const l = line.replace(/[|•·]/g, "").trim();
    if (
      l.length > 3 &&
      l.length < 60 &&
      !l.includes("@") &&
      !/^\+?\d/.test(l) &&
      !/^http/i.test(l) &&
      !/education|experience|skill|project|summary|objective/i.test(l)
    ) {
      return l;
    }
  }
  return experience[0]?.role || "Professional";
}

function extractSummary(lines: string[]): string {
  const markers = /summary|objective|about|profile/i;
  const idx = lines.findIndex((l) => markers.test(l));
  if (idx >= 0) {
    const parts: string[] = [];
    for (let i = idx + 1; i < lines.length && i < idx + 5; i++) {
      if (isSectionHeader(lines[i])) break;
      parts.push(lines[i]);
    }
    if (parts.length) return parts.join(" ");
  }
  return "";
}

const KNOWN_SKILLS = [
  "JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "Go", "Rust", "Ruby", "PHP", "Swift",
  "Kotlin", "React", "Vue", "Angular", "Next.js", "Node.js", "Express", "Django", "Flask", "Spring",
  "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Git", "PostgreSQL", "MySQL", "MongoDB", "Redis",
  "GraphQL", "REST", "HTML", "CSS", "Tailwind", "Sass", "Figma", "Linux", "CI/CD", "Agile",
  "Scrum", "TDD", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "SQL", "NoSQL",
  "Firebase", "Supabase", "Vercel", "Heroku", "Terraform", "Jenkins", "Jira", "Webpack", "Vite",
];

function extractSkills(raw: string): string[] {
  const found: string[] = [];
  for (const skill of KNOWN_SKILLS) {
    if (new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(raw)) {
      found.push(skill);
    }
  }
  return found.length ? found : ["See resume for details"];
}

function isSectionHeader(line: string): boolean {
  return /^(experience|education|skills|projects|work|employment|certifications|publications|awards|summary|objective|about|profile|technical|volunteer)/i.test(
    line.replace(/[:\-–—#*]/g, "").trim()
  );
}

function extractExperience(lines: string[]): ExperienceItem[] {
  const idx = lines.findIndex((l) => /^(experience|work|employment)/i.test(l.replace(/[:\-–—#*]/g, "").trim()));
  if (idx < 0) return [];

  const items: ExperienceItem[] = [];
  let i = idx + 1;
  while (i < lines.length && items.length < 5) {
    if (isSectionHeader(lines[i]) && !/experience|work|employment/i.test(lines[i])) break;

    const dateLine = findDateInNearby(lines, i);
    if (dateLine || (lines[i].length < 80 && /[A-Z]/.test(lines[i][0] || ""))) {
      const role = lines[i] || "";
      const company = (i + 1 < lines.length && !isSectionHeader(lines[i + 1])) ? lines[i + 1] : "";
      const period = dateLine || "";
      const descParts: string[] = [];
      let j = i + 2;
      while (j < lines.length && j < i + 6) {
        if (isSectionHeader(lines[j]) || findDateInNearby(lines, j)) break;
        descParts.push(lines[j]);
        j++;
      }
      if (role && role.length < 100) {
        items.push({ role, company, period, description: descParts.join(" ") });
      }
      i = j;
    } else {
      i++;
    }
  }
  return items;
}

function extractProjects(lines: string[]): ProjectItem[] {
  const idx = lines.findIndex((l) => /^projects?/i.test(l.replace(/[:\-–—#*]/g, "").trim()));
  if (idx < 0) return [];

  const items: ProjectItem[] = [];
  let i = idx + 1;
  while (i < lines.length && items.length < 5) {
    if (isSectionHeader(lines[i]) && !/project/i.test(lines[i])) break;
    const name = lines[i];
    const descParts: string[] = [];
    let j = i + 1;
    while (j < lines.length && j < i + 4) {
      if (isSectionHeader(lines[j])) break;
      descParts.push(lines[j]);
      j++;
    }
    if (name && name.length < 80) {
      items.push({ name, description: descParts.join(" "), tech: [] });
    }
    i = j;
  }
  return items;
}

function extractEducation(lines: string[]): EducationItem[] {
  const idx = lines.findIndex((l) => /^education/i.test(l.replace(/[:\-–—#*]/g, "").trim()));
  if (idx < 0) return [];

  const items: EducationItem[] = [];
  let i = idx + 1;
  while (i < lines.length && items.length < 3) {
    if (isSectionHeader(lines[i]) && !/education/i.test(lines[i])) break;
    const degree = lines[i];
    const institution = (i + 1 < lines.length && !isSectionHeader(lines[i + 1])) ? lines[i + 1] : "";
    const yearMatch = (degree + " " + institution).match(/\b(19|20)\d{2}\b/);
    if (degree && degree.length < 100) {
      items.push({ degree, institution, year: yearMatch?.[0] || "" });
    }
    i += 2;
  }
  return items;
}

function findDateInNearby(lines: string[], idx: number): string | null {
  for (let i = idx; i < Math.min(idx + 2, lines.length); i++) {
    const match = lines[i].match(
      /\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|May|June|July|August|September|October|November|December)?\s*\d{4}\s*[-–—to]+\s*(?:Present|\d{4})\b/i
    );
    if (match) return match[0];
  }
  return null;
}
