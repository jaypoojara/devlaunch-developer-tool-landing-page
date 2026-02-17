"use client";

import { motion } from "framer-motion";

const docs = [
  {
    title: "Quick Start",
    description:
      "Get up and running in under 2 minutes. Install, configure, and deploy your first project.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4L16 10L4 16V4Z" />
      </svg>
    ),
    tag: "Start here",
    tagColor: "text-emerald-400 bg-emerald-400/10",
    href: "#",
  },
  {
    title: "API Reference",
    description:
      "Complete SDK documentation for TypeScript, Python, Go, and REST. Every method, every option.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 6h12M4 10h8M4 14h10" />
      </svg>
    ),
    tag: "Reference",
    tagColor: "text-blue-400 bg-blue-400/10",
    href: "#",
  },
  {
    title: "Configuration",
    description:
      "Every option explained with examples. devlaunch.config.ts schema, environment variables, and secrets.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="10" cy="10" r="3" />
        <path d="M10 1v3M10 16v3M1 10h3M16 10h3M3.9 3.9l2.1 2.1M14 14l2.1 2.1M3.9 16.1l2.1-2.1M14 6l2.1-2.1" />
      </svg>
    ),
    tag: "Guide",
    tagColor: "text-amber-400 bg-amber-400/10",
    href: "#",
  },
  {
    title: "Plugins",
    description:
      "Browse the plugin marketplace. Build custom plugins with the Plugin SDK and share with the community.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="6" height="6" rx="1" />
        <rect x="12" y="2" width="6" height="6" rx="1" />
        <rect x="2" y="12" width="6" height="6" rx="1" />
        <path d="M15 12v6M12 15h6" />
      </svg>
    ),
    tag: "Ecosystem",
    tagColor: "text-purple-400 bg-purple-400/10",
    href: "#",
  },
];

export default function DocsPreview() {
  return (
    <section className="py-28 md:py-36" id="docs">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="section-divider mb-4"
          >
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Documentation
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Docs that actually help
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-[16px] text-muted"
          >
            Every feature documented with working examples. Copy, paste, ship.
          </motion.p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {docs.map((doc, i) => (
            <motion.a
              key={doc.title}
              href={doc.href}
              initial={{ opacity: 0, y: 25, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.23, 1, 0.32, 1] }}
              className="gradient-border-hover group relative flex gap-4 rounded-2xl border border-[var(--border)] bg-surface/50 p-5 transition-all duration-300 hover:bg-surface-elevated"
            >
              {/* Top highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-muted/60 transition-colors duration-200 group-hover:text-accent">
                {doc.icon}
              </div>
              <div className="flex-1">
                <div className="mb-1.5 flex items-center gap-2.5">
                  <h3 className="font-[family-name:var(--font-display)] text-[15px] font-semibold text-white">
                    {doc.title}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-medium uppercase tracking-wider ${doc.tagColor}`}
                  >
                    {doc.tag}
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-muted/70">
                  {doc.description}
                </p>
              </div>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="mt-1 shrink-0 text-muted/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
              >
                <path d="M6 3L11 8L6 13" />
              </svg>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
