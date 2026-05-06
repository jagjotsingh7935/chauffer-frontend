import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  end: number;
  label: string;
  icon: React.ReactNode;
}

const DashboardCard = ({ end, label, icon }: Props) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame: number;
    const duration = 1000;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-6 flex items-center gap-4"
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-3xl font-bold font-heading">{count}</p>
        <p className="text-muted-foreground text-sm">{label}</p>
      </div>
    </motion.div>
  );
};

export default DashboardCard;
