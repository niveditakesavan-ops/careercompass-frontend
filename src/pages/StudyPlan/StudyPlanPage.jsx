import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
    Sparkles,
    Plus,
    BookOpen,
    Trash2,
    Pencil,
    X,
} from "lucide-react";

import { generateStudyPlan } from "../../services/studyPlanService";

import {
    getStudyProgress,
    createStudyProgress,
    updateStudyProgress,
    deleteStudyProgress,
} from "../../services/studyProgressService";

function StudyPlanPage() {
    // =========================
    // AI STUDY PLAN
    // =========================

    const [goal, setGoal] = useState("");
    const [numberOfDays, setNumberOfDays] = useState(30);
    const [hoursPerDay, setHoursPerDay] = useState(2);
    const [currentLevel, setCurrentLevel] = useState("Beginner");
    const [focusAreas, setFocusAreas] = useState("");

    const [loading, setLoading] = useState(false);
    const [studyPlan, setStudyPlan] = useState("");

    // =========================
    // STUDY PROGRESS
    // =========================

    const [subject, setSubject] = useState("JAVA");
    const [topic, setTopic] = useState("");
    const [progressPercentage, setProgressPercentage] = useState("");
    const [status, setStatus] = useState("NOT_STARTED");
    const [lastStudiedDate, setLastStudiedDate] = useState("");
    const [notes, setNotes] = useState("");

    const [progressList, setProgressList] = useState([]);
    const [progressLoading, setProgressLoading] = useState(false);

    // EDIT MODE
    const [editingId, setEditingId] = useState(null);

    // =========================
    // LOAD SAVED PROGRESS
    // =========================

    const loadProgress = async () => {
        try {
            const response = await getStudyProgress();

            setProgressList(
                Array.isArray(response)
                    ? response
                    : []
            );
        } catch (error) {
            console.error(
                "Failed to load study progress:",
                error
            );
        }
    };

    useEffect(() => {
        loadProgress();
    }, []);

    // =========================
    // GENERATE AI STUDY PLAN
    // =========================

    const handleGenerate = async () => {
        if (!goal.trim()) {
            alert("Please enter your study goal.");
            return;
        }

        if (numberOfDays <= 0) {
            alert(
                "Number of days must be greater than 0."
            );
            return;
        }

        if (hoursPerDay <= 0) {
            alert(
                "Hours per day must be greater than 0."
            );
            return;
        }

        try {
            setLoading(true);

            const response =
                await generateStudyPlan({
                    goal: goal.trim(),
                    numberOfDays,
                    hoursPerDay,
                    currentLevel,
                    focusAreas:
                        focusAreas.trim(),
                });

            setStudyPlan(response);
        } catch (error) {
            console.error(error);

            alert(
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Failed to generate study plan."
            );
        } finally {
            setLoading(false);
        }
    };

    // =========================
    // RESET FORM
    // =========================

    const resetProgressForm = () => {
        setEditingId(null);

        setSubject("JAVA");
        setTopic("");
        setProgressPercentage("");
        setStatus("NOT_STARTED");
        setLastStudiedDate("");
        setNotes("");
    };

    // =========================
    // SAVE OR UPDATE PROGRESS
    // =========================

    const handleSaveProgress = async () => {
        if (!topic.trim()) {
            alert("Please enter a topic.");
            return;
        }

        const progressValue =
            progressPercentage === ""
                ? 0
                : Number(progressPercentage);

        if (
            progressValue < 0 ||
            progressValue > 100
        ) {
            alert(
                "Progress percentage must be between 0 and 100."
            );
            return;
        }

        const payload = {
            subject,
            topic: topic.trim(),
            progressPercentage:
            progressValue,
            status,
            lastStudiedDate:
                lastStudiedDate || null,
            notes:
                notes.trim() || null,
        };

        try {
            setProgressLoading(true);

            if (editingId) {
                await updateStudyProgress(
                    editingId,
                    payload
                );

                alert(
                    "Study progress updated successfully!"
                );
            } else {
                await createStudyProgress(
                    payload
                );

                alert(
                    "Study progress saved successfully!"
                );
            }

            resetProgressForm();

            await loadProgress();
        } catch (error) {
            console.error(error);

            alert(
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message ||
                "Failed to save study progress."
            );
        } finally {
            setProgressLoading(false);
        }
    };

    // =========================
    // EDIT PROGRESS
    // =========================

    const handleEdit = (item) => {
        setEditingId(item.id);

        setSubject(
            item.subject || "JAVA"
        );

        setTopic(
            item.topic || ""
        );

        setProgressPercentage(
            item.progressPercentage ?? ""
        );

        setStatus(
            item.status || "NOT_STARTED"
        );

        setLastStudiedDate(
            item.lastStudiedDate || ""
        );

        setNotes(
            item.notes || ""
        );

        window.scrollTo({
            top: document.body.scrollHeight / 2,
            behavior: "smooth",
        });
    };

    // =========================
    // DELETE PROGRESS
    // =========================

    const handleDelete = async (id) => {
        const confirmed =
            window.confirm(
                "Are you sure you want to delete this study progress?"
            );

        if (!confirmed) {
            return;
        }

        try {
            await deleteStudyProgress(id);

            if (editingId === id) {
                resetProgressForm();
            }

            await loadProgress();
        } catch (error) {
            console.error(error);

            alert(
                "Failed to delete study progress."
            );
        }
    };

    // =========================
    // OVERALL PROGRESS
    // =========================

    const overallProgress =
        progressList.length === 0
            ? 0
            : Math.round(
                progressList.reduce(
                    (total, item) =>
                        total +
                        (item.progressPercentage ||
                            0),
                    0
                ) /
                progressList.length
            );

    // =========================
    // DISPLAY HELPERS
    // =========================

    const subjectLabel = (value) => {
        const labels = {
            JAVA: "Java",
            SQL: "SQL",
            APTITUDE: "Aptitude",
            DSA: "DSA",
            DBMS: "DBMS",
            OOPS: "OOPS",
            OPERATING_SYSTEMS:
                "Operating Systems",
            COMPUTER_NETWORKS:
                "Computer Networks",
            SPRING_BOOT:
                "Spring Boot",
            REACT: "React",
            HTML_CSS:
                "HTML / CSS",
            JAVASCRIPT:
                "JavaScript",
            PYTHON: "Python",
            CLOUD: "Cloud",
            HR_INTERVIEW:
                "HR Interview",
            OTHER: "Other",
        };

        return labels[value] || value;
    };

    const statusLabel = (value) => {
        const labels = {
            NOT_STARTED:
                "Not Started",
            IN_PROGRESS:
                "In Progress",
            COMPLETED:
                "Completed",
        };

        return labels[value] || value;
    };

    // =========================
    // MARKDOWN DISPLAY
    // =========================

    const renderStudyPlan = (content) => {
        return (
            <ReactMarkdown
                components={{
                    h1: ({ children }) => (
                        <h1 className="mb-4 mt-6 text-3xl font-bold text-white">
                            {children}
                        </h1>
                    ),

                    h2: ({ children }) => (
                        <h2 className="mb-3 mt-6 text-2xl font-bold text-white">
                            {children}
                        </h2>
                    ),

                    h3: ({ children }) => (
                        <h3 className="mb-2 mt-5 text-xl font-semibold text-violet-300">
                            {children}
                        </h3>
                    ),

                    p: ({ children }) => (
                        <p className="mb-3 leading-7 text-slate-200">
                            {children}
                        </p>
                    ),

                    strong: ({ children }) => (
                        <strong className="font-semibold text-white">
                            {children}
                        </strong>
                    ),

                    ul: ({ children }) => (
                        <ul className="mb-4 ml-6 list-disc space-y-2 text-slate-200">
                            {children}
                        </ul>
                    ),

                    ol: ({ children }) => (
                        <ol className="mb-4 ml-6 list-decimal space-y-2 text-slate-200">
                            {children}
                        </ol>
                    ),

                    li: ({ children }) => (
                        <li className="leading-7 text-slate-200">
                            {children}
                        </li>
                    ),

                    hr: () => (
                        <hr className="my-5 border-slate-700" />
                    ),

                    code: ({ children }) => (
                        <code className="rounded bg-slate-950 px-1.5 py-0.5 text-violet-300">
                            {children}
                        </code>
                    ),
                }}
            >
                {content}
            </ReactMarkdown>
        );
    };

    return (
        <div className="space-y-8">

            {/* ============================= */}
            {/* AI STUDY PLANNER */}
            {/* ============================= */}

            <div>
                <h1 className="text-4xl font-bold text-white">
                    Study Planner AI
                </h1>

                <p className="mt-2 text-slate-400">
                    Generate a personalized AI-powered
                    study roadmap and track your
                    preparation.
                </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

                <div className="grid gap-6 md:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Goal
                        </label>

                        <input
                            value={goal}
                            onChange={(e) =>
                                setGoal(
                                    e.target.value
                                )
                            }
                            placeholder="Example: Java Full Stack"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Current Level
                        </label>

                        <select
                            value={currentLevel}
                            onChange={(e) =>
                                setCurrentLevel(
                                    e.target.value
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        >
                            <option value="Beginner">
                                Beginner
                            </option>

                            <option value="Intermediate">
                                Intermediate
                            </option>

                            <option value="Advanced">
                                Advanced
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Number of Days
                        </label>

                        <input
                            type="number"
                            min="1"
                            value={numberOfDays}
                            onChange={(e) =>
                                setNumberOfDays(
                                    Number(
                                        e.target.value
                                    )
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Hours Per Day
                        </label>

                        <input
                            type="number"
                            min="0.5"
                            step="0.5"
                            value={hoursPerDay}
                            onChange={(e) =>
                                setHoursPerDay(
                                    Number(
                                        e.target.value
                                    )
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                </div>

                <div className="mt-6">

                    <label className="mb-2 block text-sm text-slate-300">
                        Focus Areas
                    </label>

                    <textarea
                        rows={4}
                        value={focusAreas}
                        onChange={(e) =>
                            setFocusAreas(
                                e.target.value
                            )
                        }
                        placeholder="Spring Boot, React, SQL, DSA..."
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                    />

                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="mt-8 flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60"
                >
                    <Sparkles size={18} />

                    {loading
                        ? "Generating..."
                        : "Generate Study Plan"}
                </button>

            </div>

            {/* ============================= */}
            {/* GENERATED AI PLAN */}
            {/* ============================= */}

            {studyPlan && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

                    <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-white">
                        <Sparkles size={22} />
                        Your AI Study Plan
                    </h2>

                    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                        {renderStudyPlan(
                            studyPlan
                        )}
                    </div>

                </div>
            )}

            {/* ============================= */}
            {/* STUDY PROGRESS */}
            {/* ============================= */}

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

                <div className="flex flex-wrap items-start justify-between gap-6">

                    <div>
                        <p className="text-sm font-medium text-violet-400">
                            Progress Tracker
                        </p>

                        <h2 className="mt-1 text-3xl font-bold text-white">
                            Study Progress
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Save the topics you are studying
                            and update your progress over
                            time.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-violet-800 bg-violet-950/40 px-8 py-5 text-center">

                        <p className="text-sm text-slate-400">
                            OVERALL PROGRESS
                        </p>

                        <p className="mt-1 text-3xl font-bold text-violet-400">
                            {overallProgress}%
                        </p>

                    </div>

                </div>

                {editingId && (
                    <div className="mt-6 flex items-center justify-between rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-4">

                        <div>
                            <p className="font-semibold text-violet-300">
                                Editing Study Progress
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                Modify the values below and click
                                Update Progress.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={resetProgressForm}
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                        >
                            <X size={20} />
                        </button>

                    </div>
                )}

                <div className="mt-8 grid gap-6 md:grid-cols-2">

                    {/* SUBJECT */}

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Subject
                        </label>

                        <select
                            value={subject}
                            onChange={(e) =>
                                setSubject(
                                    e.target.value
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        >

                            <option value="JAVA">
                                Java
                            </option>

                            <option value="SQL">
                                SQL
                            </option>

                            <option value="APTITUDE">
                                Aptitude
                            </option>

                            <option value="DSA">
                                DSA
                            </option>

                            <option value="DBMS">
                                DBMS
                            </option>

                            <option value="OOPS">
                                OOPS
                            </option>

                            <option value="OPERATING_SYSTEMS">
                                Operating Systems
                            </option>

                            <option value="COMPUTER_NETWORKS">
                                Computer Networks
                            </option>

                            <option value="SPRING_BOOT">
                                Spring Boot
                            </option>

                            <option value="REACT">
                                React
                            </option>

                            <option value="HTML_CSS">
                                HTML / CSS
                            </option>

                            <option value="JAVASCRIPT">
                                JavaScript
                            </option>

                            <option value="PYTHON">
                                Python
                            </option>

                            <option value="CLOUD">
                                Cloud
                            </option>

                            <option value="HR_INTERVIEW">
                                HR Interview
                            </option>

                            <option value="OTHER">
                                Other
                            </option>

                        </select>
                    </div>

                    {/* TOPIC */}

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Topic
                        </label>

                        <input
                            value={topic}
                            onChange={(e) =>
                                setTopic(
                                    e.target.value
                                )
                            }
                            placeholder="Example: OOP Concepts"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    {/* PROGRESS */}

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Progress Percentage
                        </label>

                        <input
                            type="number"
                            min="0"
                            max="100"
                            value={progressPercentage}
                            onChange={(e) => {
                                const value =
                                    e.target.value;

                                if (value === "") {
                                    setProgressPercentage(
                                        ""
                                    );
                                    return;
                                }

                                const numberValue =
                                    Number(value);

                                if (
                                    numberValue >= 0 &&
                                    numberValue <= 100
                                ) {
                                    setProgressPercentage(
                                        numberValue
                                    );
                                }
                            }}
                            placeholder="Example: 50"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    {/* STATUS */}

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(
                                    e.target.value
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        >

                            <option value="NOT_STARTED">
                                Not Started
                            </option>

                            <option value="IN_PROGRESS">
                                In Progress
                            </option>

                            <option value="COMPLETED">
                                Completed
                            </option>

                        </select>
                    </div>

                    {/* DATE */}

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Last Studied Date
                        </label>

                        <input
                            type="date"
                            value={lastStudiedDate}
                            onChange={(e) =>
                                setLastStudiedDate(
                                    e.target.value
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    {/* NOTES */}

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Notes
                        </label>

                        <input
                            value={notes}
                            onChange={(e) =>
                                setNotes(
                                    e.target.value
                                )
                            }
                            placeholder="Optional notes"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                </div>

                <div className="mt-7 flex flex-wrap gap-3">

                    <button
                        onClick={handleSaveProgress}
                        disabled={progressLoading}
                        className="flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60"
                    >

                        {editingId ? (
                            <Pencil size={19} />
                        ) : (
                            <Plus size={19} />
                        )}

                        {progressLoading
                            ? editingId
                                ? "Updating..."
                                : "Saving..."
                            : editingId
                                ? "Update Progress"
                                : "Save Progress"}

                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={resetProgressForm}
                            className="flex items-center gap-2 rounded-xl border border-slate-700 px-7 py-3 font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                            <X size={18} />
                            Cancel Edit
                        </button>
                    )}

                </div>

            </div>

            {/* ============================= */}
            {/* SAVED PROGRESS */}
            {/* ============================= */}

            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">

                <div className="flex items-center gap-3 border-b border-slate-800 p-7">

                    <BookOpen
                        size={23}
                        className="text-violet-400"
                    />

                    <h2 className="text-2xl font-bold text-white">
                        Saved Study Progress
                    </h2>

                </div>

                {progressList.length === 0 ? (
                    <div className="p-12 text-center">

                        <BookOpen
                            size={42}
                            className="mx-auto text-slate-600"
                        />

                        <p className="mt-4 text-slate-400">
                            No study progress saved yet.
                        </p>

                    </div>
                ) : (
                    <div className="grid gap-4 p-6">

                        {progressList.map(
                            (item) => (
                                <div
                                    key={item.id}
                                    className={`rounded-2xl border bg-slate-950 p-5 transition ${
                                        editingId ===
                                        item.id
                                            ? "border-violet-500"
                                            : "border-slate-800"
                                    }`}
                                >

                                    <div className="flex items-start justify-between gap-5">

                                        <div>

                                            <p className="text-sm font-semibold text-violet-400">
                                                {subjectLabel(
                                                    item.subject
                                                )}
                                            </p>

                                            <h3 className="mt-1 text-xl font-bold text-white">
                                                {item.topic}
                                            </h3>

                                            <p className="mt-2 text-sm text-slate-400">
                                                Status:{" "}
                                                {statusLabel(
                                                    item.status
                                                )}
                                            </p>

                                            {item.lastStudiedDate && (
                                                <p className="mt-1 text-sm text-slate-400">
                                                    Last studied:{" "}
                                                    {
                                                        item.lastStudiedDate
                                                    }
                                                </p>
                                            )}

                                            {item.notes && (
                                                <p className="mt-2 text-sm text-slate-300">
                                                    {
                                                        item.notes
                                                    }
                                                </p>
                                            )}

                                        </div>

                                        <div className="flex gap-2">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(
                                                        item
                                                    )
                                                }
                                                className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-300"
                                                title="Edit progress"
                                            >
                                                <Pencil
                                                    size={18}
                                                />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(
                                                        item.id
                                                    )
                                                }
                                                className="rounded-lg border border-red-900 p-2 text-red-400 transition hover:bg-red-950"
                                                title="Delete progress"
                                            >
                                                <Trash2
                                                    size={18}
                                                />
                                            </button>

                                        </div>

                                    </div>

                                    <div className="mt-5">

                                        <div className="mb-2 flex justify-between text-sm">

                                            <span className="text-slate-400">
                                                Progress
                                            </span>

                                            <span className="font-semibold text-white">
                                                {item.progressPercentage ||
                                                    0}
                                                %
                                            </span>

                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">

                                            <div
                                                className="h-full rounded-full bg-violet-600 transition-all"
                                                style={{
                                                    width: `${
                                                        item.progressPercentage ||
                                                        0
                                                    }%`,
                                                }}
                                            />

                                        </div>

                                    </div>

                                </div>
                            )
                        )}

                    </div>
                )}

            </div>

        </div>
    );
}

export default StudyPlanPage;