import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getTrackers = () => API.get("/api/trackers");
export const createTracker = (trackerData) => API.post("/api/trackers", trackerData);