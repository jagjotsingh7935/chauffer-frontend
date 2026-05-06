import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="section-dark py-16">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-primary font-heading text-2xl font-bold mb-4">LUXE <span className="text-secondary-foreground">Rides</span></h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Premium chauffeur services delivering luxury, comfort, and reliability for every journey.
          </p>
        </div>
        <div>
          <h4 className="text-secondary-foreground font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/booking", label: "Booking" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-secondary-foreground font-heading text-lg font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Phone size={14} className="text-primary" /> +91 98765 43210</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-primary" /> info@luxerides.com</span>
            <span className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> New Delhi, India</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border/20 mt-12 pt-8 text-center text-muted-foreground text-sm">
        © 2026 LUXE Rides. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
