import { personal } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10 mt-10">
      <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="font-mono">
          © {new Date().getFullYear()} {personal.name}. Built with React, Vite & Tailwind.
        </div>
        <div className="flex items-center gap-5">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="hover:text-accent-400 transition-colors"
          >
            Email
          </a>
          <a href="#top" className="hover:text-accent-400 transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
