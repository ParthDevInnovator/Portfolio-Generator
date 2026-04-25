import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ThemeCard } from "@/components/themes/ThemeCard";
import { setTheme, type PortfolioTheme } from "@/lib/themeStore";
import { getRole, ROLE_LABELS, type DevRole } from "@/lib/roleStore";

export const Route = createFileRoute("/themes")({
  component: ThemesPage,
  head: () => ({
    meta: [
      { title: "Choose a Theme – Algoprep" },
      { name: "description", content: "Pick a portfolio theme tailored to your developer role." },
      { property: "og:title", content: "Choose a Theme – Algoprep" },
      { property: "og:description", content: "Pick a portfolio theme tailored to your developer role." },
    ],
  }),
});

function ThemesPage() {
  const navigate = useNavigate();
  const [role, setRoleState] = useState<DevRole | null>(null);

  useEffect(() => {
    setRoleState(getRole());
  }, []);

  const handleSelect = (theme: PortfolioTheme) => {
    setTheme(theme);
    navigate({ to: "/portfolio" });
  };

  const isFrontend = role === "frontend";
  const isBackend = role === "backend";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <header className="relative border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Algoprep
            </Link>
            <span className="text-xs text-slate-500">/ Choose Theme</span>
          </div>
          <Link to="/templates">
            <Button variant="outline" size="sm" className="rounded-lg border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white">
              Back to Roles
            </Button>
          </Link>
        </div>
      </header>

      <main className="relative max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent">
            Pick your portfolio theme
          </h1>
          <p className="text-slate-400 text-base">
            {role
              ? <>Curated for <span className="text-blue-300 font-medium">{ROLE_LABELS[role]}</span>. More themes coming soon.</>
              : <>Premium themes built for developers. More coming soon.</>}
          </p>
        </div>

        {isFrontend ? (
          <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            <ThemeCard
              name="Akshay"
              variant="akshay"
              description="Clean modern frontend portfolio — light, minimal, and visual."
              onSelect={() => handleSelect("akshay")}
            />
            <ThemeCard
              name="Kushwi"
              variant="kushwi"
              description="Animated dark frontend portfolio — full-screen hero with rotating typewriter text and orange glow."
              onSelect={() => handleSelect("kushwi")}
            />
          </div>
        ) : isBackend ? (
          <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            <ThemeCard
              name="Hafiq"
              variant="hafiq"
              description="System-focused backend portfolio — dark, dense, and serious. Built for engineers."
              onSelect={() => handleSelect("hafiq")}
            />
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            <ThemeCard
              name="Noel"
              variant="noel"
              description="Modern dark portfolio with gradient accents and a focus on projects."
              onSelect={() => handleSelect("noel")}
            />
            <ThemeCard
              name="Mohit"
              variant="mohit"
              description="Terminal-style developer portfolio inspired by the CLI and your favorite code editor."
              onSelect={() => handleSelect("mohit")}
            />
            <ThemeCard
              name="Pulik"
              variant="pulik"
              description="Clean content-focused portfolio — a blog and portfolio hybrid with a narrow, readable layout."
              onSelect={() => handleSelect("pulik")}
            />
          </div>
        )}
      </main>
    </div>
  );
}
