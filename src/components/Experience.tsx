import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experiences } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've shipped impact"
          description="From greenfield AI POCs to enterprise SaaS — a mix of frontend craftsmanship, backend fluency, and DevOps discipline."
        />

        <div className="mt-16 relative">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-accent-500/60 via-violet-500/40 to-transparent" />

          <div className="space-y-12">
            {experiences.map((e, idx) => (
              <motion.article
                key={e.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-20"
              >
                <span className="absolute left-0 sm:left-2 top-2 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-violet-500 text-white shadow-[0_0_30px_rgba(56,189,248,0.45)]">
                  <Briefcase size={16} />
                </span>

                <div className="card p-7 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100">
                        {e.role}
                      </h3>
                      <div className="mt-1 text-accent-400 font-medium">
                        {e.company}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-slate-400 font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} />
                        {e.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={12} />
                        {e.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {e.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-slate-300 leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent-500 to-violet-500 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
