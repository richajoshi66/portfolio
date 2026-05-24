import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { personal } from "../data";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "richa-joshi",
    href: personal.linkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-800/80 via-ink-900/80 to-ink-950/80 p-10 sm:p-16"
        >
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[120px] bg-accent-500/30" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-[120px] bg-violet-500/30" />
          <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

          <div className="relative">
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something together"
              description="I'm open to senior full-stack, AI-driven application, and platform engineering roles. The fastest way to reach me is email."
            />

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="card card-hover p-5 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500/20 to-violet-500/20 border border-accent-500/30 text-accent-400">
                      <c.icon size={16} />
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-slate-500 group-hover:text-accent-400 group-hover:translate-x-1 transition-all"
                    />
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-wider text-slate-500 font-mono">
                    {c.label}
                  </div>
                  <div className="mt-1 text-slate-100 font-medium break-all">
                    {c.value}
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10">
              <a href={`mailto:${personal.email}`} className="btn-primary">
                Start a conversation
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
