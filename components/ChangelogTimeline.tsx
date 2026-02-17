"use client";

import { motion } from "framer-motion";

const changelog = [
  {
    version: "v2.4.0",
    date: "Feb 2026",
    tag: "latest",
    tagColor: "text-accent bg-accent/10 border-accent/20",
    title: "Multi-region deployments",
    changes: [
      "Deploy to 12 regions simultaneously with a single command",
      "ARM64 build support for lower-cost compute",
      "40% faster builds with incremental compilation cache",
    ],
  },
  {
    version: "v2.3.0",
    date: "Jan 2026",
    tag: "stable",
    tagColor: "text-accent-secondary bg-accent-secondary/10 border-accent-secondary/20",
    title: "Plugin marketplace",
    changes: [
      "Community plugin directory with one-click installs",
      "Team collaboration with role-based access",
      "Webhook triggers for custom automation",
    ],
  },
  {
    version: "v2.2.0",
    date: "Dec 2025",
    tag: "",
    tagColor: "",
    title: "TypeScript SDK rewrite",
    changes: [
      "Complete SDK rewrite with full type safety",
      "Real-time streaming deployment logs",
      "Custom domain management via CLI",
    ],
  },
  {
    version: "v2.1.0",
    date: "Nov 2025",
    tag: "",
    tagColor: "",
    title: "Public launch",
    changes: [
      "Initial public release of the DevLaunch CLI",
      "Core deployment and project management",
      "GitHub integration for push-to-deploy",
    ],
  },
];

export default function ChangelogTimeline() {
  return (
    <section
      className="relative border-t border-[var(--border)] py-28 md:py-36"
      id="changelog"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="section-divider mb-4"
          >
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Changelog
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Shipping fast, shipping often
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-[16px] text-muted"
          >
            Major releases every month. Bug fixes every week. Here&apos;s what&apos;s new.
          </motion.p>
        </div>

        <div className="mx-auto max-w-2xl">
          {changelog.map((entry, i) => (
            <motion.div
              key={entry.version}
              initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="relative flex gap-6 pb-12 last:pb-0"
            >
              {/* Timeline line */}
              {i < changelog.length - 1 && (
                <div className="absolute left-[19px] top-12 bottom-0 w-px bg-gradient-to-b from-[var(--border)] to-transparent" />
              )}

              {/* Timeline dot */}
              <div className="relative shrink-0">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                    i === 0
                      ? "border-accent/30 bg-accent/10"
                      : "border-[var(--border)] bg-surface"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      i === 0 ? "bg-accent shadow-[0_0_8px_rgba(255,99,99,0.5)]" : "bg-muted/30"
                    }`}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[13px] font-bold text-white">
                    {entry.version}
                  </span>
                  {entry.tag && (
                    <span
                      className={`rounded-full border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-medium uppercase tracking-wider ${entry.tagColor}`}
                    >
                      {entry.tag}
                    </span>
                  )}
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted/50">
                    {entry.date}
                  </span>
                </div>
                <h3 className="mb-3 font-[family-name:var(--font-display)] text-[16px] font-semibold text-white/90">
                  {entry.title}
                </h3>
                <ul className="space-y-1.5">
                  {entry.changes.map((change) => (
                    <li
                      key={change}
                      className="flex items-start gap-2 text-[13px] text-muted/70"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-muted/30" />
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
