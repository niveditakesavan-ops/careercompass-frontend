import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function DashboardLayout() {
    return (
        <div className="min-h-screen bg-slate-950">
            <Sidebar />

            <main className="min-h-screen pl-64">
                <Outlet />
            </main>
        </div>
    );
}

export default DashboardLayout;