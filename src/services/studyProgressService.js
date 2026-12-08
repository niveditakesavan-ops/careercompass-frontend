import axios from "axios";

const API_URL =
    "http://localhost:8080/api/study-progress";

const getToken = () =>
    localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
    },
});

export const getStudyProgress = async () => {
    const response = await axios.get(
        API_URL,
        config()
    );

    return response.data;
};

export const getStudyProgressById = async (id) => {
    const response = await axios.get(
        `${API_URL}/${id}`,
        config()
    );

    return response.data;
};

export const createStudyProgress = async (progress) => {
    const response = await axios.post(
        API_URL,
        progress,
        config()
    );

    return response.data;
};

export const updateStudyProgress = async (
    id,
    progress
) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        progress,
        config()
    );

    return response.data;
};

export const deleteStudyProgress = async (id) => {
    await axios.delete(
        `${API_URL}/${id}`,
        config()
    );
};