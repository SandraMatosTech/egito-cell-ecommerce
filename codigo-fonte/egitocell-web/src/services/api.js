import axios from 'axios';
const baseUrl = process.env.REACT_APP_API_URL;

const api = axios.create({
    baseURL: baseUrl,
    timeout: 20000,
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;