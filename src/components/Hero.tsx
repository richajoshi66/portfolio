import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personal, stats } from "../data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-500/20 rounded-full blur-[120px] animate-float" />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 chip mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            <span className="text-slate-300">
              Open to Senior Full-Stack / AI-Driven roles
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95]">
            Hi, I'm{" "}
            <span className="gradient-text animate-gradient">
              {personal.name.split(" ")[0]}
            </span>
            <span className="text-slate-200">.</span>
            <br />
            <span className="text-slate-100">I build </span>
            <span className="gradient-text animate-gradient">scalable</span>
            <span className="text-slate-100">,</span>
            <br />
            <span className="text-slate-100">AI-enabled apps.</span>
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed">
            {personal.title} with 4+ years across healthcare, logistics, and
            SaaS — shipping cloud-native systems, real-time dashboards, and
            GenAI workflow automations.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View my work
              <ArrowDown size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} />
              Get in touch
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-accent-400" />
              {personal.location}
            </span>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Linkedin size={14} className="text-accent-400" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={14} className="text-accent-400" />
              {personal.email}
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Github size={14} className="text-accent-400" />
              GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="card p-6">
              <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                {s.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm text-slate-400 uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
