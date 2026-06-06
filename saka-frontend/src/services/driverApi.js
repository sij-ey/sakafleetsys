import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getDrivers = () => API.get("/api/drivers");
export const createDriver = (driverData) => API.post("/api/drivers", driverData);