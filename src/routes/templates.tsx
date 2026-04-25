import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { RoleCard } from "@/components/RoleCard";
import { getResumeData } from "@/lib/resumeStore";
import { setRole, getRole, type DevRole } from "@/lib/roleStore";

export const Route = createFileRoute("/templates")({
  component: TemplatesPage,
  head: () => ({
    meta: [
      { title: "Choose Your Role – Algoprep" },
      { name: "description", content: "Pick the developer role that best matches your portfolio." },
      { property: "og:title", content: "Choose Your Role – Algoprep" },
      { property: "og:description", content: "Pick the developer role that best matches your portfolio." },
    ],
  }),
});

const ROLES: { role: DevRole; title: string; description: string }[] = [
  {
    role: "sde",
    title: "Software Developer",
    description: "Full-stack engineer building end-to-end products and systems.",
  },
  {
    role: "frontend",
    title: "Frontend Developer",
    description: "UI specialist focused on React, design systems, and user experience.",
  },
  {
    role: "backend",
    title: "Backend Developer",
    description: "API & infra engineer building scalable services and data pipelines.",
  },
];

function TemplatesPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<DevRole | null>(null);
  const [hasResume, setHasResume] = useState(true);

  useEffect(() => {
    setSelected(getRole());
    setHasResume(getResumeData() !== null);
  }, []);

  const handleContinue = () => {
    if (!selected) return;
    setRole(selected);
    if (selected === "sde" || selected === "frontend" || selected === "backend") {
      navigate({ to: "/themes" });
    } else {
      navigate({ to: "/portfolio" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40">
      <header className="border-b border-slate-200/70 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Algoprep
            </Link>
            <span className="text-xs text-slate-400">/ Choose Role</span>
          </div>
          <Link to="/">
            <Button variant="outline" size="sm" className="rounded-lg">Back to Upload</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            What kind of developer are you?
          </h1>
          <p className="text-slate-500 text-base">
            Pick the role that best fits your portfolio. We'll tailor the preview to highlight what matters most.
          </p>
        </div>

        {!hasResume && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-amber-800 flex items-center justify-between shadow-sm">
            <span>No resume uploaded yet — you'll see sample data in the preview.</span>
            <Link to="/">
              <Button variant="outline" size="sm" className="rounded-lg border-amber-300 text-amber-800 hover:bg-amber-100">Upload Resume</Button>
            </Link>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((r) => (
            <RoleCard
              key={r.role}
              role={r.role}
              title={r.title}
              description={r.description}
              selected={selected === r.role}
              onSelect={setSelected}
            />
          ))}
        </div>

        <div className="flex justify-center pt-4">
          <Button
            onClick={handleContinue}
            disabled={!selected}
            className="h-12 px-8 text-base font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/25 hover:shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none"
          >
            Continue to Portfolio →
          </Button>
        </div>
      </main>
    </div>
  );
}
