"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText("npm install -g devlaunch");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <section className="grain relative overflow-hidden py-28 md:py-36" id="get-started">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="mb-5 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to ship faster?
          </h2>
          <p className="mb-10 text-[16px] leading-relaxed text-muted">
            Join 14,000+ developers who deploy with confidence. Free for
            personal projects. No credit card required.
          </p>

          {/* Install command */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mb-8 max-w-md"
          >
            <div className="glow-accent flex items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-terminal-bg px-5 py-4">
              <code className="font-[family-name:var(--font-mono)] text-[13px] text-terminal-text">
                <span className="select-none text-accent">$ </span>
                npm install -g devlaunch
              </code>
              <button
                onClick={handleCopy}
                className="ml-3 shrink-0 rounded-lg border border-[var(--border)] px-3 py-1.5 text-[11px] text-muted/60 transition-all duration-200 hover:border-[var(--border-strong)] hover:text-muted"
              >
                {copied ? <span className="text-success">Copied!</span> : "Copy"}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-7 py-3.5 text-[14px] font-semibold text-background transition-all duration-200 hover:bg-foreground/90 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            >
              Get Started Free
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8H13M9 4L13 8L9 12" />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white/[0.02] px-7 py-3.5 text-[14px] font-medium text-muted transition-all duration-200 hover:border-[var(--border-strong)] hover:text-foreground"
            >
              Talk to Sales
            </a>
          </motion.div>

          <p className="mt-6 text-[12px] text-muted/40">
            Free tier includes 100 deploys/month. No limits on team size.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
