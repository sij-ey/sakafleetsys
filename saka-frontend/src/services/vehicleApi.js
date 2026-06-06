import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getVehicles = () => API.get("/api/vehicles");
export const createVehicle = (vehicleData) => API.post("/api/vehicles", vehicleData);
export const getVehicleDetails = (plate_number) => API.get(`/api/vehicles/${plate_number}`);
export const getVehicleLocation = (plate_number) => API.get(`/api/vehicles/${plate_number}/location`);
export const getVehicleRoutes = (plate_number) => API.get(`/api/vehicles/${plate_number}/routes`);