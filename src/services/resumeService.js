import axios from "axios";

const API_URL = "http://localhost:8080/api/resume";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
        "Content-Type": "multipart/form-data",
    },
});

export const uploadResume = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(
        `${API_URL}/upload`,
        formData,
        config()
    );

    return response.data;
};

export const analyzeResume = async () => {
    const response = await axios.get(
        `${API_URL}/analyze`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return response.data;
};

export const improveResume = async () => {
    const response = await axios.get(
        `${API_URL}/improve`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return response.data;
};

export const extractResumeText = async () => {
    const response = await axios.get(
        `${API_URL}/text`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return response.data;
};

export const deleteResume = async () => {
    const response = await axios.delete(
        API_URL,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return response.data;
};

export const downloadResume = () => {
    window.open(
        `${API_URL}/download`,
        "_blank"
    );
};