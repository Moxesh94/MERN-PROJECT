import axios from 'axios';

// create axios instance with base url
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// add token to every request if it exists
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default API;
