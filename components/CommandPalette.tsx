"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const commands = [
  {
    category: "Navigation",
    items: [
      { label: "Go to Features", icon: "→", action: "#features" },
      { label: "Go to Documentation", icon: "→", action: "#docs" },
      { label: "Go to Changelog", icon: "→", action: "#changelog" },
      { label: "Go to Pricing", icon: "→", action: "#pricing" },
    ],
  },
  {
    category: "Actions",
    items: [
      { label: "Get Started", icon: "⚡", action: "#get-started" },
      { label: "View on GitHub", icon: "◆", action: "https://github.com" },
      { label: "Join Discord", icon: "●", action: "#" },
      { label: "Read the Docs", icon: "◇", action: "#docs" },
    ],
  },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredCommands = commands
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  const handleSelect = useCallback((action: string) => {
    setIsOpen(false);
    setQuery("");
    if (action.startsWith("http")) {
      window.open(action, "_blank");
    } else {
      const el = document.querySelector(action);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery("");
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={() => {
              setIsOpen(false);
              setQuery("");
            }}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="fixed left-1/2 top-[20%] z-[101] w-full max-w-lg -translate-x-1/2"
          >
            <div className="mx-4 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-surface shadow-2xl shadow-black/60">
              {/* Search Input */}
              <div className="flex items-center gap-3 border-b border-[var(--border)] px-4">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="shrink-0 text-muted/40"
                >
                  <circle cx="7" cy="7" r="5" />
                  <path d="M11 11L14 14" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  className="w-full bg-transparent py-4 text-[14px] text-foreground outline-none placeholder:text-muted/30"
                  autoFocus
                />
                <kbd className="shrink-0 rounded-md border border-[var(--border)] bg-surface-elevated px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-muted/40">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[300px] overflow-y-auto p-2">
                {filteredCommands.length === 0 ? (
                  <div className="px-3 py-8 text-center text-[13px] text-muted/40">
                    No results found
                  </div>
                ) : (
                  filteredCommands.map((group) => (
                    <div key={group.category} className="mb-1 last:mb-0">
                      <div className="px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.15em] text-muted/30">
                        {group.category}
                      </div>
                      {group.items.map((item) => (
                        <button
                          key={item.label}
                          onClick={() => handleSelect(item.action)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] text-muted/60 transition-colors duration-150 hover:bg-white/[0.04] hover:text-foreground"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/[0.04] font-[family-name:var(--font-mono)] text-[10px] text-muted/40">
                            {item.icon}
                          </span>
                          {item.label}
                        </button>
                      ))}
                    </div>
                  ))
                )}
              </div>

              {/* Footer hint */}
              <div className="border-t border-[var(--border)] px-4 py-2.5">
                <div className="flex items-center gap-4 text-[10px] text-muted/25">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-[var(--border)] px-1 font-[family-name:var(--font-mono)] text-[9px]">↵</kbd>
                    Select
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-[var(--border)] px-1 font-[family-name:var(--font-mono)] text-[9px]">esc</kbd>
                    Close
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
