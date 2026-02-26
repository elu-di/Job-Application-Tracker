// src/Components/JobForm.jsx
import React, { useState } from "react";
import api from "../services/api";

function JobForm({ onAdd }) {
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("applied");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!companyName.trim() || !position.trim()) {
      setError("Company and position are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/applications", {
        companyName,
        position,
        status,
      });

      onAdd(res.data);
      setCompanyName("");
      setPosition("");
      setStatus("applied");
    } catch (err) {
      setError("Failed to add job application.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4 text-indigo-700">Add New Job</h2>

      {error && <p className="mb-4 text-red-500 font-medium">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="text"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="applied">Applied</option>
            <option value="interview">Interview</option>
            <option value="offer">Offer</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add Job"}
        </button>
      </form>
    </div>
  );
}

export default JobForm;
