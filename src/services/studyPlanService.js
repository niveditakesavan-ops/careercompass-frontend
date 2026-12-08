import axios from "axios";

const API_URL =
    "http://localhost:8080/api/study-plan";

const getToken = () =>
    localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
    },
});

export const generateStudyPlan = async (
    request
) => {

    const response = await axios.post(
        `${API_URL}/generate`,
        request,
        config()
    );

    return response.data;
};