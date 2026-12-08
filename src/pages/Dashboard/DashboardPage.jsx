import { useEffect, useState } from "react";
import {
    BriefcaseBusiness,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    LoaderCircle,
    Mic2,
} from "lucide-react";

import { getDashboardData } from "../../services/dashboard/dashboardService";
import { getProfile } from "../../services/profileService";

function DashboardPage() {
    const [dashboardData, setDashboardData] = useState(null);
    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const [
                    dashboardResponse,
                    profileResponse,
                ] = await Promise.all([
                    getDashboardData(),
                    getProfile(),
                ]);

                const dashboard =
                    dashboardResponse?.data ??
                    dashboardResponse;

                const user =
                    profileResponse?.data ??
                    profileResponse;

                setDashboardData(dashboard);
                setProfile(user);
            } catch (error) {
                console.error(error);

                setError(
                    error?.message ||
                    "Failed to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        void loadDashboard();
    }, []);

    const formatDate = (date) => {
        if (!date) {
            return "Not scheduled";
        }

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
                <div className="text-center">
                    <LoaderCircle
                        size={42}
                        className="mx-auto animate-spin text-violet-400"
                    />

                    <p className="mt-4 text-slate-400">
                        Loading dashboard...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 px-5">
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center">
                    <h2 className="text-xl font-semibold text-red-300">
                        Unable to load dashboard
                    </h2>

                    <p className="mt-2 text-red-200">
                        {error}
                    </p>
                </div>
            </div>
        );
    }

    const stats = [
        {
            title: "Total Applications",
            value:
                dashboardData?.totalApplications ??
                0,
            description: `${
                dashboardData?.selectedApplications ??
                0
            } selected`,
            icon: BriefcaseBusiness,
        },
        {
            title: "Total Interviews",
            value:
                dashboardData?.totalInterviews ??
                0,
            description: "Interview records",
            icon: Mic2,
        },
        {
            title: "Study Progress",
            value: `${Math.round(
                dashboardData?.averageStudyProgress ??
                0
            )}%`,
            description: "Average completion",
            icon: GraduationCap,
        },
        {
            title: "Selected",
            value:
                dashboardData?.selectedApplications ??
                0,
            description:
                "Successful applications",
            icon: CheckCircle2,
        },
    ];

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-8 text-white">
            <div className="mx-auto max-w-7xl">

                <header className="mb-8">
                    <p className="mb-2 text-sm font-medium text-violet-400">
                        CareerCompass Dashboard
                    </p>

                    <h1 className="text-3xl font-bold">
                        Welcome back,{" "}
                        {profile?.fullName || "Student"} 👋
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Here is your current placement preparation overview.
                    </p>
                </header>

                <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <article
                                key={stat.title}
                                className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg"
                            >
                                <div className="mb-5">
                                    <div className="w-fit rounded-xl bg-violet-500/10 p-3 text-violet-400">
                                        <Icon size={22} />
                                    </div>
                                </div>

                                <p className="text-sm text-slate-400">
                                    {stat.title}
                                </p>

                                <h2 className="mt-2 text-3xl font-bold">
                                    {stat.value}
                                </h2>

                                <p className="mt-2 text-sm text-slate-500">
                                    {stat.description}
                                </p>
                            </article>
                        );
                    })}
                </section>

                <section className="mt-8 grid gap-6 md:grid-cols-2">

                    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                                <CalendarDays size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-400">
                                    Upcoming Interview
                                </p>

                                <h2 className="mt-1 text-xl font-semibold">
                                    {formatDate(
                                        dashboardData?.upcomingInterviewDate
                                    )}
                                </h2>
                            </div>

                        </div>
                    </article>

                    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                                <BriefcaseBusiness size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-400">
                                    Next Application Deadline
                                </p>

                                <h2 className="mt-1 text-xl font-semibold">
                                    {formatDate(
                                        dashboardData?.nextApplicationDeadline
                                    )}
                                </h2>
                            </div>

                        </div>
                    </article>

                </section>

            </div>
        </div>
    );
}

export default DashboardPage;