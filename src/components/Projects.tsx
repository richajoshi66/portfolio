import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I'm proud of"
          description="A snapshot of the systems and POCs I've helped design and ship."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, idx) => {
            const featured = idx === 0;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`card card-hover p-7 group relative overflow-hidden ${
                  featured ? "lg:col-span-2 lg:row-span-1" : ""
                }`}
              >
                <div
                  className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-30 transition-opacity duration-500 group-hover:opacity-60 ${
                    p.accent === "violet"
                      ? "bg-violet-500/40"
                      : "bg-accent-500/40"
                  }`}
                />

                <div className="relative flex flex-col h-full">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-accent-400">
                      / {String(idx + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-500 group-hover:text-accent-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-slate-100 group-hover:text-white transition-colors">
                    {p.title}
                  </h3>

                  <p className="mt-3 text-slate-400 leading-relaxed flex-1">
                    {p.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="chip text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
