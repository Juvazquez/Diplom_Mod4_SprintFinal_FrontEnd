import api from "./apiConfig";

export const loginUser = (credentials) => api.post("/auth/login", credentials);
export const registerUser = (newUserData) => api.post("/auth/register", newUserData);

