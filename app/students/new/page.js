
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, GraduationCap } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StudentForm from "@/components/StudentForm";

export default function NewStudentPage() {
  const router = useRouter();

  function handleStudentAdded() {
    router.push("/students");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />

        <div className="p-4 space-y-6 sm:p-6 lg:p-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 mb-5"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>

            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
                <GraduationCap size={26} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  Register New Student
                </h1>

                <p className="text-sm text-slate-500 mt-1">
                  Add a new student to the EduManage system.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-4xl">
            <StudentForm onStudentAdded={handleStudentAdded} />
          </div>
        </div>
      </main>
    </div>
  );
}
