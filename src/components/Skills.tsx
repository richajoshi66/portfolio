import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I reach for"
          description="Frontend depth, backend fluency, cloud-native delivery, and a growing AI/automation toolkit."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="card card-hover p-6 group"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-accent-400">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-5 h-px w-full bg-gradient-to-r from-accent-500/30 via-violet-500/20 to-transparent" />
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
