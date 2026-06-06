import { useEffect, useState } from "react";
import { getVehicles, createVehicle } from "../services/vehicleApi";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    plate_number: "",
    model: "",
    driver: "",
    tracker: "",
    status: "Active",
  });

  const fetchVehicles = async () => {
    try {
      const res = await getVehicles();
      setVehicles(res.data);
    } catch (err) {
      console.error("Error fetching vehicles:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await createVehicle(formData);
      setVehicles([...vehicles, res.data]);

      setFormData({
        plate_number: "",
        model: "",
        driver: "",
        tracker: "",
        status: "Active",
      });
    } catch (err) {
      console.error("Error creating vehicle:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Vehicles</h1>

      {/* Add Vehicle Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
      >
        <input
          type="text"
          name="plate_number"
          placeholder="Plate Number"
          value={formData.plate_number}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="model"
          placeholder="Model"
          value={formData.model}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="driver"
          placeholder="Driver"
          value={formData.driver}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="tracker"
          placeholder="Tracker"
          value={formData.tracker}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded md:col-span-5"
        >
          Add Vehicle
        </button>
      </form>

      {/* Vehicles Table */}
      {loading ? (
        <p>Loading vehicles...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Plate Number</th>
                <th className="border p-2">Model</th>
                <th className="border p-2">Driver</th>
                <th className="border p-2">Tracker</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.length > 0 ? (
                vehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="hover:bg-gray-50 text-black">
                    <td className="border p-2 hover:bg-gray-50 text-black">{vehicle.plate_number}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{vehicle.model}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{vehicle.driver}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{vehicle.tracker}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{vehicle.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="border p-4 text-center text-gray-500"
                  >
                    No vehicles found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}