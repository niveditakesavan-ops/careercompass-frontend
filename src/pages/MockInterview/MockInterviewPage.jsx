import { useState } from "react";
import {
    BrainCircuit,
    CheckCircle2,
    LoaderCircle,
    Play,
    Send,
    Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
    startMockInterview,
    submitMockAnswer,
} from "../../services/mockInterviewService";

function MockInterviewPage() {
    const [topic, setTopic] = useState("Java Full Stack");
    const [difficulty, setDifficulty] = useState("Intermediate");
    const [totalQuestions, setTotalQuestions] = useState(5);

    const [interviewStarted, setInterviewStarted] = useState(false);
    const [interviewCompleted, setInterviewCompleted] = useState(false);

    const [questionNumber, setQuestionNumber] = useState(1);
    const [currentQuestion, setCurrentQuestion] = useState("");
    const [currentDifficulty, setCurrentDifficulty] =
        useState("Intermediate");

    const [answer, setAnswer] = useState("");

    const [score, setScore] = useState(null);
    const [feedback, setFeedback] = useState("");
    const [strengths, setStrengths] = useState("");
    const [improvements, setImprovements] = useState("");
    const [idealAnswer, setIdealAnswer] = useState("");

    const [starting, setStarting] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const clearFeedback = () => {
        setScore(null);
        setFeedback("");
        setStrengths("");
        setImprovements("");
        setIdealAnswer("");
    };

    const handleStartInterview = async () => {
        if (!topic.trim()) {
            toast.error("Please enter an interview topic");
            return;
        }

        try {
            setStarting(true);

            clearFeedback();

            const response = await startMockInterview({
                topic: topic.trim(),
                numberOfQuestions: totalQuestions,
                startingDifficulty: difficulty,
            });

            if (!response?.nextQuestion) {
                throw new Error(
                    "The backend did not return the first interview question"
                );
            }

            setCurrentQuestion(response.nextQuestion);

            setCurrentDifficulty(
                response.nextDifficulty || difficulty
            );

            setQuestionNumber(1);
            setAnswer("");

            setInterviewStarted(true);
            setInterviewCompleted(false);

            toast.success("Mock interview started");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to start mock interview"
            );
        } finally {
            setStarting(false);
        }
    };

    const handleSubmitAnswer = async () => {
        if (!answer.trim()) {
            toast.error("Please enter your answer");
            return;
        }

        try {
            setSubmitting(true);

            const response = await submitMockAnswer({
                topic: topic.trim(),
                question: currentQuestion,
                answer: answer.trim(),
                currentDifficulty,
                questionNumber,
                totalQuestions,
            });

            setScore(response.score);
            setFeedback(response.feedback || "");
            setStrengths(response.strengths || "");
            setImprovements(response.improvements || "");
            setIdealAnswer(response.idealAnswer || "");

            setCurrentDifficulty(
                response.nextDifficulty || currentDifficulty
            );

            if (response.interviewCompleted) {
                setInterviewCompleted(true);

                toast.success("Mock interview completed");
            } else {
                setCurrentQuestion(
                    response.nextQuestion || ""
                );

                setQuestionNumber(
                    (current) => current + 1
                );

                setAnswer("");

                toast.success("Answer evaluated");
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Unable to evaluate answer"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleNewInterview = () => {
        setInterviewStarted(false);
        setInterviewCompleted(false);

        setQuestionNumber(1);
        setCurrentQuestion("");

        setCurrentDifficulty(difficulty);

        setAnswer("");

        clearFeedback();
    };

    const MarkdownContent = ({ content }) => {
        if (!content) {
            return null;
        }

        return (
            <div className="mt-3 text-slate-300">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        h1: ({ children }) => (
                            <h1 className="mb-3 mt-5 text-2xl font-bold text-white">
                                {children}
                            </h1>
                        ),

                        h2: ({ children }) => (
                            <h2 className="mb-3 mt-5 text-xl font-bold text-white">
                                {children}
                            </h2>
                        ),

                        h3: ({ children }) => (
                            <h3 className="mb-2 mt-4 text-lg font-semibold text-violet-300">
                                {children}
                            </h3>
                        ),

                        p: ({ children }) => (
                            <p className="mb-3 leading-7 text-slate-300">
                                {children}
                            </p>
                        ),

                        strong: ({ children }) => (
                            <strong className="font-semibold text-white">
                                {children}
                            </strong>
                        ),

                        ul: ({ children }) => (
                            <ul className="mb-4 ml-6 list-disc space-y-2">
                                {children}
                            </ul>
                        ),

                        ol: ({ children }) => (
                            <ol className="mb-4 ml-6 list-decimal space-y-2">
                                {children}
                            </ol>
                        ),

                        li: ({ children }) => (
                            <li className="leading-7 text-slate-300">
                                {children}
                            </li>
                        ),

                        hr: () => (
                            <hr className="my-5 border-slate-700" />
                        ),

                        code: ({
                                   inline,
                                   children,
                               }) => {
                            if (inline) {
                                return (
                                    <code className="rounded bg-slate-800 px-1.5 py-0.5 text-violet-300">
                                        {children}
                                    </code>
                                );
                            }

                            return (
                                <code className="block overflow-x-auto whitespace-pre rounded-xl bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-200">
                                    {children}
                                </code>
                            );
                        },

                        pre: ({ children }) => (
                            <pre className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                                {children}
                            </pre>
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
            <div className="mx-auto max-w-6xl">

                <div>
                    <p className="text-sm font-medium text-violet-400">
                        AI Interview Practice
                    </p>

                    <h1 className="mt-1 text-3xl font-bold">
                        Mock Interview
                    </h1>

                    <p className="mt-2 max-w-3xl text-slate-400">
                        Practice an adaptive AI interview and get
                        immediate feedback on every answer.
                    </p>
                </div>

                {!interviewStarted ? (
                    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-7">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                                <BrainCircuit size={26} />
                            </div>

                            <div>
                                <h2 className="text-xl font-semibold">
                                    Interview Setup
                                </h2>

                                <p className="mt-1 text-sm text-slate-400">
                                    Configure your mock interview before
                                    starting.
                                </p>
                            </div>

                        </div>

                        <div className="mt-7 grid gap-5 md:grid-cols-2">

                            <div className="md:col-span-2">

                                <label className="mb-2 block text-sm font-medium text-slate-300">
                                    Interview Topic
                                </label>

                                <input
                                    type="text"
                                    value={topic}
                                    onChange={(event) =>
                                        setTopic(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Example: Java Full Stack"
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                                />

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-300">
                                    Starting Difficulty
                                </label>

                                <select
                                    value={difficulty}
                                    onChange={(event) =>
                                        setDifficulty(
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                                >
                                    <option value="Easy">
                                        Easy
                                    </option>

                                    <option value="Intermediate">
                                        Intermediate
                                    </option>

                                    <option value="Hard">
                                        Hard
                                    </option>
                                </select>

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-300">
                                    Number of Questions
                                </label>

                                <select
                                    value={totalQuestions}
                                    onChange={(event) =>
                                        setTotalQuestions(
                                            Number(
                                                event.target.value
                                            )
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                                >
                                    <option value={5}>
                                        5 Questions
                                    </option>

                                    <option value={10}>
                                        10 Questions
                                    </option>

                                    <option value={15}>
                                        15 Questions
                                    </option>
                                </select>

                            </div>

                        </div>

                        <div className="mt-6 rounded-xl border border-violet-500/20 bg-violet-500/5 p-5">

                            <div className="flex items-start gap-3">

                                <Sparkles
                                    size={21}
                                    className="mt-0.5 shrink-0 text-violet-400"
                                />

                                <div>
                                    <h3 className="font-semibold">
                                        Adaptive Difficulty
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-slate-400">
                                        CareerCompass will adjust the next
                                        question difficulty based on how
                                        well you answer each question.
                                    </p>
                                </div>

                            </div>

                        </div>

                        <button
                            type="button"
                            onClick={handleStartInterview}
                            disabled={starting}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {starting ? (
                                <>
                                    <LoaderCircle
                                        size={20}
                                        className="animate-spin"
                                    />

                                    Starting Interview...
                                </>
                            ) : (
                                <>
                                    <Play size={20} />
                                    Start AI Mock Interview
                                </>
                            )}

                        </button>

                    </section>
                ) : (
                    <section className="mt-8">

                        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:flex-row sm:items-center sm:justify-between">

                            <div>

                                <p className="text-sm text-slate-400">
                                    Interview Topic
                                </p>

                                <h2 className="mt-1 font-semibold">
                                    {topic}
                                </h2>

                            </div>

                            <div className="flex flex-wrap gap-2 text-sm">

                                <span className="rounded-full bg-violet-500/10 px-3 py-1 text-violet-300">
                                    Question {questionNumber} /{" "}
                                    {totalQuestions}
                                </span>

                                <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
                                    {currentDifficulty}
                                </span>

                            </div>

                        </div>

                        {!interviewCompleted && (
                            <>
                                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

                                    <p className="text-sm font-medium text-violet-400">
                                        Interview Question
                                    </p>

                                    <h2 className="mt-3 text-2xl font-semibold leading-9">
                                        {currentQuestion}
                                    </h2>

                                </div>

                                <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-7">

                                    <label className="mb-3 block font-medium text-slate-300">
                                        Your Answer
                                    </label>

                                    <textarea
                                        rows="8"
                                        value={answer}
                                        onChange={(event) =>
                                            setAnswer(
                                                event.target.value
                                            )
                                        }
                                        placeholder="Type your interview answer here..."
                                        className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-4 leading-7 text-white outline-none transition focus:border-violet-500"
                                    />

                                    <button
                                        type="button"
                                        onClick={handleSubmitAnswer}
                                        disabled={submitting}
                                        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >

                                        {submitting ? (
                                            <>
                                                <LoaderCircle
                                                    size={19}
                                                    className="animate-spin"
                                                />

                                                Evaluating...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={19} />
                                                Submit Answer
                                            </>
                                        )}

                                    </button>

                                </div>
                            </>
                        )}

                        {score !== null && (
                            <div className="mt-6 grid gap-5 lg:grid-cols-2">

                                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                                    <p className="text-sm text-slate-400">
                                        Answer Score
                                    </p>

                                    <div className="mt-2 flex items-end gap-2">

                                        <span className="text-4xl font-bold text-violet-400">
                                            {score}
                                        </span>

                                        <span className="pb-1 text-slate-500">
                                            / 10
                                        </span>

                                    </div>

                                    {feedback && (
                                        <>
                                            <h3 className="mt-6 font-semibold">
                                                Feedback
                                            </h3>

                                            <MarkdownContent
                                                content={feedback}
                                            />
                                        </>
                                    )}

                                </div>

                                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">

                                    <h3 className="flex items-center gap-2 font-semibold text-emerald-300">
                                        <CheckCircle2 size={19} />
                                        Strengths
                                    </h3>

                                    <MarkdownContent
                                        content={
                                            strengths ||
                                            "No strengths returned."
                                        }
                                    />

                                </div>

                                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">

                                    <h3 className="font-semibold text-amber-300">
                                        Improvements
                                    </h3>

                                    <MarkdownContent
                                        content={
                                            improvements ||
                                            "No improvement suggestions returned."
                                        }
                                    />

                                </div>

                                <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">

                                    <h3 className="font-semibold text-violet-300">
                                        Ideal Answer
                                    </h3>

                                    <MarkdownContent
                                        content={
                                            idealAnswer ||
                                            "No ideal answer returned."
                                        }
                                    />

                                </div>

                            </div>
                        )}

                        {interviewCompleted && (
                            <div className="mt-6 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-8 text-center">

                                <CheckCircle2
                                    size={46}
                                    className="mx-auto text-violet-400"
                                />

                                <h2 className="mt-4 text-2xl font-bold">
                                    Interview Completed
                                </h2>

                                <p className="mx-auto mt-2 max-w-xl text-slate-400">
                                    You completed all{" "}
                                    {totalQuestions} questions.
                                    Review the final answer feedback above
                                    and start another interview whenever
                                    you're ready.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleNewInterview}
                                    className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-700"
                                >
                                    Start New Interview
                                </button>

                            </div>
                        )}

                    </section>
                )}

            </div>
        </div>
    );
}

export default MockInterviewPage;