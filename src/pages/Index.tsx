import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Clock, Star, Plane, Crown, MapPin, Briefcase } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroCar from "@/assets/hero-car.jpg";
import { cars, services, testimonials } from "@/data/mockData";

const iconMap: Record<string, React.ElementType> = { Plane, Crown, MapPin, Briefcase };
type Item = {
  role?: string;
  // add other properties if needed
};
const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <img src={heroCar} alt="Luxury chauffeur car" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-secondary/70" />
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary-foreground leading-tight"
        >
          Premium <span className="text-primary">Chauffeur</span> Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-secondary-foreground/70 mt-6 text-lg md:text-xl max-w-2xl mx-auto"
        >
          Experience luxury travel with our fleet of premium vehicles and professional chauffeurs.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/booking" className="btn-primary text-lg rounded-full px-10">
            Book Now
          </Link>
          <Link
            to="/contact"
            className="px-10 py-3 rounded-full border border-secondary-foreground/30 text-secondary-foreground font-semibold transition-all duration-300 hover:border-primary hover:text-primary"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Services */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold text-center mb-16"
        >
          Our <span className="text-primary">Services</span>
        </motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || Star;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-card border border-border rounded-2xl p-8 text-center overflow-hidden transition-colors duration-300 hover:border-primary"
              >
                {/* Gold top-border reveal on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

                <div className="relative w-[52px] h-[52px] rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} className="text-primary" />
                </div>

                <h3 className="font-heading font-semibold text-base mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>

    {/* Fleet */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold text-center mb-16"
        >
          Our <span className="text-primary">Fleet</span>
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cars.map((car, i) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden transition-colors duration-300 hover:border-primary"
            >
              {/* Image band */}
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Category badge bottom-right */}
                <span className="absolute bottom-3 right-4 text-[10px] font-semibold tracking-widest uppercase text-primary">
                  {car.category ?? "Luxury"}
                </span>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-1">{car.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{car.seats} passengers</p>
                <div className="flex flex-wrap gap-2">
                  {car.features.map((f) => (
                    <span
                      key={f}
                      className="text-[11px] font-medium px-3 py-1 rounded-full border border-primary/25 bg-primary/8 text-primary/80"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold text-center mb-16"
        >
          Why <span className="text-primary">Choose Us</span>
        </motion.h2>
        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Shield, title: "Safe & Secure", desc: "Fully insured vehicles with verified professional drivers." },
            { icon: Clock,  title: "Always On Time", desc: "Real-time tracking and punctual pickups guaranteed." },
            { icon: Star,   title: "5-Star Service", desc: "Consistently rated excellent by our premium clientele." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl p-8 text-center transition-colors duration-300 hover:border-primary"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon size={26} className="text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24 section-dark">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold text-center mb-16 text-secondary-foreground"
        >
          Client <span className="text-primary">Testimonials</span>
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-6 flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={14} className="text-primary fill-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-secondary-foreground/75 text-sm leading-relaxed italic flex-1">
                "{t.text}"
              </p>

              {/* Reviewer row */}
              <div className="flex items-center gap-3 pt-2 border-t border-secondary-foreground/10">
                {/* Avatar initials */}
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-semibold text-primary">
                    {t.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="text-primary font-semibold text-sm leading-none">{t.name}</p>
               {(t as Item).role && (
  <p className="text-secondary-foreground/50 text-xs mt-1">
    {(t as Item).role}
  </p>
)}

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Ready to <span className="text-primary">Experience Luxury</span>?
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            Book your premium chauffeur service today and travel in style.
          </p>
          <Link to="/booking" className="btn-primary text-lg rounded-full px-12">
            Book Your Ride
          </Link>
        </motion.div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Index;