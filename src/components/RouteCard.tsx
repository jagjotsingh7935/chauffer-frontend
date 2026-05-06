import { motion } from "framer-motion";
import { MapPin, Car, IndianRupee, Heart, Search } from "lucide-react";
import type { Route } from "@/data/mockData";

interface RouteCardProps {
  route: Route;
  index: number;
  onBook: (route: Route) => void;
}

// Map route destinations to placeholder images (replace with real images)
const destinationImages: Record<string, string> = {
  default: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80",
};

const getImage = (destination: string) =>
  destinationImages[destination] ?? destinationImages.default;

const RouteCard = ({ route, index, onBook }: RouteCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
      style={{
        background: "var(--card, #fff)",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "0 2px 16px 0 rgba(0,0,0,0.07)",
      }}
    >
      {/* Hero Image */}
      <div className="relative w-full overflow-hidden" style={{ height: "200px" }}>
        <img
          src={getImage(route.to)}
          alt={route.to}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* Wishlist button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-red-50 transition-colors duration-200"
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "#fff",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 1px 6px rgba(0,0,0,0.12)",
          }}
        >
          <Heart
            size={15}
            style={{ color: "#e11d48" }}
          />
        </motion.button>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: "20px 20px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          background: "var(--card, #fff)",
        }}
      >
        {/* Destination title + subtitle */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <MapPin size={13} style={{ color: "#6b7280", flexShrink: 0 }} />
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "var(--card-foreground, #111)",
                margin: 0,
                lineHeight: "1.2",
                letterSpacing: "-0.3px",
              }}
            >
              {route.to}
            </h3>
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#9ca3af",
              margin: "4px 0 0 19px",
              fontWeight: 400,
            }}
          >
            from {route.from}
          </p>
        </div>

        {/* Price + Car type row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Price */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <IndianRupee size={13} style={{ color: "#374151" }} />
            <span
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "var(--card-foreground, #111)",
              }}
            >
              from{" "}
              <span style={{ fontSize: "16px", fontWeight: 700 }}>
                {route.price.toLocaleString("en-IN")}
              </span>
            </span>
          </div>

          {/* Car type pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              background: "#f3f4f6",
              borderRadius: "999px",
              padding: "4px 10px",
            }}
          >
            <Car size={12} style={{ color: "#6b7280" }} />
            <span style={{ fontSize: "12px", color: "#6b7280", fontWeight: 500 }}>
              {route.carType}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "#f3f4f6" }} />

        {/* Days */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {route.days.map((d) => (
            <span
              key={d}
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "#6b7280",
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "999px",
                padding: "3px 9px",
                letterSpacing: "0.03em",
              }}
            >
              {d}
            </span>
          ))}
        </div>

        {/* CTA Row: Book button + airport code badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "4px" }}>
          <motion.button
            onClick={() => onBook(route)}
            whileTap={{ scale: 0.97 }}
            className="bg-primary text-white px-4 py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors duration-200"  
         
           
          >
            <Search size={14} style={{ color: "#fff" }} />
            Book this route
          </motion.button>

          {/* Destination code badge */}
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "50%",
              border: "1.5px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                color: "#374151",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {route.to.slice(0, 3).toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RouteCard;