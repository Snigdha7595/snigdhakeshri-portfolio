import { motion } from "framer-motion";
import Section from "./Section";
import { Building2, Calendar } from "lucide-react";

const bullets = [
  "Built a CSR dashboard for tracking and reporting initiatives",
  "Implemented validation, pagination, and export features",
  "Collaborated with the IT team across requirements and reviews",
  "Created SOP documentation for long-term maintainability",
];

const Experience = () => {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      className="bg-secondary/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="gradient-card border border-border rounded-3xl p-7 md:p-10 shadow-card max-w-3xl"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-bold">Technology Intern</h3>
            <p className="text-primary font-medium flex items-center gap-2 mt-1">
              <Building2 className="w-4 h-4" />
              Jindal Steel & Power Limited
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border text-sm text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            April 2025 – May 2025
          </span>
        </div>

        <ul className="space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex gap-3 text-foreground/80">
              <span className="mt-2 w-1.5 h-1.5 rounded-full gradient-hero shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
};

export default Experience;
