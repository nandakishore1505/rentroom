import axios from "axios";

const API = axios.create({
  baseURL: "https://rentroom-j2rm.onrender.com/api",
});

export default API;