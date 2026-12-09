
"use client";

import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RegistrationChart({ students = [] }) {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const currentYear = new Date().getFullYear();

    const data = Array.from({ length: 12 }, (_, index) => {
      const count = students.filter((student) => {
        const registrationDate = new Date(student.createdAt);

        return (
          registrationDate.getMonth() === index &&
          registrationDate.getFullYear() === currentYear
        );
      }).length;

      return {
        month: new Date(currentYear, index, 1).toLocaleString("en", {
          month: "short",
        }),
        registrations: count,
      };
    });

    setChartData(data);
  }, [students]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800">
          Student Registration Analytics
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Student registrations from January to December.
        </p>
      </div>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar
              dataKey="registrations"
              fill="#4F46E5"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
