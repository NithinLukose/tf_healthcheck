import DeleteButton from "./DeleteButton";
import RefreshButton from "./RefreshButton";
import { getAllServices } from "@/lib/services";

export default function ServiceTable() {
  const services = getAllServices();
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-3 text-left border-b text-white">Name</th>
            <th className="p-3 text-left border-b text-white">Status</th>
            <th className="p-3 text-left border-b text-white">Latency</th>
            <th className="p-3 text-left border-b text-white">Health Score</th>
            <th className="p-3 text-left border-b text-white">Last Checked</th>
            <th className="p-3 text-left border-b text-white">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.id} className="border-b">
              <td className="p-3">{service.name}</td>
              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded text-sm font-bold ${
                    service.status === "UP"
                      ? "bg-green-100 text-green-700"
                      : service.status === "SLOW"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {service.status}
                </span>
              </td>
              <td className="p-3">{service.latencyMs}ms</td>
              <td className="p-3">{service.healthScore}</td>
              <td className="p-3">
                {service.lastCheckedAt
                  ? new Date(service.lastCheckedAt).toLocaleString()
                  : "—"}
              </td>
              <td className="p-3">
                <div className="flex gap-2">
                  <RefreshButton id={service.id} />
                  <DeleteButton id={service.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {services.length === 0 && (
        <p className="text-center text-gray-500 py-8">No services added yet.</p>
      )}
    </div>
  );
}
