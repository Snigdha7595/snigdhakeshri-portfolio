import { motion } from "framer-motion";
import Section from "./Section";
import { Code2, Layout, Server, Database, Wrench, Brain } from "lucide-react";

const skills = [
  { icon: Code2, title: "Languages", items: ["JavaScript", "Java", "Python", "C"] },
  { icon: Layout, title: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind"] },
  { icon: Server, title: "Backend", items: ["Node.js", "Express.js"] },
  { icon: Database, title: "Databases", items: ["MySQL", "MongoDB"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
  { icon: Brain, title: "Core Concepts", items: ["DSA", "OOP", "SDLC"] },
];

const Skills = () => {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools & technologies"
      description="A snapshot of the languages, frameworks, and tools I work with regularly."
      className="bg-secondary/30"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group gradient-card border border-border rounded-2xl p-6 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:gradient-hero group-hover:text-primary-foreground transition-all">
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg">{s.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground border border-border"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
