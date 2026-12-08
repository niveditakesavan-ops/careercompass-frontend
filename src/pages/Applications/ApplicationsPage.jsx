import { useEffect, useState } from "react";
import {
    BriefcaseBusiness,
    LoaderCircle,
    Pencil,
    Plus,
    Search,
    Trash2,
} from "lucide-react";
import toast from "react-hot-toast";

import ApplicationModal from "../../components/applications/ApplicationModal";
import {
    addApplication,
    deleteApplication,
    getApplications,
    updateApplication,
} from "../../services/applicationService";

function ApplicationsPage() {
    const [applications, setApplications] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedApplication, setSelectedApplication] =
        useState(null);
    const [submitting, setSubmitting] = useState(false);

    const loadApplications = async () => {
        try {
            setLoading(true);

            const response = await getApplications();
            const data = response?.data ?? response;

            setApplications(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to load applications"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadApplications();
    }, []);

    const openAddModal = () => {
        setSelectedApplication(null);
        setIsModalOpen(true);
    };

    const openEditModal = (application) => {
        setSelectedApplication(application);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        if (submitting) {
            return;
        }

        setIsModalOpen(false);
        setSelectedApplication(null);
    };

    const handleSubmit = async (formData) => {
        try {
            setSubmitting(true);

            if (selectedApplication) {
                const response = await updateApplication(
                    selectedApplication.id,
                    formData
                );

                const updatedApplication =
                    response?.data ?? response;

                setApplications((currentApplications) =>
                    currentApplications.map((application) =>
                        application.id === selectedApplication.id
                            ? updatedApplication
                            : application
                    )
                );

                toast.success("Application updated successfully");
            } else {
                const response = await addApplication(formData);
                const newApplication = response?.data ?? response;

                setApplications((currentApplications) => [
                    newApplication,
                    ...currentApplications,
                ]);

                toast.success("Application added successfully");
            }

            closeModal();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to save application"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteApplication(id);

            setApplications((currentApplications) =>
                currentApplications.filter(
                    (application) => application.id !== id
                )
            );

            toast.success("Application deleted successfully");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to delete application"
            );
        }
    };

    const filteredApplications = applications.filter(
        (application) => {
            const searchValue = searchText.trim().toLowerCase();

            if (!searchValue) {
                return true;
            }

            return (
                application.companyName
                    ?.toLowerCase()
                    .includes(searchValue) ||
                application.jobRole
                    ?.toLowerCase()
                    .includes(searchValue) ||
                application.location
                    ?.toLowerCase()
                    .includes(searchValue) ||
                application.status
                    ?.toLowerCase()
                    .includes(searchValue)
            );
        }
    );

    const getStatusClasses = (status) => {
        switch (status) {
            case "SELECTED":
                return "bg-emerald-500/10 text-emerald-300";

            case "REJECTED":
                return "bg-red-500/10 text-red-300";

            case "INTERVIEW":
                return "bg-violet-500/10 text-violet-300";

            case "OA":
                return "bg-amber-500/10 text-amber-300";

            default:
                return "bg-blue-500/10 text-blue-300";
        }
    };

    const formatDate = (date) => {
        if (!date) {
            return "Not specified";
        }

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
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
                        Loading applications...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="min-h-screen bg-slate-950 px-8 py-8 text-white">
                <div className="mx-auto max-w-7xl">
                    <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-violet-400">
                                Placement Tracker
                            </p>

                            <h1 className="mt-1 text-3xl font-bold">
                                Applications
                            </h1>

                            <p className="mt-2 text-slate-400">
                                Track every company, role, deadline and
                                application status.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openAddModal}
                            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium transition hover:bg-violet-700"
                        >
                            <Plus size={20} />
                            Add Application
                        </button>
                    </header>

                    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
                        <div className="relative">
                            <Search
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                            />

                            <input
                                type="text"
                                value={searchText}
                                onChange={(event) =>
                                    setSearchText(event.target.value)
                                }
                                placeholder="Search by company, role, location or status"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>
                    </section>

                    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                        {filteredApplications.length === 0 ? (
                            <div className="px-6 py-16 text-center">
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                                    <BriefcaseBusiness size={28} />
                                </div>

                                <h2 className="mt-5 text-xl font-semibold">
                                    No applications found
                                </h2>

                                <p className="mt-2 text-slate-400">
                                    Add your first application to start tracking
                                    your placement journey.
                                </p>

                                <button
                                    type="button"
                                    onClick={openAddModal}
                                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium transition hover:bg-violet-700"
                                >
                                    <Plus size={19} />
                                    Add Application
                                </button>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[1050px]">
                                    <thead className="border-b border-slate-800 bg-slate-950/60">
                                    <tr className="text-left text-sm text-slate-400">
                                        <th className="px-6 py-4 font-medium">
                                            Company
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Role
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Location
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Package
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Deadline
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Status
                                        </th>

                                        <th className="px-6 py-4 text-right font-medium">
                                            Actions
                                        </th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {filteredApplications.map(
                                        (application) => (
                                            <tr
                                                key={application.id}
                                                className="border-b border-slate-800 last:border-b-0"
                                            >
                                                <td className="px-6 py-5 font-semibold">
                                                    {application.companyName ||
                                                        "Not specified"}
                                                </td>

                                                <td className="px-6 py-5 text-slate-300">
                                                    {application.jobRole ||
                                                        "Not specified"}
                                                </td>

                                                <td className="px-6 py-5 text-slate-300">
                                                    {application.location ||
                                                        "Not specified"}
                                                </td>

                                                <td className="px-6 py-5 text-slate-300">
                                                    {application.packageAmount != null
                                                        ? `${application.packageAmount} LPA`
                                                        : "Not specified"}
                                                </td>

                                                <td className="px-6 py-5 text-slate-300">
                                                    {formatDate(
                                                        application.applicationDeadline
                                                    )}
                                                </td>

                                                <td className="px-6 py-5">
                            <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                                    application.status
                                )}`}
                            >
                              {application.status ||
                                  "APPLIED"}
                            </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openEditModal(application)
                                                            }
                                                            title="Edit application"
                                                            className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                                                        >
                                                            <Pencil size={17} />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    application.id
                                                                )
                                                            }
                                                            title="Delete application"
                                                            className="rounded-lg border border-red-500/30 p-2 text-red-300 transition hover:bg-red-500/10"
                                                        >
                                                            <Trash2 size={17} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            <ApplicationModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                application={selectedApplication}
                submitting={submitting}
            />
        </>
    );
}

export default ApplicationsPage;