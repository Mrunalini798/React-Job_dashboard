import React from "react";
import JobTable from "./JobTable";
import StatusChart from "./StatusChart";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex items-center mb-6">
        <span className="text-4xl text-blue-500 mr-3">🚀</span>
        <h1 className="text-4xl font-bold text-gray-800">Job Application Dashboard</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <JobTable />
        </div>
        <StatusChart />
      </div>
    </div>
  );
}

export default Dashboard;
