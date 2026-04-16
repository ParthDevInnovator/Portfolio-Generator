import { createServerFn } from "@tanstack/react-start";
import { PDFParse } from "pdf-parse";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const parseResumeFn = createServerFn({ method: "POST" })
  .handler(async ({ request }) => {
    if (!request) throw new Error("No request available");

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      throw new Error("No file provided");
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new Error("File size exceeds 5MB limit");
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new Error("Only PDF and DOCX files are allowed");
    }

    const arrayBuf = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);
    const isPdf = file.type === "application/pdf";

    let extractedText: string;

    if (isPdf) {
      const parser = new PDFParse();
      const result = await parser.parseBuffer(buffer);
      extractedText = result.text;
    } else {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value;
    }

    const trimmed = extractedText.trim();
    if (!trimmed) {
      throw new Error("No text could be extracted from the file");
    }

    console.log(
      `[Algoprep] Parsed ${isPdf ? "PDF" : "DOCX"}: ${file.name} (${trimmed.length} chars)`
    );

    return {
      fileName: file.name,
      fileType: isPdf ? "PDF" : "DOCX",
      charCount: trimmed.length,
      extractedText: trimmed,
    };
  });
