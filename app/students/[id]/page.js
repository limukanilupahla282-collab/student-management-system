
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Pencil, UserRound } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

function StudentDetailsContent() {
  const { id } = useParams();
  const router = useRouter();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStudent() {
      try {
        const response = await fetch(`/api/students/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load student.");
        }

        setStudent(data.student);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchStudent();
  }, [id]);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />

        <div className="p-4 sm:p-6 lg:p-8">
          <Link
            href="/students"
            className="inline-flex items-center gap-2 text-sm text-indigo-600 mb-6"
          >
            <ArrowLeft size={17} />
            Back to Students
          </Link>

          <h1 className="text-2xl font-bold text-slate-800">
            Student Details
          </h1>

          <p className="text-sm text-slate-500 mt-1 mb-6">
            View the student's complete information.
          </p>

          <div className="max-w-2xl bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-6">
            {loading ? (
              <p className="text-slate-500">
                Loading student details...
              </p>
            ) : error ? (
              <p className="text-red-600">{error}</p>
            ) : student ? (
              <>
                <div className="flex flex-col items-start gap-4 pb-6 border-b sm:flex-row sm:items-center">
                  <div className="w-20 h-20 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center overflow-hidden border border-slate-200">
                    {student.image ? (
                      <img
                        src={student.image}
                        alt={`${student.firstName} ${student.surname}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserRound size={35} />
                    )}
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      {student.firstName} {student.surname}
                    </h2>

                    <p className="break-all text-sm text-slate-500">
                      Student ID: {student.id}
                    </p>
                  </div>
                </div>

                <div className="space-y-5 py-6">
                  <div>
                    <p className="text-sm text-slate-500">First Name</p>
                    <p className="font-medium text-slate-800">
                      {student.firstName}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Surname</p>
                    <p className="font-medium text-slate-800">
                      {student.surname}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Email Address</p>
                    <p className="font-medium text-slate-800">
                      {student.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Age</p>
                    <p className="font-medium text-slate-800">
                      {student.age} years
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Date Registered</p>
                    <p className="font-medium text-slate-800">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t">
                  <button
                    onClick={() => router.push(`/students/${student.id}/edit`)}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
                  >
                    <Pencil size={17} />
                    Edit Student
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function StudentDetailsPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading student details...</p>}>
      <StudentDetailsContent />
    </Suspense>
  );
}

