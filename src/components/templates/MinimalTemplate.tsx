import type { ResumeData } from "@/lib/resumeData";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="max-w-3xl mx-auto py-12 px-6 space-y-10">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground tracking-tight">{data.name}</h1>
        <p className="text-lg text-primary font-medium">{data.title}</p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{data.summary}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-xs text-muted-foreground">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          {data.website && (
            <a href={data.website} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline">
              Website
            </a>
          )}
          {data.linkedin && (
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline">
              LinkedIn
            </a>
          )}
          {data.github && (
            <a href={data.github} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline">
              GitHub
            </a>
          )}
        </div>
      </header>

      {/* Skills */}
      {data.skills.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-primary-light text-primary-dark px-3 py-1 text-xs font-medium">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Experience</h2>
          <div className="space-y-5">
            {data.experience.map((exp) => (
              <div key={`${exp.company}-${exp.role}`}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="text-base font-semibold text-foreground">{exp.role}</h3>
                  <span className="text-xs text-muted-foreground">{exp.period}</span>
                </div>
                <p className="text-sm text-primary font-medium">{exp.company}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Projects</h2>
          <div className="space-y-4">
            {data.projects.map((proj) => (
              <div key={proj.name}>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-base font-semibold text-foreground">{proj.name}</h3>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline">
                      ↗
                    </a>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{proj.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {proj.tech.map((t) => (
                    <span key={t} className="text-xs bg-muted text-muted-foreground rounded px-2 py-0.5">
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
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Education</h2>
          <div className="space-y-2">
            {data.education.map((edu) => (
              <div key={`${edu.institution}-${edu.degree}`}>
                <p className="text-sm font-semibold text-foreground">{edu.degree}</p>
                <p className="text-xs text-muted-foreground">
                  {edu.institution} · {edu.year}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
