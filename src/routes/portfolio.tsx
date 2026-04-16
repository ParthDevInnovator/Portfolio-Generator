import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { mockResumeData } from "@/lib/resumeData";
import type { ResumeData } from "@/lib/resumeData";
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
  const TemplateComponent = templates[template];

  // Use mock data for now; future phases will pipe parsed JSON here
  const data = mockResumeData;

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

      {/* Template render */}
      <main>
        <TemplateComponent data={data} />
      </main>
    </div>
  );
}
