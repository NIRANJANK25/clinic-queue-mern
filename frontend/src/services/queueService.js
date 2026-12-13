import { api } from "./api.js";

export const getQueue = (token) => api("queue", token);
export const bookSlot = (token, slot) => api("book", token, { slot });
export const callNext = (token) => api("next", token, {});
export const cancelBooking = (token) => api("cancel", token, {});
export const skipPatient = (token) => api("skip", token, {});
