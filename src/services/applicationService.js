import axios from "axios";

const API_URL = "http://localhost:8080/api/companies";

const getToken = () => localStorage.getItem("token");

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

// Get all applications
export const getApplications = async () => {
    const response = await axios.get(API_URL, config());
    return response.data;
};

// Get one application
export const getApplicationById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, config());
    return response.data;
};

// Add application
export const addApplication = async (application) => {
    const response = await axios.post(API_URL, application, config());
    return response.data;
};

// Update application
export const updateApplication = async (id, application) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        application,
        config()
    );

    return response.data;
};

// Delete application
export const deleteApplication = async (id) => {
    await axios.delete(`${API_URL}/${id}`, config());
};

// Dashboard statistics
export const getApplicationDashboard = async () => {
    const response = await axios.get(
        `${API_URL}/dashboard`,
        config()
    );

    return response.data;
};