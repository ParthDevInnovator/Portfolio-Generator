import { Button } from "@/components/ui/button";
import { Moon } from "lucide-react";

interface ThemeCardProps {
  name: string;
  description: string;
  onSelect: () => void;
}

export function ThemeCard({ name, description, onSelect }: ThemeCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/20">
      {/* Decorative gradient orbs */}
      <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl" />

      <div className="relative">
        {/* Mock preview */}
        <div className="mb-5 rounded-xl border border-slate-800 bg-black p-4 shadow-inner">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="h-2 w-2 rounded-full bg-red-500/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
            <span className="h-2 w-2 rounded-full bg-green-500/70" />
          </div>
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
        </div>

        <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 mb-3">
          <Moon className="h-5 w-5" />
        </span>
        <h3 className="text-xl font-bold text-white mb-1.5">{name}</h3>
        <p className="text-sm text-slate-400 leading-relaxed mb-5">{description}</p>
        <Button
          onClick={onSelect}
          className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 font-semibold shadow-md shadow-blue-500/25 hover:shadow-lg transition-all"
        >
          Select Theme
        </Button>
      </div>
    </div>
  );
}
