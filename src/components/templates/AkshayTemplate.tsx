import type { ResumeData } from "@/lib/resumeData";
import {
  Linkedin,
  Github,
  Instagram,
  Mail,
  ExternalLink,
  MapPin,
  Sparkles,
  Code2,
  Palette,
  Layout,
  Zap,
  Globe,
  Box,
} from "lucide-react";

interface Props {
  data: ResumeData;
}

/**
 * Akshay – clean, minimal light frontend portfolio theme.
 * Centered narrow layout, soft shadows, teal accent, full-width social cards.
 */
export function AkshayTemplate({ data }: Props) {
  const initials = (data.name || "?")
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Pick the most "featured" project: first one with a link, else first.
  const featured =
    data.projects?.find((p) => !!p.link) ?? data.projects?.[0] ?? null;
  const otherProjects =
    data.projects?.filter((p) => p !== featured).slice(0, 2) ?? [];

  // Instagram is not in ResumeData; derive a sensible value if present in
  // website (best-effort) — otherwise hide.
  const instagram =
    data.website && data.website.includes("instagram.com") ? data.website : null;

  const hasSocial = !!(
    data.linkedin ||
    data.github ||
    instagram ||
    data.email
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-teal-50/30 text-gray-800">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 pt-24 pb-20">
        {/* Hero */}
        <section className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 blur-xl opacity-40" />
            <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-teal-500/30 ring-4 ring-white">
              {initials}
            </div>
          </div>
          <h1 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            {data.name}
          </h1>
          {data.title && (
            <p className="mt-1.5 text-teal-600 font-medium">{data.title}</p>
          )}
          {data.summary && (
            <p className="mt-4 text-gray-600 text-[15px] leading-relaxed max-w-md">
              {data.summary}
            </p>
          )}
          {data.location && (
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-gray-500">
              <MapPin className="h-3.5 w-3.5" />
              {data.location}
            </div>
          )}
        </section>

        {/* Social Links — full-width stacked cards */}
        {hasSocial && (
          <section className="mt-10 space-y-3">
            {data.linkedin && (
              <SocialCard
                href={data.linkedin}
                label="LinkedIn"
                sublabel="Connect with me"
                icon={<Linkedin className="h-5 w-5" />}
                color="from-sky-500 to-blue-600"
              />
            )}
            {data.github && (
              <SocialCard
                href={data.github}
                label="GitHub"
                sublabel="Check out my code"
                icon={<Github className="h-5 w-5" />}
                color="from-gray-800 to-gray-950"
              />
            )}
            {instagram && (
              <SocialCard
                href={instagram}
                label="Instagram"
                sublabel="Follow me"
                icon={<Instagram className="h-5 w-5" />}
                color="from-pink-500 to-rose-600"
              />
            )}
            {data.email && (
              <SocialCard
                href={`mailto:${data.email}`}
                label="Email"
                sublabel={data.email}
                icon={<Mail className="h-5 w-5" />}
                color="from-teal-500 to-emerald-600"
              />
            )}
          </section>
        )}

        {/* Featured Project */}
        {featured && (
          <section className="mt-12">
            <SectionHeading>Featured Project</SectionHeading>
            <a
              href={featured.link || "#"}
              target={featured.link ? "_blank" : undefined}
              rel={featured.link ? "noopener noreferrer" : undefined}
              className="group mt-4 block rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-teal-200 hover:-translate-y-0.5 transition-all overflow-hidden"
            >
              <div className="relative h-32 bg-gradient-to-br from-teal-400 via-emerald-400 to-cyan-400 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,white,transparent_50%)]" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] font-semibold text-teal-700 uppercase tracking-wider">
                  <Sparkles className="h-3 w-3" /> Featured
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                    {featured.name}
                  </h3>
                  {featured.link && (
                    <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-teal-600 transition-colors flex-shrink-0 mt-1" />
                  )}
                </div>
                {featured.description && (
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {featured.description}
                  </p>
                )}
                {featured.tech?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featured.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-teal-50 border border-teal-100 px-2 py-0.5 text-[11px] font-medium text-teal-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>

            {otherProjects.length > 0 && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {otherProjects.map((p) => (
                  <a
                    key={p.name}
                    href={p.link || "#"}
                    target={p.link ? "_blank" : undefined}
                    rel={p.link ? "noopener noreferrer" : undefined}
                    className="group block rounded-xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md hover:border-teal-200 hover:-translate-y-0.5 transition-all p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-gray-900 group-hover:text-teal-600 transition-colors">
                        {p.name}
                      </h4>
                      {p.link && (
                        <ExternalLink className="h-3.5 w-3.5 text-gray-400 group-hover:text-teal-600 transition-colors flex-shrink-0" />
                      )}
                    </div>
                    {p.description && (
                      <p className="mt-1.5 text-xs text-gray-600 leading-relaxed line-clamp-2">
                        {p.description}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Skills — icon-based grid */}
        {data.skills && data.skills.length > 0 && (
          <section className="mt-12">
            <SectionHeading>Skills</SectionHeading>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {data.skills.slice(0, 12).map((skill) => (
                <div
                  key={skill}
                  className="group flex items-center gap-2.5 rounded-xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md hover:border-teal-200 hover:-translate-y-0.5 transition-all p-3"
                >
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-teal-50 text-teal-600 group-hover:bg-teal-100 transition-colors">
                    {iconForSkill(skill)}
                  </span>
                  <span className="text-sm font-medium text-gray-800 truncate">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mt-12">
            <SectionHeading>Experience</SectionHeading>
            <div className="mt-4 space-y-3">
              {data.experience.map((exp, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow p-5"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">
                        {exp.role}
                      </h4>
                      <p className="text-xs text-teal-600 font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    {exp.period && (
                      <span className="text-[11px] text-gray-500 font-medium">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  {exp.description && (
                    <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <section className="mt-12">
            <SectionHeading>Education</SectionHeading>
            <div className="mt-4 space-y-2.5">
              {data.education.map((ed, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">
                      {ed.degree}
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5">
                      {ed.institution}
                    </p>
                  </div>
                  {ed.year && (
                    <span className="text-[11px] text-gray-500 font-medium">
                      {ed.year}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional interactive block — small "let's connect" card */}
        {(data.email || data.linkedin) && (
          <section className="mt-12">
            <div className="rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 p-6 text-white shadow-lg shadow-teal-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-white/20 backdrop-blur">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold">Let's build something</h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    Open to interesting frontend opportunities.
                  </p>
                </div>
              </div>
              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white text-teal-700 px-4 py-2 text-sm font-semibold hover:bg-teal-50 transition-colors"
                >
                  <Mail className="h-4 w-4" /> Say hello
                </a>
              )}
            </div>
          </section>
        )}

        <footer className="mt-14 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} {data.name}
        </footer>
      </div>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[11px] uppercase tracking-[0.2em] text-gray-500 font-semibold">
      {children}
    </h2>
  );
}

function SocialCard({
  href,
  label,
  sublabel,
  icon,
  color,
}: {
  href: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      className="group flex items-center gap-3 rounded-xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md hover:border-teal-200 hover:-translate-y-0.5 transition-all p-4"
    >
      <span
        className={`inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br ${color} text-white shadow-sm`}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-gray-900">{label}</div>
        <div className="text-xs text-gray-500 truncate">{sublabel}</div>
      </div>
      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
    </a>
  );
}

function iconForSkill(skill: string) {
  const s = skill.toLowerCase();
  if (/(react|vue|angular|svelte|next|remix)/.test(s))
    return <Code2 className="h-4 w-4" />;
  if (/(css|tailwind|sass|design|figma|ui|ux)/.test(s))
    return <Palette className="h-4 w-4" />;
  if (/(html|layout|responsive)/.test(s)) return <Layout className="h-4 w-4" />;
  if (/(node|api|graphql|server|backend|sql|mongo|postgres)/.test(s))
    return <Box className="h-4 w-4" />;
  if (/(performance|vite|webpack|build|speed)/.test(s))
    return <Zap className="h-4 w-4" />;
  if (/(web|browser|http|seo)/.test(s)) return <Globe className="h-4 w-4" />;
  return <Sparkles className="h-4 w-4" />;
}
