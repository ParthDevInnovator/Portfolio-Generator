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
    <div className="relative min-h-screen pb-16">
      {/* Hero gradient banner */}
      <div
        className="absolute inset-x-0 top-0 h-72 -z-10"
        style={{ background: "var(--gradient-hero)" }}
        aria-hidden
      />
      <div
        className="absolute inset-x-0 top-0 h-72 -z-10 opacity-40"
        style={{ backgroundImage: "var(--gradient-mesh)" }}
        aria-hidden
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 space-y-6">
        {/* Hero card */}
        <div className="rounded-3xl bg-card/95 backdrop-blur-md border shadow-[var(--shadow-elegant)] p-8 sm:p-10 text-center space-y-4 relative overflow-hidden">
          <div
            className="absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--gradient-hero)" }}
            aria-hidden
          />
          <div
            className="relative mx-auto w-24 h-24 rounded-2xl flex items-center justify-center text-primary-foreground text-3xl font-bold shadow-[var(--shadow-glow)] rotate-3 hover:rotate-0 transition-transform"
            style={{ background: "var(--gradient-hero)" }}
          >
            {initials}
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground tracking-tight">{data.name}</h1>
            <p className="text-primary-dark font-semibold text-lg">{data.title}</p>
          </div>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">{data.summary}</p>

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
          <div className="rounded-3xl bg-card border p-6 sm:p-8 shadow-[var(--shadow-soft)]">
            <CardHeading icon={<Code2 className="h-4 w-4" />} title="Skills & Expertise" />
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, idx) => (
                <span
                  key={skill}
                  className="rounded-xl px-3.5 py-1.5 text-sm font-medium border transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                  style={{
                    background: idx % 2 === 0 ? "var(--gradient-card)" : "var(--surface-blue)",
                    borderColor: "color-mix(in oklab, var(--primary) 20%, transparent)",
                    color: "var(--primary-dark)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div className="rounded-3xl bg-card border p-6 sm:p-8 shadow-[var(--shadow-soft)]">
            <CardHeading icon={<Briefcase className="h-4 w-4" />} title="Experience" />
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="relative rounded-2xl border bg-gradient-to-br from-card to-surface-blue p-5 hover:shadow-[var(--shadow-soft)] hover:border-primary/30 transition-all group"
                >
                  <div
                    className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full"
                    style={{ background: "var(--gradient-hero)" }}
                  />
                  <div className="pl-3">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="font-bold text-foreground text-lg">{exp.role}</h3>
                      <span className="text-xs font-semibold text-primary-dark bg-primary-light rounded-full px-3 py-1">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-semibold mt-0.5">{exp.company}</p>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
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
                  className="group relative overflow-hidden rounded-2xl bg-card border p-6 space-y-3 flex flex-col hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1 transition-all"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ background: "var(--gradient-hero)" }}
                  />
                  <div
                    className="absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity"
                    style={{ background: "var(--gradient-hero)" }}
                  />
                  <div className="flex items-baseline justify-between gap-2 pt-1">
                    <h3 className="font-bold text-foreground text-lg">{proj.name}</h3>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:text-primary-dark hover:scale-110 transition-all"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-primary-light text-primary-dark rounded-md px-2 py-0.5 font-medium"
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
          <div className="rounded-3xl bg-card border p-6 sm:p-8 shadow-[var(--shadow-soft)]">
            <CardHeading icon={<GraduationCap className="h-4 w-4" />} title="Education" />
            <div className="grid gap-3 sm:grid-cols-2">
              {data.education.map((edu) => (
                <div
                  key={`${edu.institution}-${edu.degree}`}
                  className="rounded-2xl border bg-surface-blue/50 p-4 hover:border-primary/30 transition-colors"
                >
                  <p className="font-bold text-foreground">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground mt-1">{edu.institution}</p>
                  <p className="text-xs font-semibold text-primary-dark mt-2">{edu.year}</p>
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
      className="inline-flex items-center gap-1.5 text-xs bg-surface-blue text-foreground rounded-full px-3 py-1.5 hover:bg-primary-light hover:text-primary-dark transition-colors border border-border"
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
      className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-primary-light text-primary-dark hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:shadow-[var(--shadow-glow)] transition-all"
    >
      {icon}
    </a>
  );
}

function CardHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <span
        className="inline-flex items-center justify-center h-9 w-9 rounded-xl text-primary-foreground shadow-[var(--shadow-soft)]"
        style={{ background: "var(--gradient-hero)" }}
      >
        {icon}
      </span>
      <h2 className="text-xl font-bold text-foreground tracking-tight">{title}</h2>
    </div>
  );
}
