import axios from "axios";

const API = axios.create({
  baseURL:
    "https://task-manager-rbac-8xei.onrender.com/api",
});

export default API;