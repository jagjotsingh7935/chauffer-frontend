import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactInfo = [
  { icon: MapPin, label: "Address", value: "42 Connaught Place, New Delhi, India 110001" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "info@luxerides.com" },
  { icon: Clock, label: "Hours", value: "24/7 — Always available" },
];

const Contact = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    <section className="pt-28 pb-16 section-dark">
      <div className="container mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground"
        >
          Get In <span className="text-primary">Touch</span>
        </motion.h1>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <h2 className="font-heading text-2xl font-bold">Contact <span className="text-primary">Information</span></h2>
            {contactInfo.map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <c.icon size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{c.label}</p>
                  <p className="text-muted-foreground text-sm">{c.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-luxury rounded-lg overflow-hidden"
          >
            <div className="bg-muted h-80 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-4 text-primary" />
                <p className="font-heading text-lg font-semibold">Map View</p>
                <p className="text-sm">Connaught Place, New Delhi</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Contact;
