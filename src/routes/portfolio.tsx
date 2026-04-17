import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { mockResumeData } from "@/lib/resumeData";
import type { ResumeData } from "@/lib/resumeData";
import { getResumeData } from "@/lib/resumeStore";
import { getRole, ROLE_LABELS, type DevRole } from "@/lib/roleStore";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { SimpleCardTemplate } from "@/components/templates/SimpleCardTemplate";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portfolio")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Portfolio Preview – Algoprep" },
      { name: "description", content: "Preview your generated portfolio from your resume data." },
      { property: "og:title", content: "Portfolio Preview – Algoprep" },
      { property: "og:description", content: "Preview your generated portfolio from your resume data." },
    ],
  }),
});

type TemplateName = "minimal" | "card";

const templates: Record<TemplateName, React.ComponentType<{ data: ResumeData }>> = {
  minimal: MinimalTemplate,
  card: SimpleCardTemplate,
};

function PortfolioPage() {
  const [template, setTemplate] = useState<TemplateName>("minimal");
  const [uploadedData, setUploadedData] = useState<ResumeData | null>(null);
  const [role, setRoleState] = useState<DevRole | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const TemplateComponent = templates[template];

  // Read from sessionStorage after hydration (SSR-safe)
  useEffect(() => {
    setUploadedData(getResumeData());
    setRoleState(getRole());
    setHydrated(true);
    if (typeof console !== "undefined") {
      console.log("[Portfolio] Selected role:", getRole());
    }
  }, []);

  const data = uploadedData ?? mockResumeData;
  const isUsingMock = hydrated && !uploadedData;

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold text-primary hover:opacity-80 transition-opacity">
              Algoprep
            </Link>
            <span className="text-xs text-muted-foreground">/ Portfolio Preview</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={template === "minimal" ? "default" : "outline"}
              size="sm"
              onClick={() => setTemplate("minimal")}
            >
              Minimal
            </Button>
            <Button
              variant={template === "card" ? "default" : "outline"}
              size="sm"
              onClick={() => setTemplate("card")}
            >
              Card
            </Button>
          </div>
        </div>
      </header>

      {/* Role banner */}
      {role && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <div
            className="rounded-lg border p-3 text-sm flex items-center justify-between"
            style={{ background: "var(--gradient-card)", borderColor: "color-mix(in oklab, var(--primary) 25%, transparent)" }}
          >
            <span className="inline-flex items-center gap-2 text-primary-dark font-medium">
              <Briefcase className="h-4 w-4" />
              Role: {ROLE_LABELS[role]}
            </span>
            <Link to="/templates">
              <Button variant="outline" size="sm">Change Role</Button>
            </Link>
          </div>
        </div>
      )}

      {/* Mock data notice */}
      {isUsingMock && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <div className="rounded-lg bg-accent border border-border p-3 text-sm text-muted-foreground flex items-center justify-between">
            <span>Showing sample data. Upload your resume to see your own portfolio.</span>
            <Link to="/">
              <Button variant="outline" size="sm">Upload Resume</Button>
            </Link>
          </div>
        </div>
      )}

      {/* Template render */}
      <main>
        <TemplateComponent data={data} />
      </main>
    </div>
  );
}
