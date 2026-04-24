import { ExternalLink, Mail, MapPin, Globe, Github, Linkedin } from "lucide-react";
import type { ResumeData } from "@/lib/resumeData";

interface PulikTemplateProps {
  data: ResumeData;
}

export function PulikTemplate({ data }: PulikTemplateProps) {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-300">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-24 pb-20">
        {/* Hero */}
        <section className="space-y-3">
          {data.name && (
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
              {data.name}
            </h1>
          )}
          {data.title && (
            <p className="text-lg text-sky-400 font-medium">{data.title}</p>
          )}
          {data.summary && (
            <p className="text-gray-400 leading-relaxed pt-2">{data.summary}</p>
          )}

          {/* Contact links */}
          {(data.email || data.location || data.website || data.github || data.linkedin) && (
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-4 text-sm text-gray-400">
              {data.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {data.location}
                </span>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors">
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  {data.email}
                </a>
              )}
              {data.website && (
                <a href={data.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors">
                  <Globe className="h-3.5 w-3.5 text-sky-400" />
                  Website
                </a>
              )}
              {data.github && (
                <a href={data.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors">
                  <Github className="h-3.5 w-3.5 text-sky-400" />
                  GitHub
                </a>
              )}
              {data.linkedin && (
                <a href={data.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors">
                  <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </section>

        {/* Featured Projects */}
        {data.projects && data.projects.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-5">
              Featured Projects
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.projects.map((project, i) => (
                <article
                  key={i}
                  className="group rounded-xl border border-gray-800 bg-gray-900 p-5 hover:border-sky-500/40 hover:bg-gray-900/80 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {project.name}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-500 hover:text-sky-400 transition-colors shrink-0"
                        aria-label={`Open ${project.name}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  {project.description && (
                    <p className="text-sm text-gray-400 leading-relaxed mb-3">
                      {project.description}
                    </p>
                  )}
                  {project.tech && project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t, j) => (
                        <span
                          key={j}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-300 border border-sky-500/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-5">
              Experience
            </h2>
            <div className="space-y-5">
              {data.experience.map((item, i) => (
                <div key={i} className="border-l-2 border-gray-800 pl-4 hover:border-sky-500/50 transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-white font-medium">{item.role}</h3>
                    <span className="text-xs text-gray-500">{item.period}</span>
                  </div>
                  <p className="text-sm text-sky-400/90 mb-1">{item.company}</p>
                  {item.description && (
                    <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-5">
              Education
            </h2>
            <div className="space-y-4">
              {data.education.map((item, i) => (
                <div key={i} className="border-l-2 border-gray-800 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-white font-medium">{item.degree}</h3>
                    <span className="text-xs text-gray-500">{item.year}</span>
                  </div>
                  <p className="text-sm text-sky-400/90">{item.institution}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-5">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-md bg-gray-900 border border-gray-800 text-gray-300 hover:border-sky-500/40 hover:text-sky-300 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-20 pt-6 border-t border-gray-900 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} {data.name}
        </footer>
      </div>
    </div>
  );
}
