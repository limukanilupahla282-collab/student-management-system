
"use client";

import { useRouter } from "next/navigation";
import { Pencil, Trash2, Users } from "lucide-react";

export default function StudentTable({
  students = [],
  onEdit,
  onDelete,
}) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

      {/* Table heading */}
      <div className="flex flex-col gap-2 p-4 border-b border-slate-200 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            Student Directory
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Manage and view registered students.
          </p>
        </div>

        <span className="text-sm text-slate-500 whitespace-nowrap">
          {students.length} students
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">

          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Email Address</th>
              <th className="px-6 py-4">Age</th>
              <th className="px-6 py-4">Date Registered</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {students.length > 0 ? (
              students.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-slate-50 transition-colors"
                >

                  {/* Student name and profile photo */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold overflow-hidden shrink-0">
                        {student.image ? (
                          <img
                            src={student.image}
                            alt={`${student.firstName} ${student.surname}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <>
                            {student.firstName?.charAt(0)}
                            {student.surname?.charAt(0)}
                          </>
                        )}
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            router.push(`/students/${student.id}`)
                          }
                          className="text-sm font-semibold text-slate-800 hover:text-indigo-600"
                        >
                          {student.firstName} {student.surname}
                        </button>

                        <p className="text-xs text-slate-400">
                          ID: {student.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {student.email}
                  </td>

                  {/* Age */}
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {student.age}
                  </td>

                  {/* Registration date */}
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(student.createdAt).toLocaleDateString()}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        onClick={() =>
                          router.push(`/students/${student.id}/edit`)
                        }
                        aria-label={`Edit ${student.firstName}`}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete?.(student.id)}
                        aria-label={`Delete ${student.firstName}`}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <Users size={35} className="text-slate-300 mb-3" />

                    <p className="font-semibold text-slate-700">
                      No students found
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      Registered students will appear here.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
