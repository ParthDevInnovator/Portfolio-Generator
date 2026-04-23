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
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Drop zone */}
      <div
        className={`group relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 cursor-pointer ${
          dragOver
            ? "border-blue-500 bg-blue-50 shadow-[0_0_0_6px_rgba(59,130,246,0.12)]"
            : "border-slate-300 bg-blue-50/40 hover:border-blue-400 hover:bg-blue-50 hover:shadow-[0_0_0_6px_rgba(59,130,246,0.08)]"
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
        <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/30 group-hover:scale-105 transition-transform">
          <UploadIcon />
        </div>
        <p className="mt-4 text-base font-semibold text-slate-800">
          {file ? file.name : "Drag & drop your resume here"}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          or click to browse · PDF or DOCX, max 5MB
        </p>
      </div>

      {/* Upload button */}
      <Button
        onClick={handleUpload}
        disabled={!file || loading}
        className="w-full h-12 text-base font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none"
      >
        {loading ? "Parsing…" : "Upload & Extract Text"}
      </Button>

      {/* Error */}
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Extracted Text</h3>
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-100 rounded-full px-3 py-1">
                {result.fileType} · {result.charCount.toLocaleString()} chars
              </span>
            </div>
            <pre className="max-h-96 overflow-auto rounded-xl bg-slate-50 border border-slate-100 p-4 text-sm text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">
              {result.extractedText}
            </pre>
          </div>
          <Button
            onClick={handlePreviewPortfolio}
            className="w-full h-12 text-base font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/25 hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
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
      className="h-7 w-7"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
      />
    </svg>
  );
}
