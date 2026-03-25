"use client";

import React from "react";
import Link from "next/link";
import {
  Menu,
  BookOpen,
  Wrench,
  Building2,
  Home,
  Bell,
  LogOut,
} from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40">
      <div className="px-4 py-3 flex items-center justify-between h-14">
        {/* Left - Hamburger */}
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 rounded-md transition"
          aria-label="Open menu"
        >
          <Menu size={20} className="text-upes-gray" />
        </button>

        {/* Center-left - Logo and portal name */}
        <Link
          href="/"
          className="flex items-center gap-3 ml-4 hover:opacity-90 transition"
        >
          <img src="/logo.png" alt="UPES" className="h-7 w-auto" />
          <div className="h-6 w-px bg-gray-300"></div>
          <span className="text-upes-gray text-sm font-medium whitespace-nowrap">
            Parent Portal
          </span>
        </Link>

        {/* Right - Icons */}
        <div className="flex items-center gap-4 ml-auto">
          <div className="hidden md:flex items-center gap-1 text-upes-gray text-sm">
            <BookOpen size={20} />
            <span className="hidden lg:inline">LMS</span>
          </div>

          <div className="hidden md:flex items-center gap-1 text-upes-gray text-sm">
            <Wrench size={20} />
            <span className="hidden lg:inline">Service Request</span>
          </div>

          <div className="hidden lg:flex items-center gap-1 text-upes-gray text-sm">
            <Building2 size={20} />
            <span>Library</span>
          </div>

          <button className="hidden md:inline-flex p-2 hover:bg-gray-100 rounded-full transition">
            <Home size={20} className="text-upes-gray" />
          </button>

          <button className="hidden md:inline-flex relative p-2 hover:bg-gray-100 rounded-full transition">
            <Bell size={20} className="text-upes-gray" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              3
            </span>
          </button>

          <button className="hidden md:inline-flex p-2 hover:bg-gray-100 rounded-full transition">
            <LogOut size={20} className="text-upes-gray" />
          </button>
        </div>
      </div>
    </nav>
  );
}
