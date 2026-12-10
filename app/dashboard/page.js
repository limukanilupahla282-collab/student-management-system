
"use client";

import { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  GraduationCap,
} from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import StudentTable from "@/components/StudentTable";
import RegistrationChart from "@/components/RegistrationChart";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);

  // Fetch students from the database
  async function fetchStudents() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/students");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load students");
      }

      setStudents(data.students);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Run after the component mounts
  useEffect(() => {
    fetchStudents();

    const today = new Date();

    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  }, []);

  // Delete a student
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/students/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete student");
      }

      setStudents((previousStudents) =>
        previousStudents.filter((student) => student.id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  }

  // Calculate dashboard statistics
  const totalStudents = students.length;

  const newThisMonth =
    currentMonth === null
      ? 0
      : students.filter((student) => {
          const date = new Date(student.createdAt);

          return (
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
          );
        }).length;

  const averageAge =
    totalStudents > 0
      ? (
          students.reduce((total, student) => total + student.age, 0) /
          totalStudents
        ).toFixed(1)
      : 0;

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />

        <div className="p-4 space-y-6 sm:p-6 lg:p-8 lg:space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Dashboard Overview
            </h1>
            <p className="text-slate-500 mt-1">
              Monitor student registrations and manage student records.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <StatCard
              title="Total Students"
              value={totalStudents}
              description="All registered students"
              icon={Users}
              iconColor="text-indigo-600"
              iconBackground="bg-indigo-100"
            />

            <StatCard
              title="New This Month"
              value={newThisMonth}
              description="Registrations this month"
              icon={UserPlus}
              iconColor="text-emerald-600"
              iconBackground="bg-emerald-100"
            />

            <StatCard
              title="Average Age"
              value={averageAge}
              description="Average age of students"
              icon={GraduationCap}
              iconColor="text-amber-600"
              iconBackground="bg-amber-100"
            />
            <RegistrationChart students={students} />
          </div>

          <section>
            {loading ? (
              <div className="bg-white rounded-xl p-10 text-center">
                <p className="text-slate-500">
                  Loading student records...
                </p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <p className="text-red-700 font-medium">{error}</p>

                <button
                  onClick={fetchStudents}
                  className="mt-3 text-sm text-red-700 underline"
                >
                  Try again
                </button>
              </div>
            ) : (
              <StudentTable
                students={students}
                onDelete={handleDelete}
                onEdit={(student) =>
                  alert(
                    `We will build the edit feature next: ${student.firstName}`
                  )
                }
              />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
