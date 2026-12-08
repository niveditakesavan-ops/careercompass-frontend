const API_URL =
    "http://localhost:8080/api/profile";

const getToken = () =>
    localStorage.getItem("token");

export const getProfile = async () => {
    const response = await fetch(API_URL, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });

    if (!response.ok) {
        throw new Error(
            "Failed to fetch profile"
        );
    }

    return response.json();
};

export const updateProfile = async (profileData) => {
    const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(profileData),
    });

    if (!response.ok) {
        const errorText =
            await response.text();

        throw new Error(
            errorText ||
            "Failed to update profile"
        );
    }

    return response.json();
};