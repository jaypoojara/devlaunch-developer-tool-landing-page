"use client";

import { motion } from "framer-motion";

const integrations = [
  { name: "GitHub", color: "#F0F0F0", letter: "GH" },
  { name: "VS Code", color: "#007ACC", letter: "VS" },
  { name: "Docker", color: "#2496ED", letter: "DK" },
  { name: "Vercel", color: "#F0F0F0", letter: "VR" },
  { name: "AWS", color: "#FF9900", letter: "AW" },
  { name: "Netlify", color: "#00C7B7", letter: "NF" },
  { name: "Supabase", color: "#3ECF8E", letter: "SB" },
  { name: "Cloudflare", color: "#F6821F", letter: "CF" },
  { name: "GitLab", color: "#FC6D26", letter: "GL" },
  { name: "Datadog", color: "#632CA6", letter: "DD" },
  { name: "Sentry", color: "#FB4226", letter: "SR" },
  { name: "Stripe", color: "#635BFF", letter: "ST" },
];

export default function IntegrationsGrid() {
  return (
    <section className="relative border-y border-[var(--border)] py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface/50 to-background" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="mb-12 text-center"
        >
          <div className="section-divider mb-4">
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Integrations
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Works with everything you already use
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6"
        >
          {integrations.map((integration, i) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.9, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.03, ease: [0.23, 1, 0.32, 1] }}
              className="gradient-border-hover group flex flex-col items-center gap-3 rounded-2xl bg-surface/60 p-4 transition-all duration-300 hover:bg-surface-elevated"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl font-[family-name:var(--font-mono)] text-[11px] font-bold transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: `${integration.color}10`,
                  color: integration.color,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.03)`,
                }}
              >
                {integration.letter}
              </div>
              <span className="text-[11px] text-muted/60 transition-colors duration-200 group-hover:text-muted">
                {integration.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
