import { useMemo } from "react";
import { Mail, Github, Linkedin, Globe, MapPin, Phone, ExternalLink, Server, Database, Cpu, Wrench, Code2 } from "lucide-react";
import type { ResumeData } from "@/lib/resumeData";
import { Button } from "@/components/ui/button";

interface HafiqTemplateProps {
  data: ResumeData;
}

const LANGUAGE_KEYWORDS = ["javascript", "typescript", "python", "go", "golang", "rust", "java", "kotlin", "c++", "c#", "ruby", "php", "scala", "elixir", "swift"];
const FRAMEWORK_KEYWORDS = ["node", "express", "nest", "fastapi", "django", "flask", "spring", "rails", "laravel", "graphql", "grpc", "react", "next"];
const DATABASE_KEYWORDS = ["postgres", "postgresql", "mysql", "mongo", "mongodb", "redis", "sqlite", "dynamodb", "cassandra", "elasticsearch", "neo4j", "supabase", "firebase"];
const DEVOPS_KEYWORDS = ["aws", "gcp", "azure", "docker", "kubernetes", "k8s", "terraform", "ansible", "ci/cd", "jenkins", "github actions", "gitlab", "nginx", "linux", "bash", "kafka", "rabbitmq"];

function categorize(skills: string[]) {
  const groups: Record<string, string[]> = {
    Languages: [],
    Frameworks: [],
    Databases: [],
    "DevOps / Infra": [],
    Tools: [],
  };
  for (const s of skills) {
    const lower = s.toLowerCase();
    if (LANGUAGE_KEYWORDS.some((k) => lower.includes(k))) groups.Languages.push(s);
    else if (DATABASE_KEYWORDS.some((k) => lower.includes(k))) groups.Databases.push(s);
    else if (DEVOPS_KEYWORDS.some((k) => lower.includes(k))) groups["DevOps / Infra"].push(s);
    else if (FRAMEWORK_KEYWORDS.some((k) => lower.includes(k))) groups.Frameworks.push(s);
    else groups.Tools.push(s);
  }
  return groups;
}

function parseYears(period: string): number {
  const nums = period.match(/\d{4}/g);
  if (!nums || nums.length === 0) return 0;
  const start = parseInt(nums[0], 10);
  const end = nums[1] ? parseInt(nums[1], 10) : new Date().getFullYear();
  return Math.max(0, end - start);
}

const groupIcons: Record<string, typeof Server> = {
  Languages: Code2,
  Frameworks: Cpu,
  Databases: Database,
  "DevOps / Infra": Server,
  Tools: Wrench,
};

