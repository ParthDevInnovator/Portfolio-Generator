export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  skills: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export const mockResumeData: ResumeData = {
  name: "Alex Johnson",
  title: "Full-Stack Developer",
  summary:
    "Passionate developer with 4+ years of experience building web applications. Skilled in React, Node.js, and cloud infrastructure. Love turning ideas into clean, performant products.",
  email: "alex@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  website: "https://alexjohnson.dev",
  linkedin: "https://linkedin.com/in/alexjohnson",
  github: "https://github.com/alexjohnson",
  skills: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "Docker",
    "GraphQL",
    "Tailwind CSS",
    "Python",
    "Git",
  ],
  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "TechCorp Inc.",
      period: "2022 – Present",
      description:
        "Led the frontend team in rebuilding the customer dashboard, improving load times by 40%. Implemented design system used across 3 product lines.",
    },
    {
      role: "Full-Stack Developer",
      company: "StartupXYZ",
      period: "2020 – 2022",
      description:
        "Built and maintained REST APIs and React SPAs for an e-commerce platform serving 50k+ users. Introduced CI/CD pipelines with GitHub Actions.",
    },
    {
      role: "Junior Developer",
      company: "WebAgency Co.",
      period: "2019 – 2020",
      description:
        "Developed responsive websites for clients across retail and hospitality sectors. Worked closely with designers to translate Figma mockups into pixel-perfect UIs.",
    },
  ],
  projects: [
    {
      name: "DevTracker",
      description:
        "A project management tool for small dev teams with kanban boards, time tracking, and sprint analytics.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/alexjohnson/devtracker",
    },
    {
      name: "WeatherPulse",
      description:
        "Real-time weather dashboard with interactive maps and 7-day forecasts, powered by OpenWeather API.",
      tech: ["Next.js", "Tailwind CSS", "Mapbox"],
      link: "https://weatherpulse.app",
    },
    {
      name: "MarkdownLive",
      description:
        "A collaborative markdown editor with live preview, syntax highlighting, and export to PDF.",
      tech: ["TypeScript", "WebSockets", "CodeMirror"],
    },
  ],
  education: [
    {
      degree: "B.S. Computer Science",
      institution: "University of California, Berkeley",
      year: "2019",
    },
  ],
};
