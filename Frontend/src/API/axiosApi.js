import axios from "axios";

const BASE_URL ="http://localhost:4001/api"|| import.meta.env.VITE_API_URL
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, 
});