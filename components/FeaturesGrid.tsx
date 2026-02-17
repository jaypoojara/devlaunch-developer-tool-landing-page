"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Lightning Fast CLI",
    description:
      "Sub-50ms startup. Instant feedback on every command. Built with Rust for performance that respects your time.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    gradient: "from-amber-500/10 to-orange-500/10",
    iconColor: "text-amber-400",
    borderHover: "hover:border-amber-500/20",
  },
  {
    title: "Type-Safe Config",
    description:
      "Full TypeScript support with autocomplete. Catch misconfigurations before they hit production.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />
      </svg>
    ),
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-400",
    borderHover: "hover:border-blue-500/20",
  },
  {
    title: "Plugin Ecosystem",
    description:
      "200+ community plugins. From monitoring to auth, extend DevLaunch to fit your exact workflow.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
    gradient: "from-purple-500/10 to-pink-500/10",
    iconColor: "text-purple-400",
    borderHover: "hover:border-purple-500/20",
  },
  {
    title: "Zero-Config Deploy",
    description:
      "Push to deploy. Automatic SSL, CDN, and scaling. No YAML files. No Docker configs. Just ship.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconColor: "text-emerald-400",
    borderHover: "hover:border-emerald-500/20",
  },
  {
    title: "Built-in Testing",
    description:
      "Integration tests that mirror production. Test deployments in isolated environments before going live.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    gradient: "from-cyan-500/10 to-blue-500/10",
    iconColor: "text-cyan-400",
    borderHover: "hover:border-cyan-500/20",
  },
  {
    title: "CI/CD Native",
    description:
      "GitHub Actions, GitLab CI, Jenkins. First-class integrations with your existing pipeline.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    gradient: "from-rose-500/10 to-red-500/10",
    iconColor: "text-rose-400",
    borderHover: "hover:border-rose-500/20",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-28 md:py-36" id="features">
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
              Features
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Everything you need to ship
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-[16px] text-muted"
          >
            A complete toolkit from local development to global production.
            No duct tape required.
          </motion.p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.07,
                ease: [0.23, 1, 0.32, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-surface/50 p-6 transition-all duration-300 ${feature.borderHover} hover:bg-surface-elevated`}
            >
              {/* Hover gradient overlay */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />

              {/* Top highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

              <div className="relative">
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] ${feature.iconColor}`}
                  style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
                >
                  {feature.icon}
                </div>
                <h3 className="mb-2 font-[family-name:var(--font-display)] text-[16px] font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-muted/80">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
