import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000" });

export const getEmployees = () => api.get("/employees");
export const addEmployee = (data) => api.post("/employees", data);
export const updateEmployee = (id, data) => api.put("/employees/" + id, data);
export const deleteEmployee = (id) => api.delete("/employees/" + id);

export const getTasks = () => api.get("/tasks");
export const addTask = (data) => api.post("/tasks", data);
export const updateTask = (id, data) => api.put("/tasks/" + id, data);
export const deleteTask = (id) => api.delete("/tasks/" + id);

export default api;
