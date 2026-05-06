import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { toast } from "sonner";
import { enquiries as initialEnquiries, type Enquiry } from "@/data/mockData";

const AdminEnquiries = () => {
  const [list, setList] = useState<Enquiry[]>(initialEnquiries);

  const updateStatus = (id: number, status: "accepted" | "rejected") => {
    setList((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    toast.success(`Email sent to customer — enquiry ${status}!`);
  };

  const statusColor = (s: string) =>
    s === "accepted" ? "text-green-600 bg-green-50" : s === "rejected" ? "text-destructive bg-red-50" : "text-primary bg-primary/10";

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold mb-8">Enquiries</h1>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {["Name", "Email", "Route", "Date", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((e) => (
              <motion.tr
                key={e.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-t border-border hover:bg-muted/50 transition-colors"
              >
                <td className="px-4 py-3 font-medium">{e.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{e.email}</td>
                <td className="px-4 py-3">{e.route}</td>
                <td className="px-4 py-3 text-muted-foreground">{e.date}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColor(e.status)}`}>
                    {e.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {e.status === "pending" && (
                    <div className="flex gap-2">
                      <button onClick={() => updateStatus(e.id, "accepted")} className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 transition-colors">
                        <Check size={14} />
                      </button>
                      <button onClick={() => updateStatus(e.id, "rejected")} className="w-8 h-8 rounded-full bg-red-100 text-destructive flex items-center justify-center hover:bg-red-200 transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminEnquiries;
