import { useEffect, useState } from "react";
import {
    CalendarDays,
    LoaderCircle,
    Mic2,
    Pencil,
    Plus,
    Search,
    Trash2,
} from "lucide-react";
import toast from "react-hot-toast";

import InterviewModal from "./InterviewModal";

import {
    addInterview,
    deleteInterview,
    getInterviews,
    updateInterview,
} from "../../services/interviewService";

function InterviewPage() {
    const [interviews, setInterviews] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedInterview, setSelectedInterview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const loadInterviews = async () => {
        try {
            setLoading(true);

            const response = await getInterviews();

            const data = response?.data ?? response;

            setInterviews(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to load interviews"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadInterviews();
    }, []);

    const openAddModal = () => {
        setSelectedInterview(null);
        setIsModalOpen(true);
    };

    const openEditModal = (interview) => {
        setSelectedInterview(interview);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        if (submitting) {
            return;
        }

        setIsModalOpen(false);
        setSelectedInterview(null);
    };

    const handleSave = async (formData) => {
        try {
            setSubmitting(true);

            if (selectedInterview) {
                const response = await updateInterview(
                    selectedInterview.id,
                    formData
                );

                const updatedInterview = response?.data ?? response;

                setInterviews((currentInterviews) =>
                    currentInterviews.map((interview) =>
                        interview.id === selectedInterview.id
                            ? updatedInterview
                            : interview
                    )
                );

                toast.success("Interview record updated successfully");
            } else {
                const response = await addInterview(formData);

                const newInterview = response?.data ?? response;

                setInterviews((currentInterviews) => [
                    newInterview,
                    ...currentInterviews,
                ]);

                toast.success("Interview record added successfully");
            }

            closeModal();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to save interview record"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this interview record?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteInterview(id);

            setInterviews((currentInterviews) =>
                currentInterviews.filter(
                    (interview) => interview.id !== id
                )
            );

            toast.success("Interview record deleted successfully");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to delete interview record"
            );
        }
    };

    const filteredInterviews = interviews.filter((interview) => {
        const searchValue = searchText.trim().toLowerCase();

        if (!searchValue) {
            return true;
        }

        return (
            interview.companyName
                ?.toLowerCase()
                .includes(searchValue) ||
            interview.interviewRound
                ?.toLowerCase()
                .includes(searchValue) ||
            interview.result
                ?.toLowerCase()
                .includes(searchValue)
        );
    });

    const formatDate = (date) => {
        if (!date) {
            return "Not scheduled";
        }

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const formatEnumText = (value) => {
        if (!value) {
            return "Not specified";
        }

        return value
            .replaceAll("_", " ")
            .toLowerCase()
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    };

    const getResultClasses = (result) => {
        switch (result) {
            case "SELECTED":
                return "bg-emerald-500/10 text-emerald-300";

            case "REJECTED":
                return "bg-red-500/10 text-red-300";

            case "PENDING":
                return "bg-amber-500/10 text-amber-300";

            default:
                return "bg-violet-500/10 text-violet-300";
        }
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
                        Loading interview records...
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
                                Interview Tracker
                            </p>

                            <h1 className="mt-1 text-3xl font-bold">
                                Interview History
                            </h1>

                            <p className="mt-2 text-slate-400">
                                Track your real company interviews, interview rounds,
                                results and notes.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openAddModal}
                            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium transition hover:bg-violet-700"
                        >
                            <Plus size={20} />
                            Add Interview Record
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
                                placeholder="Search by company, round or result"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>
                    </section>

                    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                        {filteredInterviews.length === 0 ? (
                            <div className="px-6 py-16 text-center">
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                                    <Mic2 size={28} />
                                </div>

                                <h2 className="mt-5 text-xl font-semibold">
                                    No interview records found
                                </h2>

                                <p className="mt-2 text-slate-400">
                                    Add your first company interview record to start
                                    tracking your interview journey.
                                </p>

                                <button
                                    type="button"
                                    onClick={openAddModal}
                                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium transition hover:bg-violet-700"
                                >
                                    <Plus size={19} />
                                    Add Interview Record
                                </button>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[1000px]">
                                    <thead className="border-b border-slate-800 bg-slate-950/60">
                                    <tr className="text-left text-sm text-slate-400">
                                        <th className="px-6 py-4 font-medium">
                                            Company
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Round
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Date
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Technical Self Rating
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            HR Self Rating
                                        </th>

                                        <th className="px-6 py-4 font-medium">
                                            Result
                                        </th>

                                        <th className="px-6 py-4 text-right font-medium">
                                            Actions
                                        </th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {filteredInterviews.map((interview) => (
                                        <tr
                                            key={interview.id}
                                            className="border-b border-slate-800 last:border-b-0"
                                        >
                                            <td className="px-6 py-5 font-semibold">
                                                {interview.companyName}
                                            </td>

                                            <td className="px-6 py-5 text-slate-300">
                                                {formatEnumText(
                                                    interview.interviewRound
                                                )}
                                            </td>

                                            <td className="px-6 py-5 text-slate-300">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays size={16} />

                                                    {formatDate(
                                                        interview.interviewDate
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-6 py-5 text-slate-300">
                                                {interview.technicalRating != null
                                                    ? `${interview.technicalRating}/10`
                                                    : "Not rated"}
                                            </td>

                                            <td className="px-6 py-5 text-slate-300">
                                                {interview.hrRating != null
                                                    ? `${interview.hrRating}/10`
                                                    : "Not rated"}
                                            </td>

                                            <td className="px-6 py-5">
                          <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${getResultClasses(
                                  interview.result
                              )}`}
                          >
                            {formatEnumText(interview.result)}
                          </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openEditModal(interview)
                                                        }
                                                        title="Edit interview record"
                                                        className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(interview.id)
                                                        }
                                                        title="Delete interview record"
                                                        className="rounded-lg border border-red-500/30 p-2 text-red-300 transition hover:bg-red-500/10"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            <InterviewModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSave={handleSave}
                interview={selectedInterview}
                submitting={submitting}
            />
        </>
    );
}

export default InterviewPage;