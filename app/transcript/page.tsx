"use client";

import { useState } from "react";
import { Home, ChevronRight } from "lucide-react";
import Link from "next/link";
import { TranscriptTable } from "@/components/TranscriptTable";
import { DownloadButton } from "@/components/DownloadButton";
import { getTranscriptBySemester } from "@/lib/data";

const semesters = ["Semester 1", "Semester 2", "Semester 3", "Semester 4"];
const documents = ["Semester Grade Card", "Transcript"];

export default function TranscriptPage() {
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedDocument, setSelectedDocument] = useState("");

  const transcriptData = selectedSemester
    ? getTranscriptBySemester(selectedSemester)
    : { courses: [] };

  const hasData =
    "courses" in transcriptData && transcriptData.courses.length > 0;
  const totalItems =
    "courses" in transcriptData ? transcriptData.courses.length : 0;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link
          href="/"
          className="flex items-center gap-1 text-upes-blue hover:underline"
        >
          <Home size={16} />
          Home
        </Link>
        <ChevronRight size={16} className="text-gray-400" />
        <span className="text-upes-gray">Transcript</span>
      </div>

      {/* Card */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {/* Title */}
        <h1 className="text-lg font-bold text-upes-header mb-6">Transcript</h1>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Semester Dropdown */}
          <select
            value={selectedSemester}
            onChange={(e) => {
              setSelectedSemester(e.target.value);
              setSelectedDocument("");
            }}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-upes-blue"
          >
            <option value="">Term</option>
            {semesters.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>

          {/* Document Dropdown */}
          <select
            value={selectedDocument}
            onChange={(e) => setSelectedDocument(e.target.value)}
            disabled={!selectedSemester}
            className={`flex-1 px-4 py-2 border rounded-md focus:outline-none ${
              !selectedSemester
                ? "border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed"
                : "border-gray-300 focus:border-upes-blue"
            }`}
          >
            <option value="">Document</option>
            {documents.map((doc) => (
              <option key={doc} value={doc}>
                {doc}
              </option>
            ))}
          </select>

          {/* Download Button */}
          <DownloadButton
            semester={selectedSemester}
            document={selectedDocument}
            disabled={
              !selectedSemester ||
              !selectedDocument ||
              !hasData ||
              ("status" in transcriptData &&
                transcriptData.status === "no-data")
            }
          />
        </div>

        {/* Transcript Table */}
        <TranscriptTable
          courses={"courses" in transcriptData ? transcriptData.courses : []}
          totalItems={totalItems}
        />
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500">
        Copyright © 2026 - UPES. All Rights Reserved
      </div>
    </div>
  );
}
