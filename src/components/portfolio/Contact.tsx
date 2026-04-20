import { motion } from "framer-motion";
import Section from "./Section";
import { Mail, Phone, Github, Linkedin, ArrowUpRight } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "snigdhakeshri3@gmail.com",
    href: "mailto:snigdhakeshri3@gmail.com",
    external: false,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8917388597",
    href: "tel:+918917388597",
    external: false,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Snigdha7595",
    href: "https://github.com/Snigdha7595",
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "snigdha-keshri",
    href: "https://www.linkedin.com/in/snigdha-keshri/",
    external: true,
  },
];

const Contact = () => {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's connect"
      description="Feel free to reach out for opportunities, collaborations, or just to connect!"
    >
      <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
        {contacts.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            target={c.external ? "_blank" : undefined}
            rel={c.external ? "noopener noreferrer" : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group gradient-card border border-border rounded-2xl p-5 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all flex items-center gap-4"
          >
            <div className="p-3 rounded-xl gradient-hero text-primary-foreground shadow-soft">
              <c.icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{c.label}</p>
              <p className="font-medium truncate">{c.value}</p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
          </motion.a>
        ))}
      </div>

      <footer className="mt-20 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Snigdha Keshri. Built with React, Vite & Tailwind.
      </footer>
    </Section>
  );
};

export default Contact;
