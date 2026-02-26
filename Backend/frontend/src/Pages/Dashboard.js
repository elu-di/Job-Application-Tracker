// src/Pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JobForm from "../Components/JobForm";
import JobList from "../Components/JobList";
import api from "../services/api";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      const res = await api.get("/applications");
      setJobs(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      } else {
        setError("Failed to load job applications.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Auth check + data load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchJobs();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-indigo-700">
            Job Application Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            Logout
          </button>
        </div>

        {/* Job Form */}
        <div className="mb-8">
          <JobForm onAdd={(job) => setJobs([job, ...jobs])} />
        </div>

        {/* Status Messages */}
        {loading && (
          <p className="text-center text-gray-500">Loading applications...</p>
        )}

        {error && (
          <p className="text-center text-red-500 font-medium">{error}</p>
        )}

        {/* Job List */}
        {!loading && !error && (
          <JobList
            jobs={jobs}
            onUpdate={(updatedJob) =>
              setJobs(
                jobs.map((j) => (j._id === updatedJob._id ? updatedJob : j)),
              )
            }
            onDelete={(id) => setJobs(jobs.filter((j) => j._id !== id))}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;
