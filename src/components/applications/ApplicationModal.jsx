import { useEffect, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

function ApplicationModal({
                              isOpen,
                              onClose,
                              onSubmit,
                              application,
                              submitting,
                          }) {
    const emptyForm = {
        companyName: "",
        jobRole: "",
        packageAmount: "",
        location: "",
        applicationDeadline: "",
        interviewDate: "",
        status: "APPLIED",
        notes: "",
    };

    const [formData, setFormData] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (application) {
            setFormData({
                companyName: application.companyName ?? "",
                jobRole: application.jobRole ?? "",
                packageAmount: application.packageAmount ?? "",
                location: application.location ?? "",
                applicationDeadline:
                    application.applicationDeadline ?? "",
                interviewDate: application.interviewDate ?? "",
                status: application.status ?? "APPLIED",
                notes: application.notes ?? "",
            });
        } else {
            setFormData({
                companyName: "",
                jobRole: "",
                packageAmount: "",
                location: "",
                applicationDeadline: "",
                interviewDate: "",
                status: "APPLIED",
                notes: "",
            });
        }

        setErrors({});
    }, [application, isOpen]);

    if (!isOpen) {
        return null;
    }

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));

        setErrors((currentErrors) => ({
            ...currentErrors,
            [name]: "",
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.companyName.trim()) {
            newErrors.companyName = "Company name is required";
        }

        if (
            formData.packageAmount &&
            Number(formData.packageAmount) < 0
        ) {
            newErrors.packageAmount =
                "Package amount cannot be negative";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        const payload = {
            companyName: formData.companyName.trim(),
            jobRole: formData.jobRole.trim() || null,
            packageAmount: formData.packageAmount
                ? Number(formData.packageAmount)
                : null,
            location: formData.location.trim() || null,
            applicationDeadline:
                formData.applicationDeadline || null,
            interviewDate: formData.interviewDate || null,
            status: formData.status || "APPLIED",
            notes: formData.notes.trim() || null,
        };

        await onSubmit(payload);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
            <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-5">
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            {application
                                ? "Edit Application"
                                : "Add New Application"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Only company name is compulsory. Other details can be added later.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <X size={22} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Company Name *
                            </label>

                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Example: TCS"
                                className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-white outline-none transition ${
                                    errors.companyName
                                        ? "border-red-500"
                                        : "border-slate-700 focus:border-violet-500"
                                }`}
                            />

                            {errors.companyName && (
                                <p className="mt-2 text-sm text-red-400">
                                    {errors.companyName}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Job Role (Optional)
                            </label>

                            <input
                                type="text"
                                name="jobRole"
                                value={formData.jobRole}
                                onChange={handleChange}
                                placeholder="Example: Java Developer"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Package Amount in LPA (Optional)
                            </label>

                            <input
                                type="number"
                                name="packageAmount"
                                value={formData.packageAmount}
                                onChange={handleChange}
                                min="0"
                                step="0.1"
                                placeholder="Example: 4.5"
                                className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-white outline-none transition ${
                                    errors.packageAmount
                                        ? "border-red-500"
                                        : "border-slate-700 focus:border-violet-500"
                                }`}
                            />

                            {errors.packageAmount && (
                                <p className="mt-2 text-sm text-red-400">
                                    {errors.packageAmount}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Location (Optional)
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Example: Chennai"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Application Deadline (Optional)
                            </label>

                            <input
                                type="date"
                                name="applicationDeadline"
                                value={formData.applicationDeadline}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Interview Date (Optional)
                            </label>

                            <input
                                type="date"
                                name="interviewDate"
                                value={formData.interviewDate}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                            >
                                <option value="APPLIED">Applied</option>
                                <option value="OA">Online Assessment</option>
                                <option value="INTERVIEW">Interview</option>
                                <option value="SELECTED">Selected</option>
                                <option value="REJECTED">Rejected</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-300">
                                Notes (Optional)
                            </label>

                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows="4"
                                placeholder="Example: On-campus drive. Role and interview date not announced yet."
                                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                            />
                        </div>
                    </div>

                    <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={submitting}
                            className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {submitting && (
                                <LoaderCircle
                                    size={19}
                                    className="animate-spin"
                                />
                            )}

                            {submitting
                                ? "Saving..."
                                : application
                                    ? "Update Application"
                                    : "Save Application"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ApplicationModal;