import type { ResumeData } from "@/lib/resumeData";

/**
 * Mohit — Terminal-style developer portfolio.
 * Monospace, dark, command-line inspired. Hides empty sections cleanly.
 */
export function MohitTemplate({ data }: { data: ResumeData }) {
  const hasContact =
    !!(data.email || data.phone || data.location || data.website || data.linkedin || data.github);

  return (
    <div className="min-h-screen bg-[#0a0e14] text-slate-300 font-mono selection:bg-green-400/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Terminal window */}
        <div className="rounded-lg border border-slate-800 bg-[#0d1117] shadow-2xl shadow-black/50 overflow-hidden">
          {/* Terminal title bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-slate-500 tracking-wide">
              ~/portfolio — zsh — 80×24
            </span>
            <span className="text-xs text-slate-600">●</span>
          </div>

          {/* Terminal body */}
          <div className="p-5 sm:p-8 space-y-8 text-sm leading-relaxed">
            {/* Hero */}
            <section>
              <Prompt cmd="whoami" />
              <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-green-400 tracking-tight">
                {data.name}
              </h1>

              <div className="mt-4">
                <Prompt cmd="cat role.txt" />
                <p className="mt-1 text-cyan-300">
                  <span className="text-slate-600">→ </span>
                  {data.title}
                </p>
              </div>

              {data.summary && (
                <div className="mt-4">
                  <Prompt cmd="cat about.md" />
                  <p className="mt-1 text-slate-400">{data.summary}</p>
                </div>
              )}
            </section>

            {/* Metadata */}
            {hasContact && (
              <section>
                <Prompt cmd="cat contact.json" />
                <pre className="mt-1 text-slate-400 whitespace-pre-wrap break-words">
                  <span className="text-slate-600">{"{"}</span>
                  {"\n"}
                  {data.location && (
                    <>
                      {"  "}
                      <Key>location</Key>: <Str>{data.location}</Str>,{"\n"}
                    </>
                  )}
                  {data.email && (
                    <>
                      {"  "}
                      <Key>email</Key>:{" "}
                      <a href={`mailto:${data.email}`} className="text-yellow-300 hover:underline">
                        "{data.email}"
                      </a>
                      ,{"\n"}
                    </>
                  )}
                  {data.phone && (
                    <>
                      {"  "}
                      <Key>phone</Key>: <Str>{data.phone}</Str>,{"\n"}
                    </>
                  )}
                  {data.website && (
                    <>
                      {"  "}
                      <Key>website</Key>:{" "}
                      <a
                        href={data.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-yellow-300 hover:underline"
                      >
                        "{data.website}"
                      </a>
                      ,{"\n"}
                    </>
                  )}
                  {data.linkedin && (
                    <>
                      {"  "}
                      <Key>linkedin</Key>:{" "}
                      <a
                        href={data.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="text-yellow-300 hover:underline"
                      >
                        "{data.linkedin}"
                      </a>
                      ,{"\n"}
                    </>
                  )}
                  {data.github && (
                    <>
                      {"  "}
                      <Key>github</Key>:{" "}
                      <a
                        href={data.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-yellow-300 hover:underline"
                      >
                        "{data.github}"
                      </a>
                      {"\n"}
                    </>
                  )}
                  <span className="text-slate-600">{"}"}</span>
                </pre>
              </section>
            )}

            {/* Skills */}
            {data.skills?.length > 0 && (
              <section>
                <Prompt cmd="ls skills/" />
                <div className="mt-2 flex flex-wrap gap-2">
                  {data.skills.map((s) => (
                    <span
                      key={s}
                      className="text-xs rounded border border-green-500/30 bg-green-500/5 text-green-300 px-2 py-0.5"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {data.projects?.length > 0 && (
              <section>
                <Prompt cmd="ls -la projects/" />
                <div className="mt-2 space-y-3">
                  {data.projects.map((p) => (
                    <div
                      key={p.name}
                      className="rounded border border-slate-800 bg-black/40 p-4 hover:border-green-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-cyan-300 font-semibold">
                          <span className="text-slate-600">$ </span>./{p.name}
                        </h3>
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-yellow-300 hover:underline"
                          >
                            [open ↗]
                          </a>
                        )}
                      </div>
                      <p className="mt-1.5 text-slate-400 text-sm">{p.description}</p>
                      {p.tech?.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {p.tech.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] rounded border border-cyan-500/30 bg-cyan-500/5 text-cyan-300 px-1.5 py-0.5"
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
            {data.experience?.length > 0 && (
              <section>
                <Prompt cmd="git log --oneline experience" />
                <div className="mt-2 space-y-3">
                  {data.experience.map((e) => (
                    <div key={`${e.company}-${e.role}`} className="border-l-2 border-green-500/40 pl-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <p className="text-green-300 font-semibold">{e.role}</p>
                        <span className="text-[11px] text-slate-500">{e.period}</span>
                      </div>
                      <p className="text-cyan-300 text-xs">@ {e.company}</p>
                      <p className="mt-1 text-slate-400 text-sm">{e.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {data.education?.length > 0 && (
              <section>
                <Prompt cmd="cat education.log" />
                <div className="mt-2 space-y-1.5">
                  {data.education.map((ed) => (
                    <div key={`${ed.institution}-${ed.degree}`} className="text-slate-400">
                      <span className="text-slate-600">[{ed.year}] </span>
                      <span className="text-green-300">{ed.degree}</span>
                      <span className="text-slate-500"> — {ed.institution}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Blinking cursor */}
            <div className="pt-2">
              <span className="text-green-400">$ </span>
              <span className="inline-block h-4 w-2 align-middle bg-green-400 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Prompt({ cmd }: { cmd: string }) {
  return (
    <div className="text-xs text-slate-500">
      <span className="text-green-400">user@dev</span>
      <span className="text-slate-600">:</span>
      <span className="text-cyan-400">~</span>
      <span className="text-slate-600">$ </span>
      <span className="text-slate-300">{cmd}</span>
    </div>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-purple-300">"{children}"</span>;
}

function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-yellow-300">"{children}"</span>;
}
