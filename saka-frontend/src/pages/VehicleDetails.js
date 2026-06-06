import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getVehicleDetails } from "../services/vehicleApi";

export default function VehicleDetails() {
  const { plate_number: urlPlate } = useParams();

  const [searchPlate, setSearchPlate] = useState(urlPlate || "");
  const [vehicle, setVehicle] = useState(null);
  const [tracking, setTracking] = useState(null);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchVehicleDetails = async (plate_number) => {
    if (!plate_number) return;

    setLoading(true);

    try {
      const res = await getVehicleDetails(plate_number);

      setVehicle(res.data.vehicle || null);
      setTracking(res.data.tracking || null);
      setRoutes(Array.isArray(res.data.routes) ? res.data.routes : []);
    } catch (err) {
      console.error("Error fetching vehicle details:", err);

      setVehicle(null);
      setTracking(null);
      setRoutes([]);
    } finally {
      setLoading(false);
    }
  };

  // Load from URL on first render
  useEffect(() => {
    if (urlPlate) {
      fetchVehicleDetails(urlPlate);
    }
  }, [urlPlate]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchVehicleDetails(searchPlate);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Vehicle Details</h1>

      {/* SEARCH BAR */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Search by Plate Number (e.g KDA123A)"
          value={searchPlate}
          onChange={(e) => setSearchPlate(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>
      </form>

      {/* LOADING */}
      {loading && <p>Loading vehicle details...</p>}

      {/* NO RESULT */}
      {!loading && !vehicle && (
        <p className="text-red-500">No vehicle found</p>
      )}

      {/* VEHICLE DATA */}
      {vehicle && (
        <>
          {/* BASIC INFO */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-2">Basic Information</h2>

            <p>
              <strong>Plate Number:</strong> {vehicle.plate_number}
            </p>
            <p>
              <strong>Driver:</strong> {vehicle.driver}
            </p>
            <p>
              <strong>Tracker:</strong> {vehicle.tracker}
            </p>
          </div>

          {/* LIVE TRACKING */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-2">Live Tracking</h2>

            <p>
              <strong>Current Speed:</strong>{" "}
              {tracking?.speed !== undefined
                ? `${tracking.speed} km/h`
                : "N/A"}
            </p>

            <p>
              <strong>Current Location:</strong>{" "}
              {tracking?.location || "N/A"}
            </p>
          </div>

          {/* ROUTE HISTORY */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-2">Route History</h2>

            {Array.isArray(routes) && routes.length > 0 ? (
              <ul className="list-disc pl-5 space-y-1">
                {routes.map((route, index) => (
                  <li key={index}>
                    {route.location} — {route.timestamp}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No route history available</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}