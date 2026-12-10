
import Link from "next/link";
import {
  GraduationCap,
  Users,
  UserPlus,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 py-5 border-b border-slate-100 sm:px-6 lg:px-16">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="text-green-700" size={32} />
          <span className="text-base font-bold text-slate-800 sm:text-xl">
            Student<span className="text-green-700">Manager</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-green-700">Home</Link>
          <a href="#features" className="hover:text-green-700">Features</a>
          <a href="#about" className="hover:text-green-700">About</a>
          <Link href="/login" className="hover:text-green-700">Log In</Link>
        </div>

        <Link
          href="/admin/register"
          className="whitespace-nowrap bg-green-700 hover:bg-green-800 text-white px-3 py-2 rounded-lg font-semibold text-xs sm:px-5 sm:py-3 sm:text-sm"
        >
          Get Started
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="bg-green-50 px-6 py-12 sm:py-16 lg:px-16 lg:py-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 items-center">

          <div>
            <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Welcome to Student Manager
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
              Manage Students.
              <span className="text-green-700"> Simplify Administration.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg mt-6 leading-relaxed">
              A smarter way to manage student registrations, organise
              records and monitor student information in one secure place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <Link
                href="/admin/register"
                className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-7 py-4 rounded-xl font-semibold"
              >
                Get Started
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center border border-slate-300 bg-white hover:bg-slate-50 px-7 py-4 rounded-xl font-semibold"
              >
                Administrator Login
              </Link>
            </div>

            <p className="text-sm text-slate-500 mt-5">
              Simple. Secure. Efficient student management.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm text-slate-500">Overview</p>
                <h2 className="text-xl font-bold">Dashboard Preview</h2>
              </div>
              <GraduationCap size={35} className="text-green-700" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 p-5 rounded-xl">
                <Users className="text-green-700 mb-3" />
                <p className="text-sm text-slate-500">Student Records</p>
                <p className="text-xl font-bold">Organised</p>
              </div>

              <div className="bg-blue-50 p-5 rounded-xl">
                <UserPlus className="text-blue-700 mb-3" />
                <p className="text-sm text-slate-500">Registration</p>
                <p className="text-xl font-bold">Simplified</p>
              </div>

              <div className="bg-amber-50 p-5 rounded-xl">
                <BarChart3 className="text-amber-700 mb-3" />
                <p className="text-sm text-slate-500">Analytics</p>
                <p className="text-xl font-bold">Insights</p>
              </div>

              <div className="bg-purple-50 p-5 rounded-xl">
                <ShieldCheck className="text-purple-700 mb-3" />
                <p className="text-sm text-slate-500">Access</p>
                <p className="text-xl font-bold">Protected</p>
              </div>
            </div>

            <div className="mt-6 bg-slate-50 rounded-xl p-5">
              <div className="flex items-center gap-3">
                <BookOpen className="text-green-700" size={24} />
                <div>
                  <p className="font-semibold">Everything in one place</p>
                  <p className="text-sm text-slate-500">
                    Student information made easier to manage.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 lg:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-green-700 font-semibold mb-3">OUR FEATURES</p>
            <h2 className="text-3xl lg:text-4xl font-bold">
              Everything You Need to Manage Students
            </h2>
            <p className="text-slate-500 mt-4">
              Tools designed to make student administration simpler and more organised.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <Feature
              icon={UserPlus}
              title="Student Registration"
              description="Register new students and capture their information easily."
            />

            <Feature
              icon={Users}
              title="Student Records"
              description="View, search, filter and manage registered student records."
            />

            <Feature
              icon={BarChart3}
              title="Dashboard Analytics"
              description="Monitor student statistics and registration trends."
            />

            <Feature
              icon={ShieldCheck}
              title="Secure Access"
              description="Access the management system through administrator authentication."
            />

            <Feature
              icon={BookOpen}
              title="Organised Information"
              description="Keep student information organised in one central system."
            />

            <Feature
              icon={GraduationCap}
              title="Easy Administration"
              description="Spend less time managing records and more time on important tasks."
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-slate-50 px-6 lg:px-16 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <GraduationCap size={45} className="text-green-700 mx-auto mb-5" />

          <h2 className="text-3xl font-bold">
            About Student Manager
          </h2>

          <p className="text-slate-600 leading-relaxed mt-5">
            Student Manager is designed to simplify student administration
            by providing a central platform for student registration,
            record management and monitoring.
          </p>

          <Link
            href="/admin/register"
            className="inline-flex items-center gap-2 mt-8 bg-green-700 hover:bg-green-800 text-white px-7 py-4 rounded-xl font-semibold"
          >
            Create Your Account
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white px-6 lg:px-16 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-semibold">Student Manager</p>
          <p className="text-slate-400 text-sm">
            © 2026 Student Management System. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}

function Feature({ icon: Icon, title, description }) {
  return (
    <div className="p-7 rounded-2xl border border-slate-200 hover:shadow-lg hover:border-green-200 transition duration-300">
      <div className="bg-green-100 text-green-700 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
        <Icon size={25} />
      </div>

      <h3 className="text-xl font-bold mb-3">{title}</h3>

      <p className="text-slate-500 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
