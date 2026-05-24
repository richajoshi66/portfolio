import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div className="section-eyebrow">
        <span className="h-px w-8 bg-accent-400/60" />
        {eyebrow}
      </div>
      <h2 className="section-title mt-4">
        <span className="text-slate-100">{title.split(" ").slice(0, -1).join(" ")} </span>
        <span className="gradient-text">{title.split(" ").slice(-1)[0]}</span>
      </h2>
      {description && (
        <p className="mt-4 text-slate-400 text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
