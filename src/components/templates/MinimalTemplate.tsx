import type { ResumeData } from "@/lib/resumeData";
import { Mail, Phone, MapPin, Globe, Linkedin, Github, ExternalLink, Briefcase, GraduationCap, Sparkles, Code2 } from "lucide-react";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="relative min-h-screen bg-white text-slate-800">
      <div className="max-w-4xl mx-auto py-16 px-6 space-y-14">
        {/* Header */}
        <header className="relative">
          <div className="relative space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              <Sparkles className="h-3 w-3 text-sky-500" />
              Available for opportunities
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">
              {data.name}
            </h1>
            <p className="text-xl text-sky-600 font-medium">{data.title}</p>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {data.summary}
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3 text-sm text-slate-500">
              {data.email && (
                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 hover:text-sky-600 transition-colors">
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 transition-all"
                >
                  <Globe className="h-3 w-3" /> Website
                </a>
              )}
              {data.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 transition-all"
                >
                  <Linkedin className="h-3 w-3" /> LinkedIn
                </a>
              )}
              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 transition-all"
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
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 hover:-translate-y-0.5 transition-all"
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
            <div className="relative space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
              {data.experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`} className="relative pl-8">
                  <span className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-sky-500 bg-white" />
                  <div className="rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md hover:border-sky-200 hover:-translate-y-0.5 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-lg font-semibold text-slate-900">{exp.role}</h3>
                      <span className="text-xs font-medium text-sky-700 bg-sky-50 rounded-full px-2.5 py-0.5">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-sky-600 font-medium">{exp.company}</p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{exp.description}</p>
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
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 hover:shadow-lg hover:border-sky-200 hover:-translate-y-1 transition-all"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-sky-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900">{proj.name}</h3>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-500 hover:text-sky-700 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.tech.map((t) => (
                      <span key={t} className="text-xs bg-slate-100 text-slate-700 rounded-md px-2 py-0.5 font-medium">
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
                <div key={`${edu.institution}-${edu.degree}`} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-sky-300 transition-colors">
                  <p className="text-sm font-semibold text-slate-900">{edu.degree}</p>
                  <p className="text-xs text-slate-500 mt-1">{edu.institution}</p>
                  <p className="text-xs text-sky-600 font-medium mt-1">{edu.year}</p>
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
      <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-slate-100 text-sky-600">
        {icon}
      </span>
      <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
      <span className="flex-1 h-px bg-slate-200 ml-2" />
    </div>
  );
}
