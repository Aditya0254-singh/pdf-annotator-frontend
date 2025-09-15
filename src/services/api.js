import axios from 'axios';
import { getToken } from './auth';
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000' });
API.interceptors.request.use(cfg => {
  const t = getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
export default API;
