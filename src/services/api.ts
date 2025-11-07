import axios from "axios";

// ✅ IP + Porta do seu servidor Node
const API_URL = "http://192.168.1.220:3333";

const api = axios.create({
    baseURL: API_URL,
});

export default api;
