import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000', // fallback for local dev
  // withCredentials: false, // use if you need cookies
     timeout: 5000,
});

export default API;
