import { Button } from "@/components/ui/button";
import { Moon, TerminalSquare, BookOpen, Sparkles, Flame, Server } from "lucide-react";

type ThemeVariant = "noel" | "mohit" | "pulik" | "akshay" | "kushwi" | "hafiq";

interface ThemeCardProps {
  name: string;
  description: string;
  variant?: ThemeVariant;
  onSelect: () => void;
}

export function ThemeCard({ name, description, variant = "noel", onSelect }: ThemeCardProps) {
  const isMohit = variant === "mohit";
  const isPulik = variant === "pulik";
  const isAkshay = variant === "akshay";
  const isKushwi = variant === "kushwi";
  const isHafiq = variant === "hafiq";

  const containerClass = isMohit
    ? "group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0a0e14] via-[#0d1117] to-black p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/20"
    : isPulik
    ? "group relative overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-500/20"
    : isAkshay
    ? "group relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-white via-gray-50 to-teal-50/40 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/20"
    : isKushwi
    ? "group relative overflow-hidden rounded-2xl border border-orange-900/40 bg-gradient-to-br from-[#0a0612] via-[#15080d] to-black p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/30"
    : isHafiq
    ? "group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-black via-[#06100c] to-black p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/20"
    : "group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/20";

  return (
    <div className={containerClass}>
      {/* Decorative gradient orbs */}
      {isMohit ? (
        <>
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-green-500/25 to-cyan-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-cyan-500/15 to-green-500/15 blur-3xl" />
        </>
      ) : isPulik ? (
        <>
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-sky-500/25 to-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/15 to-sky-500/15 blur-3xl" />
        </>
      ) : isAkshay ? (
        <>
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-teal-400/30 to-emerald-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-emerald-300/25 to-teal-300/20 blur-3xl" />
        </>
      ) : isKushwi ? (
        <>
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-orange-500/35 to-red-600/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-red-600/25 to-orange-500/20 blur-3xl" />
        </>
      ) : isHafiq ? (
        <>
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-emerald-500/25 to-orange-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-orange-500/15 to-emerald-500/15 blur-3xl" />
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl" />
        </>
      )}

      <div className="relative">
        {/* Mock preview */}
        <div
          className={
            isAkshay
              ? "mb-5 rounded-xl border border-gray-200 bg-white p-4 shadow-inner"
              : "mb-5 rounded-xl border border-slate-800 bg-black p-4 shadow-inner"
          }
        >
          <div className="flex items-center gap-1.5 mb-3">
            <span className="h-2 w-2 rounded-full bg-red-500/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
            <span className="h-2 w-2 rounded-full bg-green-500/70" />
          </div>
          {isMohit ? (
            <div className="space-y-1.5 font-mono text-[10px] leading-relaxed">
              <div className="text-green-400">$ whoami</div>
              <div className="text-cyan-300">→ developer</div>
              <div className="text-green-400 pt-1">$ ls projects/</div>
              <div className="flex gap-1">
                <span className="h-1.5 w-8 rounded bg-green-500/60" />
                <span className="h-1.5 w-6 rounded bg-cyan-500/60" />
                <span className="h-1.5 w-7 rounded bg-green-500/60" />
              </div>
              <div className="text-slate-600 pt-0.5">
                $ <span className="inline-block h-2 w-1 align-middle bg-green-400 animate-pulse" />
              </div>
            </div>
          ) : isPulik ? (
            <div className="space-y-2">
              <div className="h-2.5 w-1/2 rounded bg-white/90" />
              <div className="h-1.5 w-1/3 rounded bg-sky-400/70" />
              <div className="h-1 w-full rounded bg-slate-800" />
              <div className="h-1 w-5/6 rounded bg-slate-800" />
              <div className="grid grid-cols-2 gap-1.5 pt-2">
                <div className="h-8 rounded border border-sky-500/20 bg-slate-900" />
                <div className="h-8 rounded border border-sky-500/20 bg-slate-900" />
              </div>
            </div>
          ) : isAkshay ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500" />
                <div className="h-2 w-1/3 rounded bg-gray-800" />
              </div>
              <div className="h-1.5 w-1/4 rounded bg-teal-400" />
              <div className="space-y-1 pt-1.5">
                <div className="h-3.5 w-full rounded-md border border-gray-200 bg-gray-50" />
                <div className="h-3.5 w-full rounded-md border border-gray-200 bg-gray-50" />
              </div>
              <div className="grid grid-cols-3 gap-1 pt-1">
                <span className="h-2 rounded bg-teal-100" />
                <span className="h-2 rounded bg-teal-100" />
                <span className="h-2 rounded bg-teal-100" />
              </div>
            </div>
          ) : isKushwi ? (
            <div className="space-y-2">
              <div className="text-[9px] tracking-[0.3em] text-orange-300/80 uppercase font-semibold">
                I am a
              </div>
              <div className="h-3 w-2/3 rounded bg-gradient-to-r from-orange-400 to-red-500 shadow-[0_0_10px_rgba(251,113,36,0.6)]" />
              <div className="h-1 w-1/2 rounded bg-slate-700" />
              <div className="grid grid-cols-2 gap-1.5 pt-2">
                <div className="h-7 rounded border border-orange-500/20 bg-black/60" />
                <div className="h-7 rounded border border-orange-500/20 bg-black/60" />
              </div>
              <div className="flex gap-1 pt-1">
                <span className="h-1.5 w-6 rounded bg-orange-500/80" />
                <span className="h-1.5 w-6 rounded bg-red-500/70" />
                <span className="h-1.5 w-6 rounded bg-orange-400/60" />
              </div>
            </div>
          ) : isHafiq ? (
            <div className="space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                <span className="text-emerald-400 tracking-widest text-[9px]">SYSTEM ONLINE</span>
              </div>
              <div className="h-2.5 w-2/3 rounded bg-white/90" />
              <div className="h-1.5 w-1/3 rounded bg-orange-400/80" />
              <div className="grid grid-cols-2 gap-1.5 pt-1.5">
                <div className="h-6 rounded border border-emerald-500/20 bg-gray-900" />
                <div className="h-6 rounded border border-emerald-500/20 bg-gray-900" />
              </div>
              <div className="flex gap-1 pt-0.5">
                <span className="h-1.5 w-5 rounded bg-emerald-500/70" />
                <span className="h-1.5 w-5 rounded bg-orange-500/60" />
                <span className="h-1.5 w-5 rounded bg-emerald-500/50" />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="h-2.5 w-2/3 rounded bg-gradient-to-r from-blue-500 to-purple-500" />
              <div className="h-1.5 w-1/2 rounded bg-slate-700" />
              <div className="grid grid-cols-2 gap-1.5 pt-2">
                <div className="h-8 rounded bg-slate-800/80" />
                <div className="h-8 rounded bg-slate-800/80" />
              </div>
              <div className="flex gap-1 pt-1">
                <span className="h-1.5 w-6 rounded bg-blue-500/70" />
                <span className="h-1.5 w-6 rounded bg-purple-500/70" />
                <span className="h-1.5 w-6 rounded bg-blue-500/70" />
              </div>
            </div>
          )}
        </div>

        <span
          className={
            isMohit
              ? "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-green-600 to-cyan-600 text-white shadow-lg shadow-green-500/30 mb-3"
              : isPulik
              ? "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-sky-600 to-blue-600 text-white shadow-lg shadow-sky-500/30 mb-3"
              : isAkshay
              ? "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/30 mb-3"
              : isKushwi
              ? "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/40 mb-3"
              : isHafiq
              ? "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-orange-500 text-black shadow-lg shadow-emerald-500/30 mb-3"
              : "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 mb-3"
          }
        >
          {isMohit ? (
            <TerminalSquare className="h-5 w-5" />
          ) : isPulik ? (
            <BookOpen className="h-5 w-5" />
          ) : isAkshay ? (
            <Sparkles className="h-5 w-5" />
          ) : isKushwi ? (
            <Flame className="h-5 w-5" />
          ) : isHafiq ? (
            <Server className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </span>
        <h3 className={isAkshay ? "text-xl font-bold text-gray-900 mb-1.5" : "text-xl font-bold text-white mb-1.5"}>
          {name}
        </h3>
        <p className={isAkshay ? "text-sm text-gray-600 leading-relaxed mb-5" : "text-sm text-slate-400 leading-relaxed mb-5"}>
          {description}
        </p>
        <Button
          onClick={onSelect}
          className={
            isMohit
              ? "w-full rounded-lg bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-700 hover:to-cyan-700 text-white border-0 font-semibold shadow-md shadow-green-500/25 hover:shadow-lg transition-all"
              : isPulik
              ? "w-full rounded-lg bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white border-0 font-semibold shadow-md shadow-sky-500/25 hover:shadow-lg transition-all"
              : isAkshay
              ? "w-full rounded-lg bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white border-0 font-semibold shadow-md shadow-teal-500/25 hover:shadow-lg transition-all"
              : isKushwi
              ? "w-full rounded-lg bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white border-0 font-semibold shadow-md shadow-orange-500/40 hover:shadow-lg hover:shadow-orange-500/60 transition-all"
              : isHafiq
              ? "w-full rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black border-0 font-semibold shadow-md shadow-emerald-500/30 hover:shadow-lg hover:shadow-emerald-400/50 transition-all"
              : "w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 font-semibold shadow-md shadow-blue-500/25 hover:shadow-lg transition-all"
          }
        >
          Select Theme
        </Button>
      </div>
    </div>
  );
}
