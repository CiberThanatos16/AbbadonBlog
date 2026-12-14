import axios from 'axios';

//Local host de desarrollo 
const client = axios.create({
    baseURL: "http://localhost:3000/api"
});

client.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

client.interceptors.response.use(
    (res) => res,
    (err) => {
        // Solo si ya había sesión: un 401 en el login no debe redirigir
        if (err.response?.status === 401 && localStorage.getItem("token")) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(err);
    }
);

export default client;