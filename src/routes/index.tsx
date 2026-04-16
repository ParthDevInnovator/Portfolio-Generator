import { createFileRoute } from "@tanstack/react-router";
import { ResumeUploader } from "@/components/ResumeUploader";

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center">
          <span className="text-lg font-bold text-primary">Algoprep</span>
          <span className="ml-2 text-xs bg-primary-light text-primary-dark rounded-full px-2 py-0.5 font-medium">
            Phase 1
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">
            Resume Text Extractor
          </h1>
          <p className="mt-2 text-muted-foreground max-w-md mx-auto">
            Upload a PDF or DOCX resume and instantly extract its raw text content.
          </p>
        </div>
        <ResumeUploader />
      </main>
    </div>
  );
}
