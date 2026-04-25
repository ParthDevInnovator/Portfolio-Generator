import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Palette } from "lucide-react";
import { mockResumeData } from "@/lib/resumeData";
import type { ResumeData } from "@/lib/resumeData";
import { getResumeData } from "@/lib/resumeStore";
import { getRole, ROLE_LABELS, type DevRole } from "@/lib/roleStore";
import { getTheme, type PortfolioTheme } from "@/lib/themeStore";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { SimpleCardTemplate } from "@/components/templates/SimpleCardTemplate";
import { NoelTemplate } from "@/components/templates/NoelTemplate";
import { MohitTemplate } from "@/components/templates/MohitTemplate";
import { PulikTemplate } from "@/components/templates/PulikTemplate";
import { AkshayTemplate } from "@/components/templates/AkshayTemplate";
import { KushwiTemplate } from "@/components/templates/KushwiTemplate";
import { HafiqTemplate } from "@/components/templates/HafiqTemplate";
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
  const [theme, setThemeState] = useState<PortfolioTheme | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const TemplateComponent = templates[template];

  // Read from sessionStorage after hydration (SSR-safe)
  useEffect(() => {
    setUploadedData(getResumeData());
    setRoleState(getRole());
    setThemeState(getTheme());
    setHydrated(true);
  }, []);

  const data = uploadedData ?? mockResumeData;
  const isUsingMock = hydrated && !uploadedData;
  const useNoel = hydrated && theme === "noel";
  const useMohit = hydrated && theme === "mohit";
  const usePulik = hydrated && theme === "pulik";
  const useAkshay = hydrated && theme === "akshay";
  const useKushwi = hydrated && theme === "kushwi";
  const useHafiq = hydrated && theme === "hafiq";

  // Render the dedicated theme as a full-page experience (no chrome).
  if (useNoel || useMohit || usePulik || useAkshay || useKushwi || useHafiq) {
    const isMohit = useMohit;
    const isPulik = usePulik;
    const isAkshay = useAkshay;
    const isKushwi = useKushwi;
    const isHafiq = useHafiq;
    return (
      <div className="relative">
        <header className="absolute top-0 inset-x-0 z-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
            <Link
              to="/"
              className={
                isMohit
                  ? "text-lg font-bold font-mono text-green-400 hover:opacity-80 transition-opacity"
                  : isPulik
                  ? "text-lg font-bold text-sky-400 hover:opacity-80 transition-opacity"
                  : isAkshay
                  ? "text-lg font-bold bg-gradient-to-r from-teal-500 to-emerald-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                  : isKushwi
                  ? "text-lg font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                  : isHafiq
                  ? "text-lg font-bold font-mono bg-gradient-to-r from-emerald-400 to-orange-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                  : "text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              }
            >
              Algoprep
            </Link>
            <div className="flex items-center gap-2">
              <Link to="/themes">
                <Button
                  variant="outline"
                  size="sm"
                  className={
                    isMohit
                      ? "rounded-lg border-green-500/30 bg-black/60 backdrop-blur text-green-300 hover:bg-green-500/10 hover:text-green-200 font-mono"
                      : isPulik
                      ? "rounded-lg border-sky-500/30 bg-gray-950/70 backdrop-blur text-sky-300 hover:bg-sky-500/10 hover:text-sky-200"
                      : isAkshay
                      ? "rounded-lg border-teal-200 bg-white/80 backdrop-blur text-teal-700 hover:bg-teal-50 hover:text-teal-800 shadow-sm"
                      : isKushwi
                      ? "rounded-lg border-orange-500/30 bg-black/60 backdrop-blur text-orange-300 hover:bg-orange-500/10 hover:text-orange-200"
                      : isHafiq
                      ? "rounded-lg border-emerald-500/30 bg-black/60 backdrop-blur text-emerald-300 hover:bg-emerald-500/10 hover:text-emerald-200 font-mono"
                      : "rounded-lg border-slate-700 bg-slate-900/70 backdrop-blur text-slate-300 hover:bg-slate-800 hover:text-white"
                  }
                >
                  <Palette className="h-3.5 w-3.5 mr-1" /> Change Theme
                </Button>
              </Link>
            </div>
          </div>
        </header>
        {isMohit ? (
          <MohitTemplate data={data} />
        ) : isPulik ? (
          <PulikTemplate data={data} />
        ) : isAkshay ? (
          <AkshayTemplate data={data} />
        ) : isKushwi ? (
          <KushwiTemplate data={data} />
        ) : isHafiq ? (
          <HafiqTemplate data={data} />
        ) : (
          <NoelTemplate data={data} />
        )}
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40">
      {/* Top bar */}
      <header className="border-b border-slate-200/70 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Algoprep
            </Link>
            <span className="text-xs text-slate-400">/ Portfolio Preview</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={template === "minimal" ? "default" : "outline"}
              size="sm"
              onClick={() => setTemplate("minimal")}
              className={template === "minimal" ? "rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0" : "rounded-lg"}
            >
              Minimal
            </Button>
            <Button
              variant={template === "card" ? "default" : "outline"}
              size="sm"
              onClick={() => setTemplate("card")}
              className={template === "card" ? "rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0" : "rounded-lg"}
            >
              Card
            </Button>
          </div>
        </div>
      </header>

      {/* Role banner */}
      {role && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4">
          <div className="rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-3.5 text-sm flex items-center justify-between shadow-sm">
            <span className="inline-flex items-center gap-2 text-blue-800 font-semibold">
              <span className="inline-flex items-center justify-center h-7 w-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <Briefcase className="h-3.5 w-3.5" />
              </span>
              Role: {ROLE_LABELS[role]}
            </span>
            <Link to="/templates">
              <Button variant="outline" size="sm" className="rounded-lg border-blue-200 text-blue-700 hover:bg-blue-100 hover:text-blue-800">Change Role</Button>
            </Link>
          </div>
        </div>
      )}

      {/* Mock data notice */}
      {isUsingMock && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-amber-800 flex items-center justify-between shadow-sm">
            <span>Showing sample data. Upload your resume to see your own portfolio.</span>
            <Link to="/">
              <Button variant="outline" size="sm" className="rounded-lg border-amber-300 text-amber-800 hover:bg-amber-100">Upload Resume</Button>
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
