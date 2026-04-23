import { createFileRoute } from "@tanstack/react-router";
import { ResumeUploader } from "@/components/ResumeUploader";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Algoprep – Resume Text Extractor" },
      { name: "description", content: "Upload your resume (PDF/DOCX) and extract structured text instantly." },
    ],
  }),
});

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40">
      {/* Header */}
      <header className="border-b border-slate-200/70 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center">
          <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Algoprep
          </span>
          <span className="ml-2 text-[11px] bg-blue-50 text-blue-700 rounded-full px-2 py-0.5 font-medium border border-blue-100">
            Phase 1
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-4">
            <Sparkles className="h-3 w-3" />
            Resume → Portfolio in seconds
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Resume Text Extractor
          </h1>
          <p className="mt-3 text-base text-slate-500 max-w-md mx-auto leading-relaxed">
            Upload a PDF or DOCX resume and instantly turn it into a polished portfolio preview.
          </p>
        </div>
        <ResumeUploader />
      </main>
    </div>
  );
}
