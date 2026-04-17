import type { ResumeData } from "@/lib/resumeData";
import { Mail, Phone, MapPin, Globe, Linkedin, Github, ExternalLink, Briefcase, GraduationCap, Sparkles, Code2 } from "lucide-react";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="relative min-h-screen">
      {/* Decorative background mesh */}
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{ backgroundImage: "var(--gradient-mesh)" }}
        aria-hidden
      />

      <div className="max-w-4xl mx-auto py-16 px-6 space-y-14">
        {/* Header */}
        <header className="relative">
          <div
            className="absolute -inset-6 -z-10 rounded-3xl opacity-50 blur-2xl"
            style={{ background: "var(--gradient-hero)" }}
            aria-hidden
          />
          <div className="relative space-y-4 rounded-3xl border bg-card/70 backdrop-blur-sm p-8 shadow-[var(--shadow-soft)]">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary-dark">
              <Sparkles className="h-3 w-3" />
              Available for opportunities
            </div>
            <h1
              className="text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-hero)" }}
            >
              {data.name}
            </h1>
            <p className="text-xl text-primary-dark font-medium">{data.title}</p>
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
              {data.summary}
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3 text-sm text-muted-foreground">
              {data.email && (
                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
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

            <div className="flex flex-wrap gap-2 pt-2">
              {data.website && (
                <a
                  href={data.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-light px-3 py-1.5 text-xs font-medium text-primary-dark hover:bg-primary hover:text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)]"
                >
                  <Globe className="h-3 w-3" /> Website
                </a>
              )}
              {data.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-light px-3 py-1.5 text-xs font-medium text-primary-dark hover:bg-primary hover:text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)]"
                >
                  <Linkedin className="h-3 w-3" /> LinkedIn
                </a>
              )}
              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-light px-3 py-1.5 text-xs font-medium text-primary-dark hover:bg-primary hover:text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)]"
                >
                  <Github className="h-3 w-3" /> GitHub
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <SectionHeading icon={<Code2 className="h-4 w-4" />} title="Skills" />
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-primary/15 bg-card px-3.5 py-1.5 text-sm font-medium text-foreground shadow-sm hover:border-primary/40 hover:bg-primary-light hover:-translate-y-0.5 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section>
            <SectionHeading icon={<Briefcase className="h-4 w-4" />} title="Experience" />
            <div className="relative space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-primary/40 before:via-primary/20 before:to-transparent">
              {data.experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`} className="relative pl-8">
                  <span className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-primary bg-background shadow-[var(--shadow-glow)]" />
                  <div className="rounded-xl border bg-card p-5 hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                      <span className="text-xs font-medium text-primary-dark bg-primary-light rounded-full px-2.5 py-0.5">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium">{exp.company}</p>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section>
            <SectionHeading icon={<Sparkles className="h-4 w-4" />} title="Projects" />
            <div className="grid gap-4 sm:grid-cols-2">
              {data.projects.map((proj) => (
                <div
                  key={proj.name}
                  className="group relative overflow-hidden rounded-xl border bg-card p-5 hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1 transition-all"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "var(--gradient-hero)" }}
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground">{proj.name}</h3>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:text-primary-dark transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.tech.map((t) => (
                      <span key={t} className="text-xs bg-surface-blue text-primary-dark rounded-md px-2 py-0.5 font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section>
            <SectionHeading icon={<GraduationCap className="h-4 w-4" />} title="Education" />
            <div className="grid gap-3 sm:grid-cols-2">
              {data.education.map((edu) => (
                <div key={`${edu.institution}-${edu.degree}`} className="rounded-xl border bg-card p-4 hover:border-primary/30 transition-colors">
                  <p className="text-sm font-semibold text-foreground">{edu.degree}</p>
                  <p className="text-xs text-muted-foreground mt-1">{edu.institution}</p>
                  <p className="text-xs text-primary-dark font-medium mt-1">{edu.year}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SectionHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-primary-light text-primary-dark">
        {icon}
      </span>
      <h2 className="text-xl font-bold text-foreground tracking-tight">{title}</h2>
      <span className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent ml-2" />
    </div>
  );
}
