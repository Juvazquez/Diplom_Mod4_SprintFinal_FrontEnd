import api from "./apiConfig";

// CRUD perfiles
export const getProfiles = () => api.get("/profiles");
export const getProfile = (id) => api.get(`/profiles/${id}`);
export const createProfile = (data) => api.post("/profiles", data);
export const updateProfile = (id, data) => api.put(`/profiles/${id}`, data);
export const deleteProfile = (id) => api.delete(`/profiles/${id}`);

export default api;
