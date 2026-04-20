import { motion } from "framer-motion";
import Section from "./Section";
import { GraduationCap, Briefcase, Target } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "B.Tech CSE @ KIIT",
    text: "Strong foundation in full-stack development with hands-on experience.",
  },
  {
    icon: Briefcase,
    title: "Industry Experience",
    text: "Interned at Jindal Steel & Power building a CSR dashboard.",
  },
  {
    icon: Target,
    title: "Driven & Curious",
    text: "Preparing for SDE roles and building impactful, scalable products.",
  },
];

const About = () => {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="grid md:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 space-y-5 text-foreground/80 leading-relaxed text-base md:text-lg"
        >
          <p>
            I am a <span className="text-foreground font-medium">B.Tech Computer Science</span>{" "}
            student at KIIT with a strong foundation in full-stack development. I have hands-on
            experience building responsive web applications and designing RESTful APIs.
          </p>
          <p>
            During my internship at{" "}
            <span className="text-foreground font-medium">Jindal Steel & Power Limited</span>, I
            worked on a CSR dashboard that improved data tracking and reporting efficiency. I enjoy
            working in collaborative environments and continuously improving my problem-solving
            skills.
          </p>
          <p>
            I am currently preparing for software development roles and aiming to contribute to
            impactful, scalable products.
          </p>
        </motion.div>

        <div className="md:col-span-2 space-y-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="gradient-card border border-border rounded-2xl p-5 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl gradient-hero text-primary-foreground shadow-soft">
                  <h.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{h.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{h.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
