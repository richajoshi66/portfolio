import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & continuous learning"
          description="A handful of credentials that anchor the learning journey."
        />

        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {certifications.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="card card-hover p-5 flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-accent-500/20 to-violet-500/20 border border-accent-500/30 flex items-center justify-center text-accent-400">
                <Award size={18} />
              </div>
              <div>
                <h3 className="font-medium text-slate-100 leading-snug">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400 font-mono">
                  {c.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
