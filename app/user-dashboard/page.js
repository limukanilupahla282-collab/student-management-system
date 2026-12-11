
import Link from "next/link";
import { Suspense } from "react";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import {
  User,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  LogOut,
} from "lucide-react";

export default function UserDashboard() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-slate-50">
          <p className="text-slate-600">Loading your dashboard...</p>
        </main>
      }
    >
      <UserDashboardContent />
    </Suspense>
  );
}

async function UserDashboardContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role === "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-5 shadow-sm">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="text-green-700" size={30} />
          <span className="text-xl font-bold text-slate-800">
            Student<span className="text-green-700">Manager</span>
          </span>
        </Link>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button className="flex items-center gap-2 text-slate-600 hover:text-red-600">
            <LogOut size={18} />
            Log Out
          </button>
        </form>
      </nav>

      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <User className="text-green-700" size={32} />
          </div>

          <p className="mb-2 font-semibold text-green-700">
            USER DASHBOARD
          </p>

          <h1 className="text-3xl font-bold text-slate-800">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-slate-600">
            Manage your account and explore administrator access.
          </p>

          <div className="mt-8 rounded-xl border border-green-100 bg-green-50 p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-green-700" size={28} />
              <h2 className="text-xl font-bold text-slate-800">
                Become an Administrator
              </h2>
            </div>

            <p className="mt-3 text-slate-600">
              Upgrade your account to manage student registrations,
              edit student records and access administrator features.
            </p>

            <Link
              href="/admin/register"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
            >
              Upgrade My Account
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <h2 className="font-bold text-slate-800">
              Account Information
            </h2>

            <p className="mt-3 text-slate-600">
              Name: {session.user.name}
            </p>

            <p className="mt-2 text-slate-600">
              Email: {session.user.email}
            </p>

            <p className="mt-2 text-slate-600">
              Account Type: Ordinary User
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
