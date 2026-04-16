import { createServerFn } from "@tanstack/react-start";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const parseResumeFn = createServerFn({ method: "POST" })
  .validator((formData: unknown) => {
    if (!(formData instanceof FormData)) {
      throw new Error("Expected FormData");
    }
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
    return formData;
  })
  .handler(async ({ data: formData }) => {
    const file = formData.get("file") as File;
    const buffer = Buffer.from(await file.arrayBuffer());
    const isPdf = file.type === "application/pdf";

    let extractedText: string;

    if (isPdf) {
      const pdfParse = (await import("pdf-parse")).default;
      const result = await pdfParse(buffer);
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
