import axios from "axios";

const API_URL = "http://localhost:8080/api/mock-interview";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
    },
});

export const startMockInterview = async (request) => {
    const response = await axios.post(
        `${API_URL}/start`,
        request,
        config()
    );

    return response.data;
};

export const submitMockAnswer = async (request) => {
    const response = await axios.post(
        `${API_URL}/answer`,
        request,
        config()
    );

    return response.data;
};