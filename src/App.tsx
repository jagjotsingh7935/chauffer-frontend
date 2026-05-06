import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminLayout from "./pages/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoutes from "./pages/AdminRoutes";
import AdminSchedule from "./pages/AdminSchedule";
import AdminEnquiries from "./pages/AdminEnquiries";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// ─── Taxi Loading Screen ───────────────────────────────────────────────────
const TaxiLoader = ({ onDone }: { onDone: () => void }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#0a0a0a",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: "28px", fontFamily: "'Segoe UI', sans-serif",
    }}>
      {/* Road strip */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "6px", background: "#1a1a1a" }}>
        <div style={{
          height: "100%", width: "100%",
          background: "repeating-linear-gradient(90deg, #22c55e 0px, #22c55e 40px, transparent 40px, transparent 80px)",
          animation: "road 0.6s linear infinite",
        }} />
      </div>

      {/* Taxi SVG */}
      <div style={{ animation: "bounce 0.8s ease-in-out infinite alternate" }}>
        <svg width="120" height="70" viewBox="0 0 120 70" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Car body */}
          <rect x="10" y="30" width="100" height="28" rx="6" fill="#22c55e" />
          {/* Roof */}
          <path d="M30 30 L38 12 L82 12 L90 30 Z" fill="#16a34a" />
          {/* Windshield */}
          <path d="M40 30 L46 16 L74 16 L80 30 Z" fill="#0a0a0a" opacity="0.6" />
          {/* Windows */}
          <rect x="32" y="17" width="10" height="11" rx="2" fill="#0a0a0a" opacity="0.5" />
          <rect x="78" y="17" width="10" height="11" rx="2" fill="#0a0a0a" opacity="0.5" />
          {/* Wheels */}
          <circle cx="32" cy="58" r="10" fill="#1a1a1a" />
          <circle cx="32" cy="58" r="5" fill="#333" />
          <circle cx="88" cy="58" r="10" fill="#1a1a1a" />
          <circle cx="88" cy="58" r="5" fill="#333" />
          {/* Taxi sign on roof */}
          <rect x="50" y="6" width="20" height="8" rx="2" fill="#f0fdf4" />
          <text x="55" y="13.5" fontSize="6" fill="#16a34a" fontWeight="bold">TAXI</text>
          {/* Headlights */}
          <ellipse cx="112" cy="42" rx="5" ry="4" fill="#bbf7d0" opacity="0.9" />
          {/* Tail lights */}
          <ellipse cx="8" cy="42" rx="4" ry="3" fill="#4ade80" opacity="0.7" />
          {/* Door line */}
          <line x1="60" y1="30" x2="60" y2="58" stroke="#16a34a" strokeWidth="1.5" />
          {/* Door handle */}
          <rect x="35" y="42" width="8" height="2.5" rx="1.25" fill="#16a34a" />
          <rect x="77" y="42" width="8" height="2.5" rx="1.25" fill="#16a34a" />
        </svg>
      </div>

      {/* Animated dots road line */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{
            width: i === 2 ? "10px" : "8px",
            height: i === 2 ? "10px" : "8px",
            borderRadius: "50%",
            background: "#22c55e",
            animation: `pulse 1s ease-in-out ${i * 0.15}s infinite alternate`,
          }} />
        ))}
      </div>

      {/* Text */}
      <p style={{
        color: "#22c55e", fontSize: "15px", letterSpacing: "3px",
        textTransform: "uppercase", fontWeight: 600, margin: 0,
        animation: "fadetext 1.2s ease-in-out infinite alternate",
      }}>
        On the way...
      </p>

      <style>{`
        @keyframes bounce {
          from { transform: translateY(0px); }
          to   { transform: translateY(-8px); }
        }
        @keyframes pulse {
          from { opacity: 0.3; transform: scale(0.8); }
          to   { opacity: 1;   transform: scale(1.2); }
        }
        @keyframes road {
          from { transform: translateX(0); }
          to   { transform: translateX(-80px); }
        }
        @keyframes fadetext {
          from { opacity: 0.5; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

// ─── Route-aware loader wrapper ────────────────────────────────────────────
const AppWithLoader = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const [loading, setLoading] = useState(!isAdmin);

  // Reset loader on non-admin navigations (first paint only)
  useEffect(() => {
    if (!isAdmin) setLoading(true);
  }, []); // only on mount

  if (loading && !isAdmin) {
    return <TaxiLoader onDone={() => setLoading(false)} />;
  }

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="routes" element={<AdminRoutes />} />
        <Route path="schedule" element={<AdminSchedule />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

// ─── Root ──────────────────────────────────────────────────────────────────
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppWithLoader />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;