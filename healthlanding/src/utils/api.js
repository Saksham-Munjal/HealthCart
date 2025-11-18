import axios from 'axios';
import { toast } from 'react-toastify';

  
const api = axios.create({
  baseURL: 'http://localhost:8080/api',  
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,  
});

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    const message = error.response?.data?.message || 'Something went wrong!';
    toast.error(`⚠️ ${message}`, {
      position: 'top-center',
      autoClose: 1000,
      style: {
        backgroundColor: '#dc2626', 
        color: '#fff',
        fontWeight: '600',
      },
    });
    return Promise.reject(error);
  }
);



export default api;
