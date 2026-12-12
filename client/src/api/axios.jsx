import axios from "axios";

export const axiosInstanse = axios.create({
 baseURL: "https://online-magazin-production-87b017d8.up.railway.app/api/v1",
  headers: { "Content-Type": "application/json" },
});
