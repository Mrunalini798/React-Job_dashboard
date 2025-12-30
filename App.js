import React, { useState } from "react";
import KPICards from "./components/KPICards";
import JobList from "./components/JobList";
import StatusChart from "./components/StatusChart";
import { jobs as jobData } from "./data/jobs";

function App() {
  const [jobs] = useState(jobData);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const matchesStatus =
      filter === "All" ? true : job.status === filter;

    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Job Application Dashboard
      </h1>

      {/* KPI Cards */}
      <KPICards jobs={filteredJobs} />

      {/* Search + Filter */}
      <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:items-center">
        <input
          type="text"
          placeholder="Search by company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded-lg w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="flex gap-3">
          {["All", "Applied", "Interview", "Rejected"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-blue-100"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white mt-6 p-4 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Application Status Overview
        </h2>
        <StatusChart jobs={filteredJobs} />
      </div>

      {/* Table */}
      <JobList jobs={filteredJobs} />
    </div>
  );
}

export default App;
