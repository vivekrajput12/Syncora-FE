import axios from "axios";
import { getCookie } from "./util";
export const axiosInstance = axios.create({
    baseUrl: "http://localhost:8080",
    headers: {
        "Content-Type": "application/json",
    },
})
axiosInstance.interceptors.request.use(config => {
    const token = getCookie('authToken')
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
})