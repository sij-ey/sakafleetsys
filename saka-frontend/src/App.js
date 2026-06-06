import Dashboard from "./pages/Dashboard";
import Drivers from "./pages/Drivers";
import Vehicles from "./pages/Vehicles";
import Trackers from "./pages/Trackers";
import VehicleDetails from "./pages/VehicleDetails";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/trackers" element={<Trackers />} />
        <Route path="/vehicle-details" element={<VehicleDetails />} />
      </Routes>
    </>

  );
}

export default App;