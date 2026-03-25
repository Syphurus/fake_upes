"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  Calendar,
  User,
  Wrench,
  Clock,
  Flag,
  CheckSquare,
  Tag,
  FileText,
  Lightbulb,
  Info,
  LayoutGrid,
  Zap,
  ChevronRight,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    label: "Holiday and Events",
    icon: Calendar,
    href: "#",
  },
  {
    label: "Student Profile",
    icon: User,
    href: "#",
  },
  {
    label: "Time Table",
    icon: Clock,
    href: "#",
  },
  {
    label: "Received Circulars",
    icon: Flag,
    href: "#",
  },
  {
    label: "Course Selection",
    icon: CheckSquare,
    href: "#",
  },
  {
    label: "Hall Ticket",
    icon: Tag,
    href: "#",
  },
  {
    label: "Transcript",
    icon: FileText,
    href: "/transcript",
  },
  {
    label: "My Feedback",
    icon: Lightbulb,
    href: "#",
  },
  {
    label: "LMS",
    icon: Info,
    href: "#",
  },
  {
    label: "Hostel Management",
    icon: LayoutGrid,
    href: "#",
    hasSubmenu: true,
  },
  {
    label: "Student Attendance",
    icon: Zap,
    href: "#",
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          backgroundImage:
            "linear-gradient(180deg, #4A2F8F 0%, #3D5DB8 50%, #2B5FD9 100%)",
        }}
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 fixed md:sticky top-14 left-0 w-64 h-[calc(100vh-56px)] text-white overflow-y-auto z-40 transition-transform duration-300`}
      >
        {/* Header with close button */}
        <div className="p-4 border-b border-white border-opacity-20 flex items-center justify-between">
          <Link href="/" onClick={onClose} className="flex items-center">
            <img src="/logo.png" alt="UPES" className="h-8 w-auto" />
          </Link>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-10 rounded-md transition md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href && item.label !== "Transcript";
            const isClickable = item.href !== "#";

            return (
              <div key={item.label}>
                {isClickable ? (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-md transition ${
                      isActive
                        ? "bg-white text-upes-purple font-semibold shadow-md"
                        : "text-white text-opacity-85 hover:bg-white hover:bg-opacity-10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span className="text-sm">{item.label}</span>
                    </div>
                    {item.hasSubmenu && <ChevronRight size={16} />}
                  </Link>
                ) : (
                  <button
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-md transition text-white text-opacity-85 hover:bg-white hover:bg-opacity-10"
                    onClick={onClose}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span className="text-sm">{item.label}</span>
                    </div>
                    {item.hasSubmenu && <ChevronRight size={16} />}
                  </button>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
