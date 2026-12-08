import { useState } from "react";
import {
    BrainCircuit,
    Download,
    FileText,
    LoaderCircle,
    Sparkles,
    Trash2,
    UploadCloud,
} from "lucide-react";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";

import {
    analyzeResume,
    deleteResume,
    downloadResume,
    extractResumeText,
    improveResume,
    uploadResume,
} from "../../services/resumeService";

function ResumePage() {
    const [selectedFile, setSelectedFile] = useState(null);

    const [uploading, setUploading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [improving, setImproving] = useState(false);
    const [extracting, setExtracting] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [analysisResult, setAnalysisResult] = useState("");
    const [improvementResult, setImprovementResult] = useState("");
    const [resumeText, setResumeText] = useState("");

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        if (file.type !== "application/pdf") {
            toast.error("Please select a PDF resume");
            return;
        }

        setSelectedFile(file);
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            toast.error("Please select a resume first");
            return;
        }

        try {
            setUploading(true);

            await uploadResume(selectedFile);

            toast.success("Resume uploaded successfully");

            setAnalysisResult("");
            setImprovementResult("");
            setResumeText("");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to upload resume"
            );
        } finally {
            setUploading(false);
        }
    };

    const handleAnalyze = async () => {
        try {
            setAnalyzing(true);

            const result = await analyzeResume();

            setAnalysisResult(result);

            toast.success("Resume analysis completed");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to analyze resume"
            );
        } finally {
            setAnalyzing(false);
        }
    };

    const handleImprove = async () => {
        try {
            setImproving(true);

            const result = await improveResume();

            setImprovementResult(result);

            toast.success(
                "Resume improvement suggestions generated"
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to improve resume"
            );
        } finally {
            setImproving(false);
        }
    };

    const handleExtractText = async () => {
        try {
            setExtracting(true);

            const result = await extractResumeText();

            setResumeText(result);

            toast.success("Resume text extracted");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to extract resume text"
            );
        } finally {
            setExtracting(false);
        }
    };

    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete your uploaded resume?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeleting(true);

            await deleteResume();

            setSelectedFile(null);
            setAnalysisResult("");
            setImprovementResult("");
            setResumeText("");

            toast.success("Resume deleted successfully");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to delete resume"
            );
        } finally {
            setDeleting(false);
        }
    };

    const renderResult = (content) => {
        if (!content) {
            return null;
        }

        return (
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-300">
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
                            <h3 className="mb-3 mt-5 text-xl font-semibold text-violet-300">
                                {children}
                            </h3>
                        ),

                        p: ({ children }) => (
                            <p className="mb-4 leading-7 text-slate-300">
                                {children}
                            </p>
                        ),

                        strong: ({ children }) => (
                            <strong className="font-semibold text-white">
                                {children}
                            </strong>
                        ),

                        ul: ({ children }) => (
                            <ul className="mb-5 ml-6 list-disc space-y-2 text-slate-300">
                                {children}
                            </ul>
                        ),

                        ol: ({ children }) => (
                            <ol className="mb-5 ml-6 list-decimal space-y-2 text-slate-300">
                                {children}
                            </ol>
                        ),

                        li: ({ children }) => (
                            <li className="leading-7">
                                {children}
                            </li>
                        ),

                        hr: () => (
                            <hr className="my-6 border-slate-800" />
                        ),

                        code: ({ children }) => (
                            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-violet-300">
                                {children}
                            </code>
                        ),
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-slate-950 px-8 py-8 text-white">
            <div className="mx-auto max-w-7xl">

                <div>
                    <p className="text-sm font-medium text-violet-400">
                        AI Resume Assistant
                    </p>

                    <h1 className="mt-1 text-3xl font-bold">
                        Resume AI
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Upload your resume and get AI-powered analysis,
                        improvement suggestions and ATS-focused feedback.
                    </p>
                </div>

                <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                            <UploadCloud size={24} />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold">
                                Upload Resume
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Upload a PDF resume to begin your AI analysis.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950 p-6">
                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-violet-600 file:px-4 file:py-2 file:font-medium file:text-white hover:file:bg-violet-700"
                        />

                        {selectedFile && (
                            <div className="mt-4 flex items-center gap-3 rounded-lg bg-slate-900 p-3">
                                <FileText
                                    size={20}
                                    className="text-violet-400"
                                />

                                <div>
                                    <p className="font-medium">
                                        {selectedFile.name}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {(selectedFile.size / 1024).toFixed(1)} KB
                                    </p>
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={handleUpload}
                            disabled={uploading}
                            className="mt-5 flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {uploading ? (
                                <>
                                    <LoaderCircle
                                        size={18}
                                        className="animate-spin"
                                    />
                                    Uploading...
                                </>
                            ) : (
                                <>
                                    <UploadCloud size={18} />
                                    Upload Resume
                                </>
                            )}
                        </button>
                    </div>
                </section>

                <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

                    <button
                        type="button"
                        onClick={handleAnalyze}
                        disabled={analyzing}
                        className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-violet-500/50 hover:bg-slate-900/80 disabled:opacity-50"
                    >
                        <BrainCircuit
                            size={28}
                            className="text-violet-400"
                        />

                        <h3 className="mt-4 font-semibold">
                            Analyze Resume
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Get score, strengths, weaknesses, missing skills
                            and interview readiness.
                        </p>

                        {analyzing && (
                            <p className="mt-3 text-sm text-violet-300">
                                Analyzing...
                            </p>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={handleImprove}
                        disabled={improving}
                        className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-violet-500/50 hover:bg-slate-900/80 disabled:opacity-50"
                    >
                        <Sparkles
                            size={28}
                            className="text-violet-400"
                        />

                        <h3 className="mt-4 font-semibold">
                            Improve Resume
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Get rewritten sections, stronger action verbs and
                            ATS improvement suggestions.
                        </p>

                        {improving && (
                            <p className="mt-3 text-sm text-violet-300">
                                Generating...
                            </p>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={handleExtractText}
                        disabled={extracting}
                        className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-violet-500/50 hover:bg-slate-900/80 disabled:opacity-50"
                    >
                        <FileText
                            size={28}
                            className="text-violet-400"
                        />

                        <h3 className="mt-4 font-semibold">
                            View Resume Text
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Check the text extracted from your uploaded PDF.
                        </p>

                        {extracting && (
                            <p className="mt-3 text-sm text-violet-300">
                                Extracting...
                            </p>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={downloadResume}
                        className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-violet-500/50 hover:bg-slate-900/80"
                    >
                        <Download
                            size={28}
                            className="text-violet-400"
                        />

                        <h3 className="mt-4 font-semibold">
                            Download Resume
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Download your currently uploaded resume.
                        </p>
                    </button>

                </section>

                {analysisResult && (
                    <section className="mt-8">
                        <div className="mb-4 flex items-center gap-3">
                            <BrainCircuit
                                size={24}
                                className="text-violet-400"
                            />

                            <h2 className="text-2xl font-semibold">
                                Resume Analysis
                            </h2>
                        </div>

                        {renderResult(analysisResult)}
                    </section>
                )}

                {improvementResult && (
                    <section className="mt-8">
                        <div className="mb-4 flex items-center gap-3">
                            <Sparkles
                                size={24}
                                className="text-violet-400"
                            />

                            <h2 className="text-2xl font-semibold">
                                Resume Improvements
                            </h2>
                        </div>

                        {renderResult(improvementResult)}
                    </section>
                )}

                {resumeText && (
                    <section className="mt-8">
                        <div className="mb-4 flex items-center gap-3">
                            <FileText
                                size={24}
                                className="text-violet-400"
                            />

                            <h2 className="text-2xl font-semibold">
                                Extracted Resume Text
                            </h2>
                        </div>

                        <div className="whitespace-pre-wrap rounded-2xl border border-slate-800 bg-slate-950 p-6 leading-7 text-slate-300">
                            {resumeText}
                        </div>
                    </section>
                )}

                <section className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-semibold text-red-300">
                                Delete Resume
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Remove the uploaded resume from CareerCompass.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={deleting}
                            className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 px-5 py-3 font-medium text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
                        >
                            {deleting ? (
                                <>
                                    <LoaderCircle
                                        size={18}
                                        className="animate-spin"
                                    />
                                    Deleting...
                                </>
                            ) : (
                                <>
                                    <Trash2 size={18} />
                                    Delete Resume
                                </>
                            )}
                        </button>
                    </div>
                </section>

            </div>
        </div>
    );
}

export default ResumePage;