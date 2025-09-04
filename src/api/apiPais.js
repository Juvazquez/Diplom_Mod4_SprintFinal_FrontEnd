// apiPais.js
import api from "./apiConfig";

// CRUD países
export const getPaises = () => api.get("/paises");
export const getPais = (id) => api.get(`/paises/${id}`);
export const getPaisPorNombre = (nombre) => api.get(`/paises/nombre/${nombre}`);
export const createPais = (data) => api.post("/paises/agregar", data);
export const updatePais = (id, data) => api.put(`/paises/editar/${id}`, data);
export const deletePais = (id) => api.delete(`/paises/eliminar/${id}`);

export default api;

