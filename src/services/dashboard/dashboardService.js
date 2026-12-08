import axios from "axios";

const API_URL = "http://localhost:8080/api/dashboard";

export const getDashboardData = async () => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.get(API_URL, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return response.data;

    } catch (error) {

        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            "Unable to load dashboard.";

        throw new Error(message);
    }
};