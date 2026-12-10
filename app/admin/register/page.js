
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export default function AdminRegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleUpgrade() {
    if (loading) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/admin/upgrade", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upgrade failed.");
      }

      setMessage(data.message);

      // Refresh authentication so the new ADMIN role takes effect.
      await signOut({ redirect: false });

      router.push("/login?upgraded=true");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">

        <h1 className="text-2xl font-bold text-center text-gray-800">
          Become an Administrator
        </h1>

        <p className="text-gray-500 text-center mt-3 mb-8">
          Upgrade your existing account to manage students and access
          administrator features.
        </p>

        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
            {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="bg-red-100 text-red-700 p-3 rounded-lg mb-5"
          >
            {error}
          </div>
        )}

        <div className="bg-green-50 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-green-800 mb-2">
            What happens when you upgrade?
          </h2>

          <ul className="text-sm text-green-700 space-y-2">
            <li>• Your existing account is retained.</li>
            <li>• Your email and password stay the same.</li>
            <li>• Administrator access is granted immediately.</li>
            <li>• You can manage student records.</li>
          </ul>
        </div>

        <button
          type="button"
          onClick={handleUpgrade}
          disabled={loading}
          className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Upgrading account..." : "Confirm Upgrade"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/")}
          className="w-full mt-4 text-gray-600 hover:text-green-700 font-medium"
        >
          Cancel
        </button>

      </div>
    </div>
  );
}
