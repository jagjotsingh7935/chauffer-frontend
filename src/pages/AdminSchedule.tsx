import { useState } from "react";
import { toast } from "sonner";
import { routes as initialRoutes, type Route } from "@/data/mockData";

const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const AdminSchedule = () => {
  const [routeList, setRouteList] = useState<Route[]>(initialRoutes);

  const toggleDay = (routeId: number, day: string) => {
    setRouteList((prev) =>
      prev.map((r) =>
        r.id === routeId
          ? { ...r, days: r.days.includes(day) ? r.days.filter((d) => d !== day) : [...r.days, day] }
          : r
      )
    );
    toast.success("Schedule updated!");
  };

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold mb-8">Schedule Management</h1>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Route</th>
              {allDays.map((d) => (
                <th key={d} className="text-center px-3 py-3 font-semibold text-muted-foreground">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {routeList.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <td className="px-4 py-3 font-medium">{r.from} → {r.to}</td>
                {allDays.map((d) => (
                  <td key={d} className="text-center px-3 py-3">
                    <button
                      onClick={() => toggleDay(r.id, d)}
                      className={`w-8 h-8 rounded-full text-xs font-bold transition-all duration-200 ${
                        r.days.includes(d)
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-primary/20"
                      }`}
                    >
                      {r.days.includes(d) ? "✓" : "–"}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminSchedule;
