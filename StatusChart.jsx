import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const StatusChart = ({ jobs }) => {
  const data = [
    { name: "Applied", count: jobs.filter((j) => j.status === "Applied").length },
    { name: "Interview", count: jobs.filter((j) => j.status === "Interview").length },
    { name: "Rejected", count: jobs.filter((j) => j.status === "Rejected").length },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-semibold mb-4 text-lg">Application Status</h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatusChart;
