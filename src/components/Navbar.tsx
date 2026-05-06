import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/booking", label: "Booking" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 section-dark"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-primary font-heading text-2xl font-bold">LUXE</span>
          <span className="text-secondary-foreground font-heading text-2xl">Rides</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`gold-underline text-secondary-foreground font-medium transition-colors duration-200 hover:text-primary ${
                location.pathname === link.to ? "text-primary" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/admin/login" className="btn-primary text-sm rounded-full">
            Admin
          </Link>
        </div>

        <button className="md:hidden text-secondary-foreground" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden section-dark border-t border-border/20 px-6 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-secondary-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/admin/login" onClick={() => setMenuOpen(false)} className="btn-primary text-sm text-center rounded-full">
            Admin
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
