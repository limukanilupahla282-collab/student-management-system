
"use client";

import { useEffect, useState } from "react";
import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StudentTable from "@/components/StudentTable";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [ageFilter, setAgeFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  // Fetch students from the API
  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await fetch("/api/students");
        const data = await response.json();

        if (response.ok) {
          setStudents(data.students || []);
        }
      } catch (error) {
        console.error("Failed to fetch students:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchStudents();
  }, []);

  // Reset page when search, filter or sorting changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, ageFilter, sortOrder]);

  // Search, filter and sort students
  const filteredStudents = students
    .filter((student) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (student.firstName || "").toLowerCase().includes(search) ||
        (student.surname || "").toLowerCase().includes(search) ||
        (student.email || "").toLowerCase().includes(search);

      const matchesAge =
        ageFilter === "all" ||
        (ageFilter === "under18" && student.age < 18) ||
        (ageFilter === "18to25" &&
          student.age >= 18 &&
          student.age <= 25) ||
        (ageFilter === "over25" && student.age > 25);

      return matchesSearch && matchesAge;
    })
    .sort((a, b) => {
      if (sortOrder === "name") {
        return `${a.firstName} ${a.surname}`.localeCompare(
          `${b.firstName} ${b.surname}`
        );
      }

      if (sortOrder === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * studentsPerPage,
    currentPage * studentsPerPage
  );

  // Export students to CSV
  function exportStudentsToCSV() {
    const headers = [
      "Student ID",
      "First Name",
      "Surname",
      "Email",
      "Age",
      "Date Registered",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.firstName,
      student.surname,
      student.email,
      student.age,
      new Date(student.createdAt).toLocaleDateString(),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  // Delete student
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/students/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setStudents((current) =>
          current.filter((student) => student.id !== id)
        );
      } else {
        alert("Could not delete student.");
      }
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Something went wrong while deleting the student.");
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0">

        {/* Connected header search */}
        <Header onSearchChange={setSearchTerm} />

        <div className="p-4 space-y-6 sm:p-6 lg:p-8">

          {/* Page heading */}
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Student Directory
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              View and manage all registered students.
            </p>
          </div>

          {/* Search and filters */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm sm:p-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Search input */}
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Search students
                </label>

                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Search name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Age filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Filter by age
                </label>

                <select
                  value={ageFilter}
                  onChange={(e) => setAgeFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All ages</option>
                  <option value="under18">Under 18</option>
                  <option value="18to25">18 - 25 years</option>
                  <option value="over25">Above 25</option>
                </select>
              </div>

              {/* Sorting */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Sort students
                </label>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="name">Name (A - Z)</option>
                </select>
              </div>
            </div>

            {/* Results count and reset */}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-slate-100 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500 flex items-center gap-2">
                <SlidersHorizontal size={16} />
                Showing {filteredStudents.length} of {students.length} students
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={exportStudentsToCSV}
                  disabled={filteredStudents.length === 0}
                  className="text-sm font-medium text-emerald-600 hover:text-emerald-800 disabled:opacity-40"
                >
                  Export CSV
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setAgeFilter("all");
                    setSortOrder("newest");
                  }}
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Clear filters
                </button>
              </div>
            </div>
          </div>

          {/* Student table and pagination */}
          {loading ? (
            <p className="text-slate-500">Loading students...</p>
          ) : (
            <>
              <StudentTable
                students={paginatedStudents}
                onDelete={handleDelete}
              />

              {/* Pagination controls */}
              <div className="flex flex-col gap-3 bg-white p-4 rounded-xl border border-slate-200 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">
                  Page {currentPage} of {totalPages || 1}
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    disabled={currentPage === 1 || totalPages === 0}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                    disabled={currentPage >= totalPages}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
}
