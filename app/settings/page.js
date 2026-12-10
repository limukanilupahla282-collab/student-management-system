
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import {
  User,
  Bell,
  Lock,
  Save,
  Loader2,
} from "lucide-react";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load saved settings from the database
  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/settings");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load settings.");
        }

        setName(data.name);
        setEmail(data.email);
        setNotifications(data.notificationsEnabled);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  // Save settings permanently
  async function handleSave(e) {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          notificationsEnabled: notifications,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to save settings.");
      }

      setName(data.settings.name);
      setEmail(data.settings.email);
      setNotifications(data.settings.notificationsEnabled);

      setMessage("Settings saved successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />

        <div className="p-4 space-y-6 sm:p-6 lg:p-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Settings
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage your administrator preferences.
            </p>
          </div>

          {loading ? (
            <div className="bg-white rounded-xl p-8 flex items-center gap-3 text-slate-600">
              <Loader2 className="animate-spin" size={20} />
              Loading your settings...
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6">

              {/* Profile settings */}
              <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-6">
                  <User className="text-indigo-600" />

                  <h2 className="text-lg font-semibold text-slate-800">
                    Profile Settings
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="admin-name"
                      className="block text-sm font-medium mb-2"
                    >
                      Administrator Name
                    </label>

                    <input
                      id="admin-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email Address
                    </label>

                    <input
                      id="admin-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </section>

              {/* Notification settings */}
              <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-5">
                  <Bell className="text-indigo-600" />

                  <h2 className="text-lg font-semibold text-slate-800">
                    Notifications
                  </h2>
                </div>

                <label
                  htmlFor="notifications"
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-sm text-slate-700">
                    Enable notifications
                  </span>

                  <input
                    id="notifications"
                    name="notificationsEnabled"
                    type="checkbox"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    className="w-5 h-5 accent-indigo-600"
                  />
                </label>
              </section>

              {/* Security settings */}
              <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Lock className="text-indigo-600" />

                  <h2 className="text-lg font-semibold text-slate-800">
                    Security
                  </h2>
                </div>

                <p className="text-sm text-slate-500">
                  Your account is protected by administrator authentication.
                  Password management can be added here.
                </p>
              </section>

              {/* Feedback messages */}
              {message && (
                <p role="status" className="text-sm text-green-700">
                  {message}
                </p>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving || loading}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-medium disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}

                  {saving ? "Saving..." : "Save Settings"}
                </button>
              </div>

            </form>
          )}
        </div>
      </main>
    </div>
  );
}
