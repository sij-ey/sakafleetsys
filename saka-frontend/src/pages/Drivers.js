import { useEffect, useState } from "react";
import { getDrivers, createDriver } from "../services/driverApi";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    license_number: "",
    status: "Active",
  });

  const fetchDrivers = async () => {
    try {
      const res = await getDrivers();
      setDrivers(res.data);
    } catch (err) {
      console.error("Error fetching drivers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await createDriver(formData);
      setDrivers([...drivers, res.data]);

      setFormData({
        full_name: "",
        phone: "",
        license_number: "",
        status: "Active",
      });
    } catch (err) {
      console.error("Error creating driver:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Drivers</h1>

      {/* Add Driver Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
      >
        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          value={formData.full_name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="license_number"
          placeholder="License Number"
          value={formData.license_number}
          onChange={handleChange}
          className="border p-2 rounded"
          required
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
          Add Driver
        </button>
      </form>

      {/* Drivers Table */}
      {loading ? (
        <p>Loading drivers...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Full Name</th>
                <th className="border p-2">Phone</th>
                <th className="border p-2">License Number</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {drivers.length > 0 ? (
                drivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50 text-black">
                    <td className="border p-2 hover:bg-gray-50 text-black">{driver.full_name}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{driver.phone}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{driver.license_number}</td>
                    <td className="border p-2 hover:bg-gray-50 text-black">{driver.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="border p-4 text-center text-gray-500"
                  >
                    No drivers found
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