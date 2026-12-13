import { api } from "./api.js";

export const login = (body) => api("login", null, body);
export const register = (body) => api("register", null, body);
