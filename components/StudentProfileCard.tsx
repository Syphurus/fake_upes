import React from "react";
import { studentInfo } from "@/lib/data";

export function StudentProfileCard() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Avatar Image */}
      <div className="flex justify-center mb-5">
        <img
          src="/pfp.jpeg"
          alt={studentInfo.name}
          className="w-20 h-20 rounded-full object-cover shadow-sm border-2 border-gray-200"
        />
      </div>

      {/* Student Name */}
      <h2
        className="text-center font-bold text-base mb-2.5"
        style={{ color: "#1E5799" }}
      >
        {studentInfo.name}
      </h2>

      {/* Student ID */}
      <p className="text-center text-gray-600 text-sm mb-4 font-bold">
        Student ID: {studentInfo.studentId}
      </p>

      {/* Status Badge */}
      <div className="flex justify-center mb-4 text-gray-600 text-sm font-bold">
        Status:{" "}
        <span
          className="bg-green-700 text-white text-xs font-bold px-4 py-1.5 rounded-sm ml-1"
          style={{ backgroundColor: "#22C55E" }}
        >
          {studentInfo.status}
        </span>
      </div>

      {/* Program and Semester */}
      <p className="text-center text-gray-600 text-sm mb-2 font-medium">
        {studentInfo.program}
      </p>
      <p className="text-center text-gray-600 text-sm font-medium">
        {studentInfo.semester}
      </p>
    </div>
  );
}
