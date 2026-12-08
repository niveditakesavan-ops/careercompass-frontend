import {
    BriefcaseBusiness,
    ClipboardList,
    FileText,
    Gauge,
    GraduationCap,
    LogOut,
    Mic2,
    UserRound,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: Gauge,
        },
        {
            name: "Applications",
            path: "/applications",
            icon: BriefcaseBusiness,
        },
        {
            name: "Resume AI",
            path: "/resume",
            icon: FileText,
        },
        {
            name: "Mock Interview",
            path: "/mock-interview",
            icon: Mic2,
        },
        {
            name: "Interview Tracker",
            path: "/interview",
            icon: ClipboardList,
        },
        {
            name: "Study Plan",
            path: "/study-plan",
            icon: GraduationCap,
        },
        {
            name: "Profile",
            path: "/profile",
            icon: UserRound,
        },
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-900 px-4 py-6 text-white">
            <div className="px-3">
                <h1 className="text-2xl font-bold text-violet-400">
                    CareerCompass
                </h1>

                <p className="mt-1 text-xs text-slate-500">
                    Placement Preparation Platform
                </p>
            </div>

            <nav className="mt-10 flex-1 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-violet-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={20} />
                            {item.name}
                        </NavLink>
                    );
                })}
            </nav>

            <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
            >
                <LogOut size={20} />
                Logout
            </button>
        </aside>
    );
}

export default Sidebar;