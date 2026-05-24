import { motion } from "framer-motion";
import { Sparkles, Cloud, Rocket, Shield } from "lucide-react";
import SectionHeading from "./SectionHeading";

const pillars = [
  {
    icon: Rocket,
    title: "Ship fast, ship reliably",
    body: "Architected CI/CD pipelines and containerized deployments that cut release cycles by 40%.",
  },
  {
    icon: Shield,
    title: "Enterprise-grade by default",
    body: "Built HIPAA-compliant, microservice-based systems with secure APIs and modern auth.",
  },
  {
    icon: Sparkles,
    title: "AI as a force multiplier",
    body: "Delivered GenAI assistants and Copilot Studio + Power Automate flows that save 30%+ effort.",
  },
  {
    icon: Cloud,
    title: "Cloud-native, scalable",
    body: "Designed real-time dashboards and APIs on Azure with Docker + Kubernetes for production scale.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title="A builder at the intersection of product and AI"
          description="I'm a Senior Full-Stack Engineer who likes turning fuzzy product ideas into resilient, cloud-native systems — and increasingly, into AI-powered workflows that take real work off people's plates."
        />

        <div className="mt-16 grid sm:grid-cols-2 gap-5">
          {pillars.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card card-hover p-7"
            >
              <div className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/20 to-violet-500/20 border border-accent-500/30 text-accent-400">
                <p.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-100">
                {p.title}
              </h3>
              <p className="mt-2 text-slate-400 leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
