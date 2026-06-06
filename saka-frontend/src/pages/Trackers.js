import { useEffect, useState } from "react";
import { getTrackers, createTracker } from "../services/trackerApi";

export default function Trackers() {
  const [trackers, setTrackers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    tracker_code: "",
    sim_number: "",
    status: "Active",
  });

  const fetchTrackers = async () => {
    try {
      const res = await getTrackers();
      setTrackers(res.data);
    } catch (err) {
      console.error("Error fetching trackers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrackers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await createTracker(formData);
      setTrackers([...trackers, res.data]);

      setFormData({
        tracker_code: "",
        sim_number: "",
        status: "Active",
      });
    } catch (err) {
      console.error("Error creating tracker:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Trackers</h1>

      {/* Add Tracker Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      >
        <input
          type="text"
          name="tracker_code"
          placeholder="Tracker Code"
          value={formData.tracker_code}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="sim_number"
          placeholder="SIM Number"
          value={formData.sim_number}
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
          <option value="Assigned">Assigned</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded md:col-span-3"
        >
          Add Tracker
        </button>
      </form>

      {/* Trackers Table */}
      {loading ? (
        <p>Loading trackers...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Tracker Code</th>
                <th className="border p-2">SIM Number</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {trackers.length > 0 ? (
                trackers.map((tracker) => (
                  <tr key={tracker.id}>
                    <td className="border p-2">{tracker.tracker_code}</td>
                    <td className="border p-2">{tracker.sim_number}</td>
                    <td className="border p-2">{tracker.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="border p-4 text-center text-gray-500"
                  >
                    No trackers found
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