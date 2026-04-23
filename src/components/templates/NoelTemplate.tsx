import type { ResumeData } from "@/lib/resumeData";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  ExternalLink,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Sparkles,
  Wrench,
  Layout,
  Server,
} from "lucide-react";

// Skill categorization heuristic — purely presentational grouping.
const FRONTEND_KEYWORDS = [
  "react", "next", "vue", "angular", "svelte", "tailwind", "css", "html",
  "javascript", "typescript", "redux", "sass", "ui", "figma", "framer",
];
const BACKEND_KEYWORDS = [
  "node", "express", "python", "django", "flask", "java", "spring", "go",
  "rust", "ruby", "rails", "php", "laravel", "graphql", "rest", "api",
  "sql", "postgres", "mysql", "mongo", "redis", "kafka",
];
const TOOL_KEYWORDS = [
  "git", "docker", "kubernetes", "aws", "gcp", "azure", "ci", "cd",
  "github", "gitlab", "jenkins", "terraform", "linux", "vim", "vscode",
  "webpack", "vite", "jest", "cypress",
];

function categorize(skills: string[]) {
  const frontend: string[] = [];
  const backend: string[] = [];
  const tools: string[] = [];
  const other: string[] = [];

  for (const s of skills) {
    const lower = s.toLowerCase();
    if (FRONTEND_KEYWORDS.some((k) => lower.includes(k))) frontend.push(s);
    else if (BACKEND_KEYWORDS.some((k) => lower.includes(k))) backend.push(s);
    else if (TOOL_KEYWORDS.some((k) => lower.includes(k))) tools.push(s);
    else other.push(s);
  }
  return { frontend, backend, tools, other };
}

export function NoelTemplate({ data }: { data: ResumeData }) {
  const { frontend, backend, tools, other } = categorize(data.skills);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-1/3 right-0 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {/* Hero */}
        <header className="relative">
          <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl p-8 sm:p-12 shadow-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              Open to opportunities
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              {data.name}
            </h1>
            <p className="mt-3 text-xl sm:text-2xl font-medium bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {data.title}
            </p>
            <p className="mt-5 max-w-2xl text-base text-slate-400 leading-relaxed">
              {data.summary}
            </p>

            {/* Contact */}
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              {data.email && (
                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 hover:text-blue-300 transition-colors">
                  <Mail className="h-3.5 w-3.5" /> {data.email}
                </a>
              )}
              {data.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" /> {data.phone}
                </span>
              )}
              {data.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {data.location}
                </span>
              )}
            </div>

            {/* Social */}
            <div className="mt-5 flex flex-wrap gap-2">
              {data.website && (
                <SocialLink href={data.website} icon={<Globe className="h-3 w-3" />}>Website</SocialLink>
              )}
              {data.linkedin && (
                <SocialLink href={data.linkedin} icon={<Linkedin className="h-3 w-3" />}>LinkedIn</SocialLink>
              )}
              {data.github && (
                <SocialLink href={data.github} icon={<Github className="h-3 w-3" />}>GitHub</SocialLink>
              )}
            </div>
          </div>
        </header>

        {/* Projects (top priority) */}
        {data.projects.length > 0 && (
          <section>
            <SectionHeading icon={<FolderGit2 className="h-4 w-4" />} title="Projects" accent="blue" />
            <div className="grid gap-5 sm:grid-cols-2">
              {data.projects.map((proj) => (
                <article
                  key={proj.name}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-blue-500/0 blur-3xl group-hover:bg-blue-500/20 transition-colors duration-500" />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-200 transition-colors">
                        {proj.name}
                      </h3>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-500 hover:text-blue-400 transition-colors"
                          aria-label={`Open ${proj.name}`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-medium rounded-md border border-blue-500/20 bg-blue-500/10 text-blue-300 px-2 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Skills (grouped) */}
        {data.skills.length > 0 && (
          <section>
            <SectionHeading icon={<Sparkles className="h-4 w-4" />} title="Skills" accent="purple" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {frontend.length > 0 && (
                <SkillGroup
                  icon={<Layout className="h-4 w-4" />}
                  title="Frontend"
                  skills={frontend}
                  badgeClass="border-blue-500/30 bg-blue-500/10 text-blue-300"
                  iconClass="bg-blue-500/15 text-blue-400"
                />
              )}
              {backend.length > 0 && (
                <SkillGroup
                  icon={<Server className="h-4 w-4" />}
                  title="Backend"
                  skills={backend}
                  badgeClass="border-purple-500/30 bg-purple-500/10 text-purple-300"
                  iconClass="bg-purple-500/15 text-purple-400"
                />
              )}
              {tools.length > 0 && (
                <SkillGroup
                  icon={<Wrench className="h-4 w-4" />}
                  title="Tools"
                  skills={tools}
                  badgeClass="border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
                  iconClass="bg-indigo-500/15 text-indigo-400"
                />
              )}
              {other.length > 0 && (
                <SkillGroup
                  icon={<Sparkles className="h-4 w-4" />}
                  title="Other"
                  skills={other}
                  badgeClass="border-slate-600 bg-slate-800 text-slate-300"
                  iconClass="bg-slate-800 text-slate-400"
                />
              )}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section>
            <SectionHeading icon={<Briefcase className="h-4 w-4" />} title="Experience" accent="blue" />
            <div className="relative space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500/40 before:via-purple-500/40 before:to-transparent">
              {data.experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`} className="relative pl-8">
                  <span className="absolute left-0 top-3 h-4 w-4 rounded-full border-2 border-blue-400 bg-slate-950 shadow-[0_0_12px_rgba(59,130,246,0.5)]" />
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-5 hover:border-blue-500/30 hover:bg-slate-900 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                      <span className="text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full px-2.5 py-0.5">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {exp.company}
                    </p>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section className="pb-8">
            <SectionHeading icon={<GraduationCap className="h-4 w-4" />} title="Education" accent="purple" />
            <div className="grid gap-3 sm:grid-cols-2">
              {data.education.map((edu) => (
                <div
                  key={`${edu.institution}-${edu.degree}`}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-5 hover:border-purple-500/30 transition-colors"
                >
                  <p className="text-sm font-semibold text-white">{edu.degree}</p>
                  <p className="text-xs text-slate-400 mt-1">{edu.institution}</p>
                  <p className="text-xs text-purple-300 font-medium mt-1">{edu.year}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SocialLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300 transition-all"
    >
      {icon} {children}
    </a>
  );
}

function SectionHeading({
  icon,
  title,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  accent: "blue" | "purple";
}) {
  const iconClass =
    accent === "blue"
      ? "bg-blue-500/15 text-blue-400 border-blue-500/30"
      : "bg-purple-500/15 text-purple-400 border-purple-500/30";
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className={`inline-flex items-center justify-center h-8 w-8 rounded-lg border ${iconClass}`}>
        {icon}
      </span>
      <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
      <span className="flex-1 h-px bg-gradient-to-r from-slate-800 to-transparent ml-2" />
    </div>
  );
}

function SkillGroup({
  icon,
  title,
  skills,
  badgeClass,
  iconClass,
}: {
  icon: React.ReactNode;
  title: string;
  skills: string[];
  badgeClass: string;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className={`inline-flex items-center justify-center h-7 w-7 rounded-lg ${iconClass}`}>
          {icon}
        </span>
        <h3 className="text-sm font-semibold text-white uppercase tracking-wide">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((s) => (
          <span
            key={s}
            className={`text-xs font-medium rounded-md border px-2 py-0.5 ${badgeClass}`}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
