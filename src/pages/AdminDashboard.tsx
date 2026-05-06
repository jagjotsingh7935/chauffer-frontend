import { MessageSquare, Route, Car } from "lucide-react";
import DashboardCard from "@/components/DashboardCard";
import { routes, enquiries, cars } from "@/data/mockData";

const AdminDashboard = () => (
  <div>
    <h1 className="font-heading text-3xl font-bold mb-8">Dashboard</h1>
    <div className="grid sm:grid-cols-3 gap-6">
      <DashboardCard end={enquiries.length} label="Total Enquiries" icon={<MessageSquare size={22} className="text-primary" />} />
      <DashboardCard end={routes.length} label="Active Routes" icon={<Route size={22} className="text-primary" />} />
      <DashboardCard end={cars.length} label="Fleet Vehicles" icon={<Car size={22} className="text-primary" />} />
    </div>
  </div>
);

export default AdminDashboard;
