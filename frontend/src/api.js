import axios from "axios";

export const api = axios.create({
  baseURL: "http://BACKEND_PUBLIC_IP:8000"
});
