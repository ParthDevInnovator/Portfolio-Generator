import type { ResumeData } from "@/lib/resumeData";
import { Mail, MapPin, Globe, Linkedin, Github, ExternalLink, Briefcase, GraduationCap, Sparkles, Code2, Phone } from "lucide-react";

export function SimpleCardTemplate({ data }: { data: ResumeData }) {
  const initials = data.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative min-h-screen pb-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-fuchsia-50">
      {/* Hero gradient banner */}
      <div
        className="absolute inset-x-0 top-0 h-72 -z-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600"
        aria-hidden
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-16 space-y-6">
        {/* Hero card */}
        <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-purple-100 shadow-2xl shadow-purple-500/20 p-8 sm:p-10 text-center space-y-4 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br from-purple-400 to-fuchsia-400 opacity-20 blur-3xl" aria-hidden />
          <div className="relative mx-auto w-24 h-24 rounded-2xl flex items-center justify-center text-white text-3xl font-bold bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 shadow-xl shadow-purple-500/40 rotate-3 hover:rotate-0 transition-transform">
            {initials}
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-700 via-purple-700 to-fuchsia-700 bg-clip-text text-transparent">{data.name}</h1>
            <p className="text-purple-700 font-semibold text-lg">{data.title}</p>
          </div>
          <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">{data.summary}</p>

          <div className="flex justify-center flex-wrap gap-2 pt-3">
            {data.email && (
              <ContactPill href={`mailto:${data.email}`} icon={<Mail className="h-3 w-3" />} label={data.email} />
            )}
            {data.phone && <ContactPill icon={<Phone className="h-3 w-3" />} label={data.phone} />}
            {data.location && <ContactPill icon={<MapPin className="h-3 w-3" />} label={data.location} />}
          </div>

          <div className="flex justify-center gap-2 pt-2">
            {data.website && <SocialButton href={data.website} icon={<Globe className="h-4 w-4" />} />}
            {data.linkedin && <SocialButton href={data.linkedin} icon={<Linkedin className="h-4 w-4" />} />}
            {data.github && <SocialButton href={data.github} icon={<Github className="h-4 w-4" />} />}
          </div>
        </div>

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="rounded-3xl bg-white border border-purple-100 p-6 sm:p-8 shadow-lg shadow-purple-500/10">
            <CardHeading icon={<Code2 className="h-4 w-4" />} title="Skills & Expertise" />
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl px-3.5 py-1.5 text-sm font-medium border border-purple-200 bg-gradient-to-br from-indigo-50 to-purple-50 text-purple-800 hover:-translate-y-0.5 hover:shadow-md hover:shadow-purple-500/20 hover:border-purple-300 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div className="rounded-3xl bg-white border border-purple-100 p-6 sm:p-8 shadow-lg shadow-purple-500/10">
            <CardHeading icon={<Briefcase className="h-4 w-4" />} title="Experience" />
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="relative rounded-2xl border border-purple-100 bg-gradient-to-br from-white to-indigo-50/40 p-5 hover:shadow-md hover:shadow-purple-500/20 hover:border-purple-300 transition-all"
                >
                  <div className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-gradient-to-b from-indigo-500 via-purple-500 to-fuchsia-500" />
                  <div className="pl-3">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="font-bold text-slate-900 text-lg">{exp.role}</h3>
                      <span className="text-xs font-semibold text-purple-700 bg-purple-100 rounded-full px-3 py-1">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-indigo-600 font-semibold mt-0.5">{exp.company}</p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects grid */}
        {data.projects.length > 0 && (
          <div>
            <div className="px-2 mb-4">
              <CardHeading icon={<Sparkles className="h-4 w-4" />} title="Featured Projects" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.projects.map((proj) => (
                <div
                  key={proj.name}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-6 space-y-3 flex flex-col hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-1 hover:border-purple-300 transition-all"
                >
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500" />
                  <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-purple-400 to-fuchsia-400 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity" />
                  <div className="flex items-baseline justify-between gap-2 pt-1">
                    <h3 className="font-bold text-slate-900 text-lg">{proj.name}</h3>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-purple-500 hover:text-purple-700 hover:scale-110 transition-all"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-indigo-100 text-indigo-700 rounded-md px-2 py-0.5 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div className="rounded-3xl bg-white border border-purple-100 p-6 sm:p-8 shadow-lg shadow-purple-500/10">
            <CardHeading icon={<GraduationCap className="h-4 w-4" />} title="Education" />
            <div className="grid gap-3 sm:grid-cols-2">
              {data.education.map((edu) => (
                <div
                  key={`${edu.institution}-${edu.degree}`}
                  className="rounded-2xl border border-purple-100 bg-gradient-to-br from-indigo-50/60 to-purple-50/60 p-4 hover:border-purple-300 transition-colors"
                >
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-sm text-slate-600 mt-1">{edu.institution}</p>
                  <p className="text-xs font-semibold text-purple-700 mt-2">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ContactPill({ href, icon, label }: { href?: string; icon: React.ReactNode; label: string }) {
  const Component = href ? "a" : "span";
  return (
    <Component
      {...(href ? { href } : {})}
      className="inline-flex items-center gap-1.5 text-xs bg-purple-50 text-slate-700 rounded-full px-3 py-1.5 hover:bg-purple-100 hover:text-purple-800 transition-colors border border-purple-200"
    >
      {icon}
      {label}
    </Component>
  );
}

function SocialButton({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-purple-100 text-purple-700 hover:bg-gradient-to-br hover:from-indigo-500 hover:to-fuchsia-500 hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-purple-500/40 transition-all"
    >
      {icon}
    </a>
  );
}

function CardHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <span className="inline-flex items-center justify-center h-9 w-9 rounded-xl text-white shadow-md shadow-purple-500/30 bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500">
        {icon}
      </span>
      <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
    </div>
  );
}
