import axios from 'axios';
import { getAuth } from 'firebase/auth';

const API_BASE_URL = "https://capstone-api-sable.vercel.app/";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach the signed-in user's ID token to every request. Firebase caches the
// token and refreshes it before it expires, so this is cheap and never stale.
api.interceptors.request.use(
  async (config) => {
    const user = getAuth().currentUser;
    if (user) {
      config.headers.Authorization = `Bearer ${await user.getIdToken()}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
