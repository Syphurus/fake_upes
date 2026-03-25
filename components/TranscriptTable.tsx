"use client";

import React from "react";
import { Filter } from "lucide-react";

interface Course {
  courseName: string;
  courseCode?: string;
  grade: string;
  gradePoint: number | null;
  credit: number;
  attempt: number;
}

interface TranscriptTableProps {
  courses: Course[];
  totalItems: number;
}

export function TranscriptTable({ courses, totalItems }: TranscriptTableProps) {
  const currentPage = 1;
  const itemsPerPage = 10;
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems);

  if (courses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr
              className="bg-upes-dark-blue text-white"
              style={{ backgroundColor: "#1E5799" }}
            >
              <th className="px-4 py-3 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Course Name
                  <Filter size={14} />
                </div>
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                <div className="flex items-center gap-2 justify-center">
                  Grade
                  <Filter size={14} />
                </div>
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                <div className="flex items-center gap-2 justify-center">
                  Grade Point
                  <Filter size={14} />
                </div>
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                <div className="flex items-center gap-2 justify-center">
                  Course Credit
                  <Filter size={14} />
                </div>
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                <div className="flex items-center gap-2 justify-center">
                  Attempt
                  <Filter size={14} />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                No Data Found.
              </td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span>0 - 0 of 0 items</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-1 hover:bg-gray-100 rounded" disabled>
              ⟨⟨
            </button>
            <button className="p-1 hover:bg-gray-100 rounded" disabled>
              ⟨
            </button>
            <button className="p-1 hover:bg-gray-100 rounded" disabled>
              ⟩
            </button>
            <button className="p-1 hover:bg-gray-100 rounded" disabled>
              ⟩⟩
            </button>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-2 py-1 border border-gray-300 rounded text-sm">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>items per page</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
      <table className="w-full min-w-full">
        <thead>
          <tr
            className="bg-upes-dark-blue text-white"
            style={{ backgroundColor: "#1E5799" }}
          >
            <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">
              <div className="flex items-center gap-2">
                Course Name
                <Filter size={14} />
              </div>
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">
              <div className="flex items-center gap-2 justify-center">
                Grade
                <Filter size={14} />
              </div>
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">
              <div className="flex items-center gap-2 justify-center">
                Grade Point
                <Filter size={14} />
              </div>
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">
              <div className="flex items-center gap-2 justify-center">
                Course Credit
                <Filter size={14} />
              </div>
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">
              <div className="flex items-center gap-2 justify-center">
                Attempt
                <Filter size={14} />
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-upes-card-alt"}
            >
              <td className="px-4 py-3 text-sm text-gray-700">
                {course.courseName}
              </td>
              <td className="px-4 py-3 text-center text-sm text-gray-700">
                {course.grade}
              </td>
              <td className="px-4 py-3 text-center text-sm text-gray-700">
                {course.gradePoint !== null ? course.gradePoint : "NA"}
              </td>
              <td className="px-4 py-3 text-center text-sm text-gray-700">
                {course.credit}
              </td>
              <td className="px-4 py-3 text-center text-sm text-gray-700">
                {course.attempt}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span>
            {startIndex} - {endIndex} of {totalItems} items
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-1 hover:bg-gray-100 rounded" disabled>
            ⟨⟨
          </button>
          <button className="p-1 hover:bg-gray-100 rounded" disabled>
            ⟨
          </button>
          <button className="p-1 hover:bg-gray-100 rounded" disabled>
            ⟩
          </button>
          <button className="p-1 hover:bg-gray-100 rounded" disabled>
            ⟩⟩
          </button>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-2 py-1 border border-gray-300 rounded text-sm">
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
          <span>items per page</span>
        </div>
      </div>
    </div>
  );
}
