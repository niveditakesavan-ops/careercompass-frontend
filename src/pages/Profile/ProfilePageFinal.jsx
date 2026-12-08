import { useEffect, useState } from "react";
import {
    getProfile,
    updateProfile,
} from "../../services/profileService.js";

function ProfilePage() {
    const [profile, setProfile] = useState(null);

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [collegeName, setCollegeName] = useState("");
    const [branch, setBranch] = useState("");
    const [graduationYear, setGraduationYear] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getProfile();

                const user = response?.data ?? response;

                setProfile(user);

                setFullName(user?.fullName ?? "");
                setPhone(user?.phone ?? "");
                setCollegeName(user?.collegeName ?? "");
                setBranch(user?.branch ?? "");
                setGraduationYear(
                    user?.graduationYear?.toString() ?? ""
                );
            } catch (err) {
                console.error(err);

                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        void loadProfile();
    }, []);

    const handleSaveProfile = async () => {
        if (!fullName.trim()) {
            alert("Please enter your full name.");
            return;
        }

        try {
            setSaving(true);

            const payload = {
                fullName: fullName.trim(),
                phone: phone.trim(),
                collegeName: collegeName.trim(),
                branch: branch.trim(),
                graduationYear:
                    graduationYear === ""
                        ? null
                        : Number(graduationYear),
            };

            const response = await updateProfile(payload);

            const updatedUser =
                response?.data ?? response;

            setProfile(updatedUser);

            setFullName(updatedUser?.fullName ?? "");
            setPhone(updatedUser?.phone ?? "");
            setCollegeName(
                updatedUser?.collegeName ?? ""
            );
            setBranch(updatedUser?.branch ?? "");
            setGraduationYear(
                updatedUser?.graduationYear?.toString() ?? ""
            );

            alert("Profile updated successfully!");
        } catch (err) {
            console.error(err);

            alert(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="p-10 text-white">
                Loading profile...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-10 text-red-400">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-8">

            <div>
                <p className="text-sm font-medium text-violet-400">
                    Account
                </p>

                <h1 className="mt-1 text-4xl font-bold text-white">
                    Profile
                </h1>

                <p className="mt-2 text-slate-400">
                    Manage your personal and academic information.
                </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

                <div className="grid gap-6 md:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Full Name
                        </label>

                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) =>
                                setFullName(e.target.value)
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Email
                        </label>

                        <input
                            type="email"
                            value={profile?.email ?? ""}
                            disabled
                            className="w-full cursor-not-allowed rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Phone
                        </label>

                        <input
                            type="text"
                            value={phone}
                            onChange={(e) =>
                                setPhone(e.target.value)
                            }
                            placeholder="Enter phone number"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Role
                        </label>

                        <input
                            type="text"
                            value={profile?.role ?? ""}
                            disabled
                            className="w-full cursor-not-allowed rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            College Name
                        </label>

                        <input
                            type="text"
                            value={collegeName}
                            onChange={(e) =>
                                setCollegeName(e.target.value)
                            }
                            placeholder="Enter college name"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Branch
                        </label>

                        <input
                            type="text"
                            value={branch}
                            onChange={(e) =>
                                setBranch(e.target.value)
                            }
                            placeholder="Example: CSE"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Graduation Year
                        </label>

                        <input
                            type="number"
                            value={graduationYear}
                            onChange={(e) =>
                                setGraduationYear(e.target.value)
                            }
                            placeholder="2027"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                        />
                    </div>

                </div>

                <button
                    type="button"
                    onClick={handleSaveProfile}
                    disabled={saving}
                    className="mt-8 rounded-xl bg-violet-600 px-8 py-3 font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
                >
                    {saving
                        ? "Saving..."
                        : "Save Profile"}
                </button>

            </div>

        </div>
    );
}

export default ProfilePage;