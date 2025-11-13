import axios from "axios";
const API_BASE = "https://jsonplaceholder.typicode.com"
export const fetchUsers = ()=> axios.get(`${API_BASE}/users`);
export const fetchUser = (id) => axios.get(`${API_BASE}/users/${id}`);
export const createUser = (data) => axios.post(`${API_BASE}/users`, data);
export const modifyUser = (id, data) => axios.put(`${API_BASE}/users/${id}`, data);
export const removeUser = (id) => axios.delete(`${API_BASE}/users/${id}`);