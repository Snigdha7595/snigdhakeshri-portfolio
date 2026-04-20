import { motion } from "framer-motion";
import Section from "./Section";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "MentorX",
    tagline:
      "A mentorship platform frontend with role-based dashboards for Admins, Mentors, Mentees, and Parents.",
    features: [
      "Role-based dashboards",
      "Goal tracking",
      "Leave management",
      "SOS alerts",
      "Document uploads",
    ],
    code: "https://github.com/Snigdha7595/mentorx-app",
    demo: null,
    accent: "from-primary to-primary-glow",
  },
  {
    title: "BiteBloom",
    tagline:
      "A food delivery web app with an AI chatbot for personalized recommendations.",
    features: [
      "Cart and order system",
      "Login / authentication",
      "AI chatbot",
      "Responsive UI",
    ],
    code: "https://github.com/Snigdha7595/BiteBloom",
    demo: "https://bite-bloom.vercel.app/",
    accent: "from-accent to-primary",
  },
];

const Projects = () => {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      description="Selected work spanning full-stack apps, dashboards, and intelligent UIs."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative gradient-card border border-border rounded-3xl p-7 shadow-card hover:shadow-glow hover:-translate-y-2 transition-all overflow-hidden"
          >
            <div
              className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${p.accent} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`}
            />
            <div className="relative">
              <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
              <p className="text-muted-foreground mb-5 leading-relaxed">{p.tagline}</p>

              <ul className="space-y-2 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full gradient-hero" />
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href={p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Github className="w-4 h-4" />
                  Code
                </a>
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full gradient-hero text-primary-foreground text-sm font-medium shadow-soft hover:scale-105 transition-transform"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
