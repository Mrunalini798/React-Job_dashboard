const JobList = ({ jobs, setFilter, filter }) => {
  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="font-semibold mb-4 text-lg">Job Applications</h2>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        {["All", "Applied", "Interview", "Rejected"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded ${
              filter === f ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Company</th>
              <th className="px-4 py-2">Location</th>
              <th className="px-4 py-2">Applied Date</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Priority</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{job.role}</td>
                <td className="px-4 py-2">{job.company}</td>
                <td className="px-4 py-2">{job.location}</td>
                <td className="px-4 py-2">{job.appliedDate}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 text-sm rounded-full ${
                      job.status === "Applied"
                        ? "bg-yellow-100 text-yellow-800"
                        : job.status === "Interview"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  {job.priority === "High" ? (
                    <span className="text-red-500 font-bold">⚡ High</span>
                  ) : (
                    job.priority
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobList;
