import axios from 'axios';
import { API_TIMEOUT_MS } from '../utils/constants';

// One shared Axios instance, so every request uses the same base URL and settings.
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: API_TIMEOUT_MS,
});

export default axiosClient;
