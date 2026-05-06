import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { routes as initialRoutes, type Route } from "@/data/mockData";

const emptyRoute = { from: "", to: "", carType: "Sedan", price: 0, days: [] as string[] };
const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const AdminRoutes = () => {
  const [routeList, setRouteList] = useState<Route[]>(initialRoutes);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Route | null>(null);
  const [form, setForm] = useState(emptyRoute);

  const openAdd = () => { setEditing(null); setForm(emptyRoute); setModalOpen(true); };
  const openEdit = (r: Route) => { setEditing(r); setForm({ from: r.from, to: r.to, carType: r.carType, price: r.price, days: r.days }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.from || !form.to || form.price <= 0) { toast.error("Please fill all fields."); return; }
    if (editing) {
      setRouteList((prev) => prev.map((r) => (r.id === editing.id ? { ...r, ...form } : r)));
      toast.success("Route updated!");
    } else {
      setRouteList((prev) => [...prev, { id: Date.now(), ...form }]);
      toast.success("Route added!");
    }
    setModalOpen(false);
  };

  const handleDelete = (id: number) => {
    setRouteList((prev) => prev.filter((r) => r.id !== id));
    toast.success("Route deleted!");
  };

  const toggleDay = (day: string) =>
    setForm((f) => ({ ...f, days: f.days.includes(day) ? f.days.filter((d) => d !== day) : [...f.days, day] }));

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold">Manage Routes</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 rounded-md text-sm">
          <Plus size={16} /> Add Route
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {["From", "To", "Car", "Price", "Days", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {routeList.map((r) => (
              <tr key={r.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                <td className="px-4 py-3">{r.from}</td>
                <td className="px-4 py-3">{r.to}</td>
                <td className="px-4 py-3">{r.carType}</td>
                <td className="px-4 py-3">₹{r.price.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {r.days.map((d) => (
                      <span key={d} className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">{d}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(r)} className="text-primary hover:text-primary/80"><Pencil size={16} /></button>
                    <button onClick={() => handleDelete(r.id)} className="text-destructive hover:text-destructive/80"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/50 flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-xl p-6 w-full max-w-md border border-border"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-xl font-bold">{editing ? "Edit" : "Add"} Route</h2>
                <button onClick={() => setModalOpen(false)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
              </div>
              <div className="flex flex-col gap-4">
                <input placeholder="From" value={form.from} onChange={(e) => setForm((f) => ({ ...f, from: e.target.value }))} className="px-4 py-3 rounded-md border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none" />
                <input placeholder="To" value={form.to} onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))} className="px-4 py-3 rounded-md border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none" />
                <select value={form.carType} onChange={(e) => setForm((f) => ({ ...f, carType: e.target.value }))} className="px-4 py-3 rounded-md border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none">
                  <option>Sedan</option><option>SUV</option><option>Van</option>
                </select>
                <input type="number" placeholder="Price" value={form.price || ""} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} className="px-4 py-3 rounded-md border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none" />
                <div>
                  <p className="text-sm font-medium mb-2 text-muted-foreground">Available Days</p>
                  <div className="flex flex-wrap gap-2">
                    {allDays.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => toggleDay(d)}
                        className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
                          form.days.includes(d) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={handleSave} className="btn-primary rounded-md mt-2">Save Route</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminRoutes;
