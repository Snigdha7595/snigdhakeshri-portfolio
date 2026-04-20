import { motion } from "framer-motion";
import Section from "./Section";
import { GraduationCap } from "lucide-react";

const items = [
  { school: "B.Tech CSE — KIIT", detail: "CGPA: 9.5", period: "Currently pursuing" },
  { school: "Class 12 (Higher Secondary)", detail: "87.6%", period: "" },
  { school: "Class 10 (Secondary)", detail: "96.2%", period: "" },
];

const Education = () => {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.school}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="gradient-card border border-border rounded-2xl p-6 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all"
          >
            <div className="p-2.5 inline-flex rounded-xl gradient-hero text-primary-foreground shadow-soft mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-lg mb-1">{it.school}</h3>
            <p className="text-2xl font-bold text-gradient">{it.detail}</p>
            {it.period && (
              <p className="text-sm text-muted-foreground mt-2">{it.period}</p>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
