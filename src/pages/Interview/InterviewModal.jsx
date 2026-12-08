import { useEffect, useState } from "react";

function InterviewModal({
                            isOpen,
                            onClose,
                            onSave,
                            interview
                        }) {

    const [companyName, setCompanyName] = useState("");
    const [interviewRound, setInterviewRound] = useState("TECHNICAL");
    const [interviewDate, setInterviewDate] = useState("");
    const [technicalRating, setTechnicalRating] = useState("");
    const [hrRating, setHrRating] = useState("");
    const [result, setResult] = useState("PENDING");
    const [questionsAsked, setQuestionsAsked] = useState("");
    const [notes, setNotes] = useState("");

    useEffect(() => {

        if (interview) {

            setCompanyName(interview.companyName || "");
            setInterviewRound(interview.interviewRound || "TECHNICAL");
            setInterviewDate(interview.interviewDate || "");
            setTechnicalRating(interview.technicalRating || "");
            setHrRating(interview.hrRating || "");
            setResult(interview.result || "PENDING");
            setQuestionsAsked(interview.questionsAsked || "");
            setNotes(interview.notes || "");

        } else {

            setCompanyName("");
            setInterviewRound("TECHNICAL");
            setInterviewDate("");
            setTechnicalRating("");
            setHrRating("");
            setResult("PENDING");
            setQuestionsAsked("");
            setNotes("");

        }

    }, [interview, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (event) => {

        event.preventDefault();

        onSave({
            companyName,
            interviewRound,
            interviewDate,
            technicalRating:
                technicalRating === ""
                    ? null
                    : Number(technicalRating),
            hrRating:
                hrRating === ""
                    ? null
                    : Number(hrRating),
            result,
            questionsAsked,
            notes
        });

    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <div className="w-full max-w-2xl rounded-2xl bg-slate-900 p-6">

                <h2 className="mb-6 text-2xl font-bold text-white">
                    {interview
                        ? "Edit Interview"
                        : "Add Interview"}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        placeholder="Company Name"
                        value={companyName}
                        onChange={(e) =>
                            setCompanyName(e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <select
                        value={interviewRound}
                        onChange={(e) =>
                            setInterviewRound(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    >
                        <option value="TECHNICAL">
                            Technical
                        </option>

                        <option value="HR">
                            HR
                        </option>

                        <option value="MANAGERIAL">
                            Managerial
                        </option>

                        <option value="FINAL">
                            Final
                        </option>

                    </select>

                    <input
                        type="date"
                        value={interviewDate}
                        onChange={(e) =>
                            setInterviewDate(e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <input
                        type="number"
                        min="0"
                        max="10"
                        placeholder="Technical Performance (Self Rating /10)"
                        value={technicalRating}
                        onChange={(e) =>
                            setTechnicalRating(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <input
                        type="number"
                        min="0"
                        max="10"
                        placeholder="HR Performance (Self Rating /10)"
                        value={hrRating}
                        onChange={(e) =>
                            setHrRating(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <select
                        value={result}
                        onChange={(e) =>
                            setResult(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    >
                        <option value="PENDING">
                            Pending
                        </option>

                        <option value="SELECTED">
                            Selected
                        </option>

                        <option value="REJECTED">
                            Rejected
                        </option>

                    </select>

                    <textarea
                        rows="3"
                        placeholder="Questions Asked During Interview"
                        value={questionsAsked}
                        onChange={(e) =>
                            setQuestionsAsked(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <textarea
                        rows="3"
                        placeholder="Notes"
                        value={notes}
                        onChange={(e) =>
                            setNotes(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg bg-slate-700 px-5 py-2 text-white"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-lg bg-violet-600 px-5 py-2 text-white"
                        >
                            Save
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default InterviewModal;