export function HafiqTemplate({ data }: HafiqTemplateProps) {
  const skillGroups = useMemo(() => categorize(data.skills ?? []), [data.skills]);
  const totalYears = useMemo(
    () => (data.experience ?? []).reduce((acc, e) => acc + parseYears(e.period), 0),
    [data.experience],
  );
  const projectsCount = data.projects?.length ?? 0;

  return (
    <div className="min-h-screen bg-black text-slate-200 relative overflow-hidden">
      {/* Subtle glow background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/3 h-[500px] w-[500px] rounded-full bg-emerald-500/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-orange-500/[0.06] blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,185,129,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <main className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        {/* Hero */}
        <section>
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-4">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="tracking-[0.2em] uppercase">System Online</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3">
            {data.name}
          </h1>
          <p className="text-lg sm:text-xl text-orange-400 font-medium mb-5">
            {data.title}
          </p>
          {data.summary && (
            <p className="text-slate-400 leading-relaxed max-w-3xl mb-7">
              {data.summary}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {data.email && (
              <a href={`mailto:${data.email}`}>
                <Button className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-emerald-400/50 transition-all">
                  <Mail className="h-4 w-4 mr-2" /> Get in touch
                </Button>
              </a>
            )}
            <a href="#projects">
              <Button
                variant="outline"
                className="rounded-lg border-orange-500/40 bg-transparent text-orange-300 hover:bg-orange-500/10 hover:text-orange-200 hover:border-orange-500/60 transition-all"
              >
                View work →
              </Button>
            </a>
          </div>

          {/* Contact strip */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-6 text-xs text-slate-500">
            {data.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {data.location}
              </span>
            )}
            {data.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> {data.phone}
              </span>
            )}
            {data.github && (
              <a href={data.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors">
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
            )}
            {data.linkedin && (
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors">
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            )}
            {data.website && (
              <a href={data.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors">
                <Globe className="h-3.5 w-3.5" /> Website
              </a>
            )}
          </div>
        </section>

        {/* Stats */}
        {(totalYears > 0 || projectsCount > 0) && (
          <section className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {totalYears > 0 && (
              <div className="rounded-xl border border-slate-800 bg-gray-900/60 p-4 hover:border-emerald-500/40 transition-colors">
                <div className="text-2xl font-bold text-emerald-400 font-mono">{totalYears}+</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Years</div>
              </div>
            )}
            {projectsCount > 0 && (
              <div className="rounded-xl border border-slate-800 bg-gray-900/60 p-4 hover:border-orange-500/40 transition-colors">
                <div className="text-2xl font-bold text-orange-400 font-mono">{projectsCount}</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Projects</div>
              </div>
            )}
            {data.experience && data.experience.length > 0 && (
              <div className="rounded-xl border border-slate-800 bg-gray-900/60 p-4 hover:border-emerald-500/40 transition-colors">
                <div className="text-2xl font-bold text-emerald-400 font-mono">{data.experience.length}</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Roles</div>
              </div>
            )}
            {data.skills && data.skills.length > 0 && (
              <div className="rounded-xl border border-slate-800 bg-gray-900/60 p-4 hover:border-orange-500/40 transition-colors">
                <div className="text-2xl font-bold text-orange-400 font-mono">{data.skills.length}</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Skills</div>
              </div>
            )}
          </section>
        )}

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-mono font-semibold mb-6">
              // Tech Stack
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(skillGroups).map(([group, items]) => {
                if (!items.length) return null;
                const Icon = groupIcons[group] ?? Wrench;
                return (
                  <div
                    key={group}
                    className="rounded-xl border border-slate-800 bg-gray-900/50 p-5 hover:border-emerald-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="h-4 w-4 text-orange-400" />
                      <h3 className="text-sm font-semibold text-white">{group}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-xs font-mono bg-black/60 border border-slate-700/60 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects && data.projects.length > 0 && (
          <section id="projects" className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-mono font-semibold mb-6">
              // Featured Projects
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.projects.map((p) => (
                <div
                  key={p.name}
                  className="group rounded-lg border border-slate-800 bg-gray-900/60 p-5 hover:border-emerald-500/40 hover:bg-gray-900/80 transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {p.name}
                    </h3>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-500 hover:text-orange-400 transition-colors shrink-0"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">{p.description}</p>
                  {p.tech && p.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-mono font-semibold mb-6">
              // Experience
            </h2>
            <div className="space-y-3">
              {data.experience.map((e, i) => (
                <div
                  key={`${e.company}-${i}`}
                  className="rounded-lg border border-slate-800 bg-gray-900/50 p-5 hover:border-orange-500/30 transition-colors"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-base font-semibold text-white">
                      {e.role} <span className="text-orange-400">@ {e.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-slate-500">{e.period}</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{e.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-mono font-semibold mb-6">
              // Education
            </h2>
            <div className="space-y-2">
              {data.education.map((ed, i) => (
                <div
                  key={`${ed.institution}-${i}`}
                  className="rounded-lg border border-slate-800 bg-gray-900/50 p-4 flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{ed.degree}</div>
                    <div className="text-xs text-slate-400">{ed.institution}</div>
                  </div>
                  <span className="text-xs font-mono text-slate-500">{ed.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer / Contact */}
        <footer className="mt-20 pt-8 border-t border-slate-800/80 text-center">
          <p className="text-xs font-mono text-slate-600 mb-2">// end of transmission</p>
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="text-emerald-400 hover:text-emerald-300 font-mono text-sm transition-colors"
            >
              {data.email}
            </a>
          )}
        </footer>
      </main>
    </div>
  );
}
