import { motion } from "framer-motion";
import { ArrowRight, Mail, Download, Sparkles } from "lucide-react";
import snigdhaPhoto from "@/assets/snigdha.jpeg";

const RESUME_URL =
  "https://drive.google.com/file/d/1B7UX0TQZLk1K1PMYlz3o0gf4J06eoSUW/view?usp=sharing";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute inset-0 -z-10 gradient-soft" />
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl -z-10" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-border shadow-soft text-sm mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-muted-foreground">Available for opportunities</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]"
            >
              Hi, I'm <span className="text-gradient">Snigdha Keshri</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-lg md:text-xl text-muted-foreground font-medium"
            >
              Full Stack Developer · Computer Science Undergraduate
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-base md:text-lg text-foreground/80 max-w-2xl leading-relaxed"
            >
              Building scalable web applications with clean UI, efficient backend systems, and
              user-focused design. I'm a Computer Science student passionate about creating
              full-stack applications using modern tech like React and Node.js.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-hero text-primary-foreground font-medium shadow-glow hover:scale-105 transition-transform"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border font-medium hover:bg-secondary transition-colors shadow-soft"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </button>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border font-medium hover:bg-secondary transition-colors"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:col-span-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 gradient-hero rounded-full blur-3xl opacity-40 scale-110" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full gradient-hero p-1.5 shadow-glow">
                <img
                  src={snigdhaPhoto}
                  alt="Portrait of Snigdha Keshri, Full Stack Developer"
                  loading="eager"
                  className="w-full h-full rounded-full object-cover bg-background"
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-card border border-border shadow-card text-sm font-medium"
              >
                👩‍💻 Developer
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-2 -left-4 px-4 py-2 rounded-full bg-card border border-border shadow-card text-sm font-medium"
              >
                ⚡ Full Stack
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
