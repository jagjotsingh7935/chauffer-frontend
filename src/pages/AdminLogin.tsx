import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      toast.success("Login successful!");
      navigate("/admin/dashboard");
    } else {
      toast.error("Please fill in all fields.");
    }
  };

  return (
    <div className="min-h-screen section-dark flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-card/5 border border-border/20 rounded-xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-secondary-foreground">
            <span className="text-primary">LUXE</span> Admin
          </h1>
          <p className="text-muted-foreground text-sm mt-2">Sign in to manage your platform</p>
        </div>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="text-secondary-foreground/70 text-sm mb-1 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-md bg-secondary-foreground/5 border border-secondary-foreground/10 text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="admin@luxerides.com"
            />
          </div>
          <div>
            <label className="text-secondary-foreground/70 text-sm mb-1 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-md bg-secondary-foreground/5 border border-secondary-foreground/10 text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn-primary mt-2 rounded-md">
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
