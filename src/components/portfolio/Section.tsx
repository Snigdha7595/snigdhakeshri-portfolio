import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

const Section = ({ id, eyebrow, title, description, children, className = "" }: SectionProps) => {
  return (
    <section id={id} className={`py-20 md:py-28 scroll-mt-20 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          {eyebrow && (
            <span className="inline-block text-sm font-medium text-primary mb-3 uppercase tracking-wider">
              {eyebrow}
            </span>
          )}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
          {description && (
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{description}</p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
};

export default Section;
