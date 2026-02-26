// src/Components/JobList.jsx
import React, { useState } from "react";
import api from "../services/api";

const statusStyles = {
  applied: "bg-yellow-100 text-yellow-800",
  interview: "bg-blue-100 text-blue-800",
  offer: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

function JobList({ jobs, onUpdate, onDelete }) {
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState("");

  const handleDelete = async (id) => {
    setError("");
    setLoadingId(id);
    try {
      await api.delete(`/applications/${id}`);
      onDelete(id);
    } catch {
      setError("Failed to delete job.");
    } finally {
      setLoadingId(null);
    }
  };

  const handleStatusChange = async (job, newStatus) => {
    setError("");
    setLoadingId(job._id);
    try {
      const res = await api.put(`/applications/${job._id}`, {
        status: newStatus,
      });
      onUpdate(res.data);
    } catch {
      setError("Failed to update status.");
    } finally {
      setLoadingId(null);
    }
  };

  if (!jobs.length) {
    return (
      <p className="text-center text-gray-500 mt-6">
        No job applications yet. Add your first one 🚀
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {error && <p className="text-center text-red-500 font-medium">{error}</p>}

      {jobs.map((job) => (
        <div
          key={job._id}
          className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center flex-wrap"
        >
          <div>
            <h3 className="text-lg font-semibold text-indigo-700">
              {job.companyName}
            </h3>
            <p className="text-gray-600">{job.position}</p>
          </div>

          <div className="flex items-center gap-3 mt-3 sm:mt-0">
            <select
              value={job.status}
              disabled={loadingId === job._id}
              onChange={(e) => handleStatusChange(job, e.target.value)}
              className={`px-3 py-1 rounded-full text-sm font-semibold ${statusStyles[job.status]} disabled:opacity-60`}
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>

            <button
              onClick={() => handleDelete(job._id)}
              disabled={loadingId === job._id}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition disabled:opacity-60"
            >
              {loadingId === job._id ? "..." : "Delete"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JobList;
