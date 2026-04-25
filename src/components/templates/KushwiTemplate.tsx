import { useEffect, useState } from "react";
import type { ResumeData } from "@/lib/resumeData";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  MapPin,
  ArrowDown,
  Sparkles,
} from "lucide-react";

interface Props {
  data: ResumeData;
}

const ROTATING_TEXTS = [
  "DEVELOPER",
  "CREATOR",
  "ENGINEER",
  "DESIGNER",
  "DREAMER",
];

/**
 * Kushwi – immersive dark frontend portfolio with animated hero text.
 * Orange/red glow accents over a starlit gradient background.
 */
export function KushwiTemplate({ data }: Props) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing");

  // Typewriter loop
  useEffect(() => {
    const current = ROTATING_TEXTS[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 90);
      } else {
        timeout = setTimeout(() => setPhase("pause"), 1400);
      }
    } else if (phase === "pause") {
      timeout = setTimeout(() => setPhase("deleting"), 600);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, 45);
      } else {
        setIndex((i) => (i + 1) % ROTATING_TEXTS.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, phase, index]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0612] text-white">
      {/* Ambient star/gradient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,113,36,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(220,38,38,0.18),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.35] mix-blend-screen [background-image:radial-gradient(circle_at_20%_30%,white_1px,transparent_1px),radial-gradient(circle_at_80%_70%,white_1px,transparent_1px),radial-gradient(circle_at_50%_50%,white_1px,transparent_1px),radial-gradient(circle_at_15%_85%,white_1px,transparent_1px),radial-gradient(circle_at_75%_15%,white_1px,transparent_1px)] [background-size:300px_300px,250px_250px,400px_400px,200px_200px,350px_350px]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-orange-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-red-600/20 blur-[120px]" />
      </div>

      {/* HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
        {data.location && (
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur px-3 py-1 text-xs text-gray-300 mb-6">
            <MapPin className="h-3 w-3 text-orange-400" />
            {data.location}
          </div>
        )}
        <p className="text-sm sm:text-base text-orange-300/80 font-medium tracking-[0.3em] uppercase mb-4">
          Hello, I'm {data.name}
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[1.05] max-w-4xl">
          <span className="block text-white/95">I AM A</span>
          <span className="mt-2 block bg-gradient-to-r from-orange-400 via-red-500 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(251,113,36,0.5)]">
            {displayed}
            <span className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-orange-400 animate-pulse" />
          </span>
        </h1>
        {data.summary && (
          <p className="mt-8 max-w-xl text-base sm:text-lg text-gray-300/90 leading-relaxed">
            {data.summary}
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(251,113,36,0.45)] hover:shadow-[0_0_45px_rgba(251,113,36,0.7)] hover:-translate-y-0.5 transition-all"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
          )}
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-6 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 hover:border-orange-400/40 transition-all"
          >
            View work
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 text-xs tracking-[0.3em] uppercase animate-pulse">
          Scroll
        </div>
      </section>

      {/* SKILLS */}
      {data.skills && data.skills.length > 0 && (
        <section className="relative py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <SectionTitle eyebrow="Toolkit" title="Skills & Stack" />
            <div className="mt-10 flex flex-wrap gap-2.5 justify-center">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-orange-500/20 bg-gradient-to-br from-white/[0.04] to-white/[0.02] px-4 py-2 text-sm font-medium text-gray-200 backdrop-blur hover:border-orange-400/50 hover:text-white hover:shadow-[0_0_20px_rgba(251,113,36,0.3)] transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {data.projects && data.projects.length > 0 && (
        <section id="work" className="relative py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <SectionTitle eyebrow="Selected Work" title="Projects" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {data.projects.map((p) => (
                <a
                  key={p.name}
                  href={p.link || "#"}
                  target={p.link ? "_blank" : undefined}
                  rel={p.link ? "noopener noreferrer" : undefined}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-orange-400/40 hover:shadow-[0_10px_40px_-10px_rgba(251,113,36,0.45)]"
                >
                  <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl group-hover:bg-orange-500/20 transition-all" />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-orange-300 transition-colors">
                        {p.name}
                      </h3>
                      {p.link && (
                        <ExternalLink className="h-4 w-4 text-gray-500 group-hover:text-orange-400 transition-colors flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                    {p.description && (
                      <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                        {p.description}
                      </p>
                    )}
                    {p.tech && p.tech.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-orange-500/20 bg-orange-500/10 px-2 py-0.5 text-[11px] font-medium text-orange-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EXPERIENCE */}
      {data.experience && data.experience.length > 0 && (
        <section className="relative py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <SectionTitle eyebrow="Journey" title="Experience" />
            <div className="mt-10 space-y-4">
              {data.experience.map((exp, i) => (
                <div
                  key={i}
                  className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 backdrop-blur hover:border-orange-400/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h4 className="text-base font-bold text-white">
                        {exp.role}
                      </h4>
                      <p className="text-sm text-orange-300 font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    {exp.period && (
                      <span className="text-xs text-gray-500 font-mono">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  {exp.description && (
                    <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EDUCATION */}
      {data.education && data.education.length > 0 && (
        <section className="relative py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <SectionTitle eyebrow="Studies" title="Education" />
            <div className="mt-10 space-y-3">
              {data.education.map((ed, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur p-5 flex items-start justify-between gap-3 hover:border-orange-400/30 transition-all"
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {ed.degree}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {ed.institution}
                    </p>
                  </div>
                  {ed.year && (
                    <span className="text-xs text-gray-500 font-mono">
                      {ed.year}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT / FOOTER */}
      <footer className="relative py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Sparkles className="h-6 w-6 text-orange-400 mx-auto mb-4 animate-pulse" />
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Let's create something{" "}
            <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              extraordinary
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-md mx-auto">
            Always open to collaborations, freelance work, or just a friendly hello.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            {data.email && (
              <a
                href={`mailto:${data.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(251,113,36,0.45)] hover:shadow-[0_0_45px_rgba(251,113,36,0.7)] hover:-translate-y-0.5 transition-all"
              >
                <Mail className="h-4 w-4" /> {data.email}
              </a>
            )}
            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-white/15 bg-white/5 backdrop-blur text-white hover:bg-white/10 hover:border-orange-400/40 transition-all"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {data.linkedin && (
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-white/15 bg-white/5 backdrop-blur text-white hover:bg-white/10 hover:border-orange-400/40 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </div>
          <p className="mt-12 text-xs text-gray-600">
            © {new Date().getFullYear()} {data.name}
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-orange-400/80 font-semibold">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-white">
        {title}
      </h2>
      <div className="mt-3 mx-auto h-[2px] w-16 rounded-full bg-gradient-to-r from-orange-400 to-red-500" />
    </div>
  );
}
