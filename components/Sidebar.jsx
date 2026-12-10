
import Link from "next/link";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  BookOpen,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Students",
    href: "/students",
    icon: Users,
  },
  {
    name: "Register Student",
    href: "/students/new",
    icon: UserPlus,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-[#172554] text-white lg:min-h-screen lg:w-64">

      {/* Brand */}
      <div className="px-4 py-4 border-b border-white/10 lg:px-6 lg:py-7">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-indigo-500 p-2 rounded-xl">
            <GraduationCap size={26} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide">
              EduManage
            </h1>
            <p className="text-xs text-blue-200">
              Student Management
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 lg:px-4 lg:py-8">
        <p className="hidden text-xs uppercase tracking-widest text-blue-300 mb-5 px-3 lg:block">
          Main Menu
        </p>

        <div className="flex flex-wrap gap-2 lg:block lg:space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex shrink-0 items-center gap-3 px-3 py-2 rounded-lg transition-colors lg:w-full lg:px-4 lg:py-3 ${
                  item.href === "/"
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "text-blue-100 hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom section */}
      <div className="hidden p-4 border-t border-white/10 lg:block">
        <div className="flex items-center gap-3 px-3 py-3">
          <div className="bg-indigo-500 rounded-full w-10 h-10 flex items-center justify-center">
            <BookOpen size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold">Administrator</p>
            <p className="text-xs text-blue-200">
              Management Portal
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 mt-2 text-blue-100 hover:bg-white/10 rounded-lg"
        >
          <Settings size={19} />
          <span className="text-sm">Settings</span>
        </Link>
      </div>

    </aside>
  );
}
