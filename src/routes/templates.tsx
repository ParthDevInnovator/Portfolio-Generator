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
    navigate({ to: "/portfolio" });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold text-primary hover:opacity-80 transition-opacity">
              Algoprep
            </Link>
            <span className="text-xs text-muted-foreground">/ Choose Role</span>
          </div>
          <Link to="/">
            <Button variant="outline" size="sm">Back to Upload</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1
            className="text-4xl font-bold tracking-tight bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            What kind of developer are you?
          </h1>
          <p className="text-muted-foreground">
            Pick the role that best fits your portfolio. We'll tailor the preview to highlight what matters most.
          </p>
        </div>

        {!hasResume && (
          <div className="rounded-lg bg-accent border border-border p-3 text-sm text-muted-foreground flex items-center justify-between">
            <span>No resume uploaded yet — you'll see sample data in the preview.</span>
            <Link to="/">
              <Button variant="outline" size="sm">Upload Resume</Button>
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
            className="h-12 px-8 text-base"
          >
            Continue to Portfolio →
          </Button>
        </div>
      </main>
    </div>
  );
}
