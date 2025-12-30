import { FaClipboardList, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const KPICards = ({ jobs }) => {
  const total = jobs.length;
  const interview = jobs.filter((j) => j.status === "Interview").length;
  const rejected = jobs.filter((j) => j.status === "Rejected").length;

  const cards = [
    {
      title: "Total Applications",
      value: total,
      icon: <FaClipboardList className="text-blue-500 w-6 h-6" />,
      bg: "bg-white",
    },
    {
      title: "Interviews",
      value: interview,
      icon: <FaCheckCircle className="text-green-500 w-6 h-6" />,
      bg: "bg-white",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: <FaTimesCircle className="text-red-500 w-6 h-6" />,
      bg: "bg-white",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.bg} p-6 rounded-xl shadow flex items-center gap-4 hover:shadow-lg transition`}
        >
          <div>{card.icon}</div>
          <div>
            <p className="text-gray-500">{card.title}</p>
            <p className="text-2xl font-bold">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
