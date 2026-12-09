
import Link from "next/link";
import {
  Search,
  Bell,
  Plus,
  ChevronDown,
} from "lucide-react";

import LogoutButton from "./LogoutButton";

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 px-8 py-5">
      <div className="flex items-center justify-between gap-6">

        {/* Page title */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-5">

          {/* Search */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 px-4 py-2.5 rounded-lg w-64">
            <Search size={18} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
            />
          </div>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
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

          {/* Administrator */}
          <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              A
            </div>

            <div className="hidden md:block">
              <p className="text-sm font-semibold text-slate-800">
                Administrator
              </p>

              <p className="text-xs text-slate-500">
                Admin Account
              </p>
            </div>

            <ChevronDown size={16} className="text-slate-400" />
          </div>

          {/* Logout */}
          <LogoutButton />

        </div>
      </div>
    </header>
  );
}
