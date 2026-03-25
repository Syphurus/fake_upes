"use client";

import React from "react";
import { Download } from "lucide-react";

interface DownloadButtonProps {
  semester: string;
  document: string;
  disabled?: boolean;
}

export function DownloadButton({
  semester,
  document,
  disabled = false,
}: DownloadButtonProps) {
  const handleDownload = () => {
    if (disabled || !semester || document !== "Semester Grade Card") {
      return;
    }

    // Map semester to actual PDF filename
    const pdfMap: { [key: string]: string } = {
      "Semester 1":
        "590014681_BTECH_CS_CSE_SEM_1_SEM_GRADE_CARD_1_1738249264883_STD (1) (1) (1).pdf",
      "Semester 2":
        "TT590014681_BTECH_CS_CSE_SEM_2_SEM_GRADE_CARD_1_1751462940449_STD 0.pdf",
      "Semester 3":
        "590014681_BTECH_CS_CSE_SEM_3_SEM_GRADE_CARD_1_1769743497544_STD1.pdf",
    };

    const pdfFileName = pdfMap[semester];
    if (!pdfFileName) {
      alert("No PDF available for this semester");
      return;
    }

    // Download the PDF from public/pdfs folder
    const link = window.document.createElement("a");
    link.href = `/pdfs/${encodeURIComponent(pdfFileName)}`;
    link.download = pdfFileName;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={disabled}
      className={`flex items-center gap-2 px-6 py-2 rounded-md font-medium transition ${
        disabled
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-upes-dark-blue text-white hover:opacity-90"
      }`}
      style={!disabled ? { backgroundColor: "#1E5799" } : undefined}
    >
      <Download size={18} />
      Download
    </button>
  );
}
