import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteCard from "@/components/RouteCard";
import BookingForm from "@/components/BookingForm";
import { routes } from "@/data/mockData";
import type { Route } from "@/data/mockData";

const Booking = () => {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleBook = (route: Route) => {
    setSelectedRoute(route);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden section-dark">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
              Premium Travel
            </span>
            <span className="h-px w-8 bg-primary/60" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-heading font-bold text-secondary-foreground leading-tight"
          >
            Our{" "}
            <span className="text-primary relative">
              Routes
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary-foreground/50 mt-5 max-w-lg mx-auto text-base tracking-wide"
          >
            Choose from our curated premium routes across India — each crafted
            for comfort, style, and seamless journeys.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 inline-flex items-center gap-8 bg-primary/5 border border-primary/15 rounded-full px-8 py-3"
          >
            {[
              { value: "50+", label: "Routes" },
              { value: "1200+", label: "Journeys" },
              { value: "4.9★", label: "Rating" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-primary font-bold text-lg leading-none">{stat.value}</div>
                <div className="text-secondary-foreground/40 text-xs mt-0.5 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Routes Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
              Available Routes
            </span>
            <span className="flex-1 h-px bg-border/50" />
            <span className="text-muted-foreground text-xs">
              {routes.length} routes available
            </span>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {routes.map((route, i) => (
              <RouteCard
                key={route.id}
                route={route}
                index={i}
                onBook={handleBook}
              />
            ))}
          </div>

          {/* Booking Form — only rendered after a route is selected */}
          <AnimatePresence>
            {selectedRoute && (
              <motion.div
                key="booking-form-wrapper"
                initial={{ opacity: 0, y: 40, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 20, height: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent my-20 origin-left"
                />

                <BookingForm
                  ref={formRef}
                  prefill={selectedRoute}
                  onClear={() => setSelectedRoute(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hint text when no route selected */}
          <AnimatePresence>
            {!selectedRoute && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.8 }}
                className="text-center mt-16"
              >
                <div className="inline-flex items-center gap-2 text-muted-foreground/40 text-sm">
                  <span className="h-px w-12 bg-muted-foreground/20" />
                  Hover a card and click <span className="text-primary/60 font-medium">"Book This Route"</span> to continue
                  <span className="h-px w-12 bg-muted-foreground/20" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Booking;