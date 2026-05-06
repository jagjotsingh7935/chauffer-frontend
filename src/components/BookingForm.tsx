import { useState, useEffect, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { MapPin, ArrowRight, Sparkles } from "lucide-react";
import type { Route } from "@/data/mockData";

interface BookingFormProps {
  prefill?: Route | null;
  onClear?: () => void;
}

const BookingForm = forwardRef<HTMLDivElement, BookingFormProps>(
  ({ prefill, onClear }, ref) => {
    const [form, setForm] = useState({
      name: "",
      email: "",
      pickup: "",
      destination: "",
      date: "",
    });

    // When a route is selected, fill pickup + destination
    useEffect(() => {
      if (prefill) {
        setForm((f) => ({
          ...f,
          pickup: prefill.from,
          destination: prefill.to,
        }));
      }
    }, [prefill]);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      toast.success("Enquiry submitted! We'll contact you soon.");
      setForm({ name: "", email: "", pickup: "", destination: "", date: "" });
      onClear?.();
    };

    const update =
      (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm((f) => ({ ...f, [key]: e.target.value }));

    const fields = [
      { key: "name", label: "Full Name", type: "text", placeholder: "Rajesh Kumar" },
      { key: "email", label: "Email Address", type: "email", placeholder: "rajesh@email.com" },
      { key: "pickup", label: "Pickup Location", type: "text", placeholder: "Enter city or area" },
      { key: "destination", label: "Destination", type: "text", placeholder: "Enter destination" },
      { key: "date", label: "Travel Date", type: "date", placeholder: "" },
    ];

    return (
      <div ref={ref}>
        {/* Pre-fill banner */}
        <AnimatePresence>
          {prefill && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-2xl mx-auto mb-4 overflow-hidden"
            >
              <div className="flex items-center justify-between bg-primary/10 border border-primary/25 rounded-xl px-5 py-3">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles size={14} className="text-primary" />
                  <span className="text-primary font-semibold">Route pre-filled:</span>
                  <span className="flex items-center gap-1.5 text-card-foreground font-medium">
                    <MapPin size={12} className="text-primary/60" />
                    {prefill.from}
                    <ArrowRight size={12} className="text-primary/60" />
                    {prefill.to}
                  </span>
                </div>
                <button
                  onClick={onClear}
                  className="text-muted-foreground hover:text-foreground text-xs tracking-wide transition-colors"
                >
                  Clear
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="card-luxury p-8 max-w-2xl mx-auto"
        >
          {/* Form header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-px w-6 bg-primary/60" />
              <span className="text-primary text-[10px] font-semibold tracking-[0.2em] uppercase">
                Enquiry
              </span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-card-foreground">
              Book Your Ride
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Fill in the details below and we'll get back to you shortly.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {fields.map((field) => (
              <div
                key={field.key}
                className={field.key === "date" ? "sm:col-span-2" : ""}
              >
                <label className="text-xs font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-2 block">
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={update(field.key)}
                    className={`
                      w-full px-4 py-3 rounded-lg border bg-background text-foreground text-sm
                      focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50
                      placeholder:text-muted-foreground/40 transition-all duration-200
                      ${
                        prefill &&
                        (field.key === "pickup" || field.key === "destination")
                          ? "border-primary/40 bg-primary/5 text-primary font-medium"
                          : "border-border hover:border-border/80"
                      }
                    `}
                  />
                  {/* Pre-filled indicator dot */}
                  {prefill &&
                    (field.key === "pickup" || field.key === "destination") && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="btn-primary mt-7 w-full rounded-lg py-3 font-semibold tracking-wide"
          >
            Submit Enquiry
          </button>
        </motion.form>
      </div>
    );
  }
);

BookingForm.displayName = "BookingForm";
export default BookingForm;