"use client";

import React from "react";
import { RefreshCw } from "lucide-react";
import { attendanceData } from "@/lib/data";

export function AttendanceSummaryCard() {
  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 75) return "#29B6F6"; // blue - Ok
    if (percentage >= 65) return "#FFA726"; // orange - Need Attention
    return "#EF5350"; // red - Critical
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-base text-upes-header">
          Attendance Summary
        </h3>
        <button className="p-2 hover:bg-gray-100 rounded-md transition">
          <RefreshCw size={18} className="text-upes-gray" />
        </button>
      </div>

      {/* Attendance Items */}
      <div className="space-y-4">
        {attendanceData.map((item, index) => (
          <div key={index}>
            {/* Subject name */}
            <p className="text-sm text-gray-700 mb-2">{item.subject}</p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2 overflow-hidden">
              <div
                style={{
                  width: `${(item.present / item.total) * 100}%`,
                  backgroundColor: getAttendanceColor(item.percentage),
                }}
                className="h-full"
              ></div>
            </div>

            {/* Fraction and Percentage */}
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>
                {item.present}/{item.total} | {item.percentage.toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-upes-light-blue"></div>
            <span className="text-xs text-gray-600">Ok</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-upes-orange"></div>
            <span className="text-xs text-gray-600">Need Attention</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-upes-red"></div>
            <span className="text-xs text-gray-600">Critical</span>
          </div>
        </div>

        {/* View Attendance Link */}
        <a
          href="#"
          className="text-upes-blue text-sm font-medium hover:underline flex justify-end"
        >
          View Student Attendance →
        </a>
      </div>
    </div>
  );
}
