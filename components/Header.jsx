
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  Plus,
  ChevronDown,
  Settings,
} from "lucide-react";

import LogoutButton from "./LogoutButton";

export default function Header({ onSearchChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  function handleSearch(e) {
    const value = e.target.value;
    setSearchTerm(value);

    if (onSearchChange) {
      onSearchChange(value);
    }
  }

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">

        <div className="min-w-0">
          <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Dashboard Overview
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-5">

          {/* Search */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 px-4 py-2.5 rounded-lg w-64">
            <Search size={18} className="text-slate-400" />

            <input
              type="search"
              placeholder="Search students..."
              value={searchTerm}
              onChange={handleSearch}
              className="bg-transparent outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
            />
          </div>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => alert("You have no new notifications.")}
            className="relative text-slate-500 hover:text-indigo-600"
          >
            <Bell size={21} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Add student */}
          <Link
            href="/students/new"
            className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus size={18} />
            Add Student
          </Link>

          {/* Administrator dropdown */}
          <div className="relative border-l border-slate-200 pl-3 sm:pl-5">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                A
              </div>

              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-slate-800">
                  Administrator
                </p>

                <p className="text-xs text-slate-500">
                  Admin Account
                </p>
              </div>

              <ChevronDown size={16} className="text-slate-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-14 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-50">
                <Link
                  href="/dashboard"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  Dashboard
                </Link>

                <Link
                  href="/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <Settings size={16} />
                  Settings
                </Link>

                <div className="border-t border-slate-100 my-2" />

                <div className="px-4">
                  <LogoutButton />
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
