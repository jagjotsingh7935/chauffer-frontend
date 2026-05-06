import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Route,
  Calendar,
  MessageSquare,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/routes", label: "Routes", icon: Route },
  { to: "/admin/schedule", label: "Schedule", icon: Calendar },
  { to: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
];

const AdminSidebar = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const SidebarContent = ({ onClose }: { onClose?: () => void }) => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className={`flex items-center p-5 ${
          collapsed && !isMobile ? "justify-center" : "justify-between"
        }`}
      >
        {(!collapsed || isMobile) && (
          <h2 className="font-heading text-xl font-bold whitespace-nowrap">
            <span className="text-primary">LUXE</span>{" "}
            <span className="text-secondary-foreground">Admin</span>
          </h2>
        )}

        {/* Desktop collapse toggle */}
        {!isMobile && (
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="p-1.5 rounded-md text-secondary-foreground/40 hover:text-secondary-foreground hover:bg-secondary-foreground/10 transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}

        {/* Mobile close button */}
        {isMobile && onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-secondary-foreground/40 hover:text-secondary-foreground hover:bg-secondary-foreground/10 transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-2 flex flex-col gap-1">
        {links.map((link) => {
          const active = location.pathname === link.to;
          const isCollapsedDesktop = collapsed && !isMobile;

          return (
            <Link
              key={link.to}
              to={link.to}
              title={isCollapsedDesktop ? link.label : undefined}
              className={`flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-200
                ${isCollapsedDesktop ? "justify-center px-0 py-3" : "px-4 py-3"}
                ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-secondary-foreground/70 hover:bg-secondary-foreground/5 hover:text-secondary-foreground"
                }`}
            >
              <link.icon size={18} className="shrink-0" />
              {!isCollapsedDesktop && (
                <span className="whitespace-nowrap overflow-hidden">{link.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Exit */}
      <div className="p-2">
        <Link
          to="/"
          title={collapsed && !isMobile ? "Exit Admin" : undefined}
          className={`flex items-center gap-3 rounded-lg text-sm text-secondary-foreground/50 hover:text-primary transition-colors
            ${collapsed && !isMobile ? "justify-center px-0 py-3" : "px-4 py-3"}`}
        >
          <LogOut size={18} className="shrink-0" />
          {(!collapsed || isMobile) && (
            <span className="whitespace-nowrap">Exit Admin</span>
          )}
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Mobile: edge arrow tab trigger ── */}
      {isMobile && !mobileOpen && (
        <motion.button
          initial={{ x: -8, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => setMobileOpen(true)}
          className="fixed top-1/2 -translate-y-1/2 left-0 z-50 flex items-center justify-center w-6 h-12 bg-primary text-primary-foreground rounded-r-lg shadow-lg"
          aria-label="Open sidebar"
        >
          <ChevronRight size={16} />
        </motion.button>
      )}

      {/* ── Mobile: backdrop + drawer ── */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="drawer"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 z-50 h-full w-64 section-dark border-r border-border/20"
            >
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Desktop: collapsible sidebar ── */}
      {!isMobile && (
        <motion.aside
          animate={{ width: collapsed ? 64 : 240 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="min-h-screen section-dark border-r border-border/20 flex flex-col overflow-hidden shrink-0"
        >
          <SidebarContent />
        </motion.aside>
      )}
    </>
  );
};

export default AdminSidebar;