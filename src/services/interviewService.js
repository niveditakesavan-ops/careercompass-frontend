import axios from "axios";

const API_URL = "http://localhost:8080/api/interviews";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
    },
});

export const getInterviews = async () => {
    const response = await axios.get(API_URL, config());
    return response.data;
};

export const getInterviewById = async (id) => {
    const response = await axios.get(
        `${API_URL}/${id}`,
        config()
    );

    return response.data;
};

export const addInterview = async (interview) => {
    const response = await axios.post(
        API_URL,
        interview,
        config()
    );

    return response.data;
};

export const updateInterview = async (
    id,
    interview
) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        interview,
        config()
    );

    return response.data;
};

export const deleteInterview = async (id) => {
    await axios.delete(
        `${API_URL}/${id}`,
        config()
    );
};