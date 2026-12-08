import { useState } from "react";
import {
    Link,
    useNavigate,
} from "react-router-dom";

import {
    loginUser,
} from "../../services/authService";

function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");

        if (!email.trim()) {
            setError("Please enter your email.");
            return;
        }

        if (!password) {
            setError("Please enter your password.");
            return;
        }

        try {
            setLoading(true);

            const response =
                await loginUser(
                    email.trim(),
                    password
                );

            const token =
                response?.token ||
                response?.data?.token;

            if (!token) {
                throw new Error(
                    "Login successful, but token was not returned."
                );
            }

            localStorage.setItem(
                "token",
                token
            );

            navigate("/dashboard");

        } catch (err) {
            console.error(err);

            setError(
                err?.message ||
                "Login failed. Please check your email and password."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">

            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

                <div className="mb-8 text-center">

                    <h1 className="text-3xl font-bold text-violet-400">
                        CareerCompass
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Placement Preparation Platform
                    </p>

                </div>

                <div className="mb-7">

                    <h2 className="text-2xl font-bold text-white">
                        Welcome Back
                    </h2>

                    <p className="mt-2 text-sm text-slate-400">
                        Login to continue your placement preparation.
                    </p>

                </div>

                {error && (
                    <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                        {error}
                    </div>
                )}

                <form
                    onSubmit={handleLogin}
                    className="space-y-5"
                >

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(
                                    e.target.value
                                )
                            }
                            placeholder="Enter your email"
                            autoComplete="email"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(
                                    e.target.value
                                )
                            }
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading
                            ? "Logging in..."
                            : "Login"}
                    </button>

                </form>

                <div className="mt-6 border-t border-slate-800 pt-6">

                    <p className="text-center text-sm text-slate-400">
                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="font-semibold text-violet-400 transition hover:text-violet-300"
                        >
                            Register
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default LoginPage;