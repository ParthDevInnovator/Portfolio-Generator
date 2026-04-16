import type { ResumeData } from "@/lib/resumeData";

export function SimpleCardTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 space-y-8">
      {/* Hero card */}
      <div className="rounded-2xl bg-card border p-8 text-center space-y-3">
        <div className="mx-auto w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
          {data.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)}
        </div>
        <h1 className="text-3xl font-bold text-foreground">{data.name}</h1>
        <p className="text-primary font-medium">{data.title}</p>
        <p className="text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">{data.summary}</p>
        <div className="flex justify-center flex-wrap gap-3 pt-2">
          {data.email && (
            <a href={`mailto:${data.email}`} className="text-xs bg-surface-blue text-foreground rounded-full px-3 py-1 hover:bg-accent transition-colors">
              {data.email}
            </a>
          )}
          {data.location && (
            <span className="text-xs bg-surface-blue text-foreground rounded-full px-3 py-1">
              {data.location}
            </span>
          )}
        </div>
        <div className="flex justify-center gap-3 pt-1">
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
      </div>

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="rounded-2xl bg-card border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-lg bg-primary-light text-primary-dark px-3 py-1.5 text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="rounded-2xl bg-card border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Experience</h2>
          <div className="space-y-5">
            {data.experience.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} className="border-l-2 border-primary/30 pl-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-semibold text-foreground">{exp.role}</h3>
                  <span className="text-xs text-muted-foreground">{exp.period}</span>
                </div>
                <p className="text-sm text-primary font-medium">{exp.company}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects grid */}
      {data.projects.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.projects.map((proj) => (
              <div key={proj.name} className="rounded-2xl bg-card border p-5 space-y-2 flex flex-col">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-semibold text-foreground">{proj.name}</h3>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline">
                      ↗
                    </a>
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{proj.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tech.map((t) => (
                    <span key={t} className="text-xs bg-muted text-muted-foreground rounded px-2 py-0.5">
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
        <div className="rounded-2xl bg-card border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Education</h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={`${edu.institution}-${edu.degree}`}>
                <p className="font-semibold text-foreground text-sm">{edu.degree}</p>
                <p className="text-xs text-muted-foreground">
                  {edu.institution} · {edu.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
