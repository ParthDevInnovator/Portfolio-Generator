import { useState, useRef, useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { parseResumeFn } from "@/server/parseResume";
import { parseResumeText } from "@/lib/parseResumeText";
import { setResumeData } from "@/lib/resumeStore";

interface ParseResult {
  fileName: string;
  fileType: string;
  charCount: number;
  extractedText: string;
}

export function ResumeUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ParseResult | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFile = useCallback((f: File) => {
    const allowed = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowed.includes(f.type)) {
      setError("Only PDF and DOCX files are allowed.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("File must be under 5MB.");
      return;
    }
    setFile(f);
    setError(null);
    setResult(null);
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await parseResumeFn({ data: formData });
      setResult(res);
    } catch (e: any) {
      setError(e?.message || "Failed to parse resume.");
    } finally {
      setLoading(false);
    }
  };

  const handlePreviewPortfolio = () => {
    if (!result) return;
    const structured = parseResumeText(result.extractedText);
    setResumeData(structured);
    navigate({ to: "/templates" });
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Drop zone */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer ${
          dragOver
            ? "border-primary bg-primary-light"
            : "border-border bg-surface-blue hover:border-primary/60"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files[0];
          if (f) handleFile(f);
        }}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <UploadIcon />
        <p className="mt-3 text-sm font-medium text-foreground">
          {file ? file.name : "Drag & drop your resume here"}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          PDF or DOCX, max 5MB
        </p>
      </div>

      {/* Upload button */}
      <Button
        onClick={handleUpload}
        disabled={!file || loading}
        className="w-full h-11 text-base"
      >
        {loading ? "Parsing…" : "Upload & Extract Text"}
      </Button>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-4">
          <div className="rounded-xl border bg-card p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Extracted Text</h3>
              <span className="text-xs font-mono bg-primary-light text-primary-dark rounded-full px-3 py-1">
                {result.fileType} · {result.charCount.toLocaleString()} chars
              </span>
            </div>
            <pre className="max-h-96 overflow-auto rounded-lg bg-muted p-4 text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
              {result.extractedText}
            </pre>
          </div>
          <Button onClick={handlePreviewPortfolio} className="w-full h-11 text-base">
            Continue: Choose Your Role →
          </Button>
        </div>
      )}
    </div>
  );
}

function UploadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto h-10 w-10 text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
      />
    </svg>
  );
}
