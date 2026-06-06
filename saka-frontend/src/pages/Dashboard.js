import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import SpeedChart from "../components/SpeedChart";
import MapView from "../components/MapView";

import { getLatestLocation } from "../services/api";

const Dashboard = () => {

  const [location, setLocation] = useState(null);

  const [vehicles] = useState([
    "KDA123A",
    "KBB456B",
    "KDB456B",
    "KDC789C",
    "KDD321D",
  ]);

  const [selectedVehicle, setSelectedVehicle] = useState("KBB456B");
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchLocation = async (plate_number = selectedVehicle) => {
    try {

      const res = await getLatestLocation(plate_number);

      console.log(res.data);

      setLocation(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {

    fetchLocation(selectedVehicle);

    // refresh every 5 seconds
    const interval = setInterval(() => {
      fetchLocation(selectedVehicle);
    }, 5000);

    return () => clearInterval(interval);

  }, [selectedVehicle]);

  if (!location) {
    return <div className="text-white p-10">Loading...</div>;
  }

  return (
    <div className="
      min-h-screen
      flex
      bg-gradient-to-br
      from-gray-900
      via-black
      to-gray-800
    ">

      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">

        <Navbar />

        {/* Stats */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-6
          mb-6
        ">

          <div className="relative">
          <div
            onClick={() => setShowDropdown(!showDropdown)}
            className="
              bg-gray-800
              rounded-xl
              p-5
              cursor-pointer
              hover:bg-gray-700
              transition
              border
              border-gray-700
            "
          >
            <p className="text-gray-400 text-sm">Vehicle</p>

            <div className="flex justify-between items-center mt-2">
              <h2 className="text-white text-2xl font-bold">
                {location.plate_number}
              </h2>

              <span className="text-gray-400">
                {showDropdown ? "▲" : "▼"}
              </span>
            </div>
          </div>

          {showDropdown && (
            <div
              className="
                absolute
                top-full
                left-0
                mt-2
                w-full
                bg-gray-800
                border
                border-gray-700
                rounded-xl
                shadow-xl
                z-50
              "
            >
              {vehicles.map((vehicle) => (
                <button
                  key={vehicle}
                  onClick={() => {
                    setSelectedVehicle(vehicle);
                    setShowDropdown(false);
                  }}
                  className="
                    w-full
                    text-left
                    px-4
                    py-3
                    text-white
                    hover:bg-gray-700
                    transition
                  "
                >
                  {vehicle}
                </button>
              ))}
            </div>
          )}
        </div>

          <StatsCard
            title="Speed"
            value={`${location.speed} km/h`}
          />

          <StatsCard
          title="Status"
          value={location.status === "overspeeding" ? "🚨 Overspeeding" : location.status === "parked" ? "🅿️ Parked" : "🟢 Active"}          
          />
          
        </div>

        {/* Map + Chart */}
        <div className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
        ">

          <MapView location={location} />

          <SpeedChart />

        </div>

      </div>
    </div>
  );
};

export default Dashboard;