"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const terminalLines = [
  { type: "command" as const, text: "npm install -g devlaunch" },
  { type: "output" as const, text: "added 1 package in 0.8s" },
  { type: "command" as const, text: "devlaunch init my-api --template typescript" },
  { type: "success" as const, text: "✓ Project scaffolded in 1.2s" },
  { type: "command" as const, text: "devlaunch deploy --prod" },
  { type: "success" as const, text: "✓ Live at https://my-api.devlaunch.sh" },
];

export default function TerminalHero() {
  const [displayedLines, setDisplayedLines] = useState<
    { type: string; text: string; typed: string }[]
  >([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (currentLine >= terminalLines.length) {
      setIsTypingDone(true);
      return;
    }

    const line = terminalLines[currentLine];

    if (line.type === "command") {
      if (currentChar <= line.text.length) {
        const timer = setTimeout(() => {
          setDisplayedLines((prev) => {
            const newLines = [...prev];
            const lineIndex = prev.findIndex(
              (l) => l.text === line.text && l.type === line.type
            );
            if (lineIndex >= 0) {
              newLines[lineIndex] = { ...line, typed: line.text.slice(0, currentChar) };
            } else {
              newLines.push({ ...line, typed: line.text.slice(0, currentChar) });
            }
            return newLines;
          });
          setCurrentChar((c) => c + 1);
        }, 25 + Math.random() * 25);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setCurrentLine((l) => l + 1);
          setCurrentChar(0);
        }, 350);
        return () => clearTimeout(timer);
      }
    } else {
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, { ...line, typed: line.text }]);
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText("npm install -g devlaunch");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <section className="hero-gradient grain relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-36">
      {/* Diagonal red beams (Raycast-style) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/2 h-[700px] w-[200px] -translate-x-[100px] rotate-[25deg] bg-gradient-to-b from-accent/20 via-accent/5 to-transparent blur-[60px]" />
        <div className="absolute -top-10 left-1/2 h-[600px] w-[150px] translate-x-[50px] rotate-[25deg] bg-gradient-to-b from-accent/15 via-accent/3 to-transparent blur-[80px]" />
        <div className="absolute -top-40 left-1/2 h-[500px] w-[120px] -translate-x-[250px] rotate-[25deg] bg-gradient-to-b from-accent-secondary/10 via-transparent to-transparent blur-[60px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.03] px-4 py-1.5 text-[13px] text-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            v2.4 — Multi-region deploys are here
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="mb-6 font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[80px]"
          >
            Ship code,{" "}
            <span className="text-glow text-accent">not config.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 25, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mb-10 max-w-lg text-[17px] leading-relaxed text-muted"
          >
            The developer platform that gets out of your way. Zero-config
            deploys, type-safe configuration, and a CLI that feels like magic.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3 text-[14px] font-semibold text-background transition-all duration-200 hover:bg-foreground/90 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            >
              Get Started Free
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8H13M9 4L13 8L9 12" />
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white/[0.02] px-6 py-3 text-[14px] font-medium text-muted transition-all duration-200 hover:border-[var(--border-strong)] hover:text-foreground"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              View on GitHub
            </a>
          </motion.div>
        </div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="relative mx-auto mt-20 max-w-2xl"
        >
          <div className="glow-accent-strong overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-terminal-bg">
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/[0.04] bg-terminal-header px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-[#FF5F57]/80" />
                <div className="h-3 w-3 rounded-full bg-[#FEBC2E]/80" />
                <div className="h-3 w-3 rounded-full bg-[#28C840]/80" />
              </div>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted/50">
                ~/projects
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-muted/60 transition-colors hover:bg-white/5 hover:text-muted"
                aria-label="Copy install command"
              >
                {copied ? (
                  <span className="text-success">Copied!</span>
                ) : (
                  <>
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="4" y="4" width="8" height="8" rx="1.5" />
                      <path d="M10 4V3a1.5 1.5 0 00-1.5-1.5H3A1.5 1.5 0 001.5 3v5.5A1.5 1.5 0 003 10h1" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-5 font-[family-name:var(--font-mono)] text-[13px] leading-7">
              {displayedLines.map((line, i) => (
                <div key={i} className="flex items-start gap-2">
                  {line.type === "command" && (
                    <span className="select-none text-accent">$</span>
                  )}
                  {line.type === "output" && <span className="select-none">&nbsp;&nbsp;</span>}
                  {line.type === "success" && <span className="select-none">&nbsp;</span>}
                  <span
                    className={
                      line.type === "command"
                        ? "text-terminal-text"
                        : line.type === "success"
                        ? "text-success"
                        : "text-muted/60"
                    }
                  >
                    {line.typed}
                  </span>
                </div>
              ))}
              {/* Cursor */}
              <div className="flex items-start gap-2">
                {(isTypingDone ||
                  !(
                    currentLine < terminalLines.length &&
                    terminalLines[currentLine].type === "command" &&
                    currentChar <= terminalLines[currentLine].text.length
                  )) && (
                  <>
                    <span className="select-none text-accent">$</span>
                    <span className="animate-blink inline-block h-[18px] w-[8px] rounded-[1px] bg-accent/80" />
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
