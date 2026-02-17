"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const languages = [
  {
    id: "typescript",
    label: "TypeScript",
    icon: "TS",
    color: "#3178C6",
    code: [
      { text: "import", style: "text-[#C678DD]" },
      { text: " { DevLaunch } ", style: "text-terminal-text" },
      { text: "from", style: "text-[#C678DD]" },
      { text: " '@devlaunch/sdk'", style: "text-[#98C379]" },
      { text: "\n\n", style: "" },
      { text: "const", style: "text-[#C678DD]" },
      { text: " dl ", style: "text-terminal-text" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: " new", style: "text-[#C678DD]" },
      { text: " DevLaunch", style: "text-[#E5C07B]" },
      { text: "({\n", style: "text-terminal-text" },
      { text: "  apiKey", style: "text-[#E06C75]" },
      { text: ": ", style: "text-terminal-text" },
      { text: "process", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "env", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "DEVLAUNCH_KEY\n", style: "text-[#E5C07B]" },
      { text: "})\n\n", style: "text-terminal-text" },
      { text: "const", style: "text-[#C678DD]" },
      { text: " deployment ", style: "text-terminal-text" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: " await", style: "text-[#C678DD]" },
      { text: " dl", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "deploy", style: "text-[#61AFEF]" },
      { text: "({\n", style: "text-terminal-text" },
      { text: "  project", style: "text-[#E06C75]" },
      { text: ": ", style: "text-terminal-text" },
      { text: "'my-api'", style: "text-[#98C379]" },
      { text: ",\n", style: "text-terminal-text" },
      { text: "  environment", style: "text-[#E06C75]" },
      { text: ": ", style: "text-terminal-text" },
      { text: "'production'", style: "text-[#98C379]" },
      { text: ",\n", style: "text-terminal-text" },
      { text: "  region", style: "text-[#E06C75]" },
      { text: ": ", style: "text-terminal-text" },
      { text: "'us-east-1'", style: "text-[#98C379]" },
      { text: "\n})\n\n", style: "text-terminal-text" },
      { text: "console", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "log", style: "text-[#61AFEF]" },
      { text: "(", style: "text-terminal-text" },
      { text: "`Live at ", style: "text-[#98C379]" },
      { text: "${", style: "text-[#C678DD]" },
      { text: "deployment", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "url", style: "text-[#E06C75]" },
      { text: "}", style: "text-[#C678DD]" },
      { text: "`", style: "text-[#98C379]" },
      { text: ")", style: "text-terminal-text" },
    ],
  },
  {
    id: "python",
    label: "Python",
    icon: "PY",
    color: "#3776AB",
    code: [
      { text: "from", style: "text-[#C678DD]" },
      { text: " devlaunch ", style: "text-terminal-text" },
      { text: "import", style: "text-[#C678DD]" },
      { text: " DevLaunch\n", style: "text-[#E5C07B]" },
      { text: "import", style: "text-[#C678DD]" },
      { text: " os\n\n", style: "text-terminal-text" },
      { text: "dl ", style: "text-terminal-text" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: " DevLaunch", style: "text-[#E5C07B]" },
      { text: "(\n", style: "text-terminal-text" },
      { text: "    api_key", style: "text-[#E06C75]" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: "os", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "environ", style: "text-terminal-text" },
      { text: "[", style: "text-terminal-text" },
      { text: "\"DEVLAUNCH_KEY\"", style: "text-[#98C379]" },
      { text: "]\n)\n\n", style: "text-terminal-text" },
      { text: "deployment ", style: "text-terminal-text" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: " dl", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "deploy", style: "text-[#61AFEF]" },
      { text: "(\n", style: "text-terminal-text" },
      { text: "    project", style: "text-[#E06C75]" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: "\"my-api\"", style: "text-[#98C379]" },
      { text: ",\n", style: "text-terminal-text" },
      { text: "    environment", style: "text-[#E06C75]" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: "\"production\"", style: "text-[#98C379]" },
      { text: ",\n", style: "text-terminal-text" },
      { text: "    region", style: "text-[#E06C75]" },
      { text: "=", style: "text-[#56B6C2]" },
      { text: "\"us-east-1\"", style: "text-[#98C379]" },
      { text: "\n)\n\n", style: "text-terminal-text" },
      { text: "print", style: "text-[#61AFEF]" },
      { text: "(", style: "text-terminal-text" },
      { text: "f\"Live at ", style: "text-[#98C379]" },
      { text: "{", style: "text-[#C678DD]" },
      { text: "deployment.url", style: "text-terminal-text" },
      { text: "}", style: "text-[#C678DD]" },
      { text: "\"", style: "text-[#98C379]" },
      { text: ")", style: "text-terminal-text" },
    ],
  },
  {
    id: "go",
    label: "Go",
    icon: "GO",
    color: "#00ADD8",
    code: [
      { text: "package", style: "text-[#C678DD]" },
      { text: " main\n\n", style: "text-terminal-text" },
      { text: "import", style: "text-[#C678DD]" },
      { text: " ", style: "text-terminal-text" },
      { text: "\"github.com/devlaunch/sdk-go\"\n\n", style: "text-[#98C379]" },
      { text: "func", style: "text-[#C678DD]" },
      { text: " main", style: "text-[#61AFEF]" },
      { text: "() {\n", style: "text-terminal-text" },
      { text: "    dl ", style: "text-terminal-text" },
      { text: ":=", style: "text-[#56B6C2]" },
      { text: " devlaunch", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "New", style: "text-[#61AFEF]" },
      { text: "(os", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "Getenv", style: "text-[#61AFEF]" },
      { text: "(", style: "text-terminal-text" },
      { text: "\"DEVLAUNCH_KEY\"", style: "text-[#98C379]" },
      { text: "))\n\n", style: "text-terminal-text" },
      { text: "    dep, _ ", style: "text-terminal-text" },
      { text: ":=", style: "text-[#56B6C2]" },
      { text: " dl", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "Deploy", style: "text-[#61AFEF]" },
      { text: "(&devlaunch.", style: "text-terminal-text" },
      { text: "Config", style: "text-[#E5C07B]" },
      { text: "{\n", style: "text-terminal-text" },
      { text: "        Project", style: "text-[#E06C75]" },
      { text: ":     ", style: "text-terminal-text" },
      { text: "\"my-api\"", style: "text-[#98C379]" },
      { text: ",\n", style: "text-terminal-text" },
      { text: "        Environment", style: "text-[#E06C75]" },
      { text: ": ", style: "text-terminal-text" },
      { text: "\"production\"", style: "text-[#98C379]" },
      { text: ",\n", style: "text-terminal-text" },
      { text: "        Region", style: "text-[#E06C75]" },
      { text: ":      ", style: "text-terminal-text" },
      { text: "\"us-east-1\"", style: "text-[#98C379]" },
      { text: ",\n    })\n\n", style: "text-terminal-text" },
      { text: "    fmt", style: "text-terminal-text" },
      { text: ".", style: "text-terminal-text" },
      { text: "Printf", style: "text-[#61AFEF]" },
      { text: "(", style: "text-terminal-text" },
      { text: "\"Live at %s\\n\"", style: "text-[#98C379]" },
      { text: ", dep.URL)\n}", style: "text-terminal-text" },
    ],
  },
  {
    id: "curl",
    label: "cURL",
    icon: "SH",
    color: "#4EAA25",
    code: [
      { text: "curl ", style: "text-[#61AFEF]" },
      { text: "-X POST ", style: "text-[#E06C75]" },
      { text: "https://api.devlaunch.sh/v1/deploy", style: "text-[#98C379]" },
      { text: " \\\n", style: "text-terminal-text" },
      { text: "  -H ", style: "text-[#E06C75]" },
      { text: "\"Authorization: Bearer $DEVLAUNCH_KEY\"", style: "text-[#98C379]" },
      { text: " \\\n", style: "text-terminal-text" },
      { text: "  -H ", style: "text-[#E06C75]" },
      { text: "\"Content-Type: application/json\"", style: "text-[#98C379]" },
      { text: " \\\n", style: "text-terminal-text" },
      { text: "  -d ", style: "text-[#E06C75]" },
      { text: "'{\n", style: "text-[#98C379]" },
      { text: "    \"project\": \"my-api\",\n", style: "text-[#98C379]" },
      { text: "    \"environment\": \"production\",\n", style: "text-[#98C379]" },
      { text: "    \"region\": \"us-east-1\"\n", style: "text-[#98C379]" },
      { text: "  }'", style: "text-[#98C379]" },
    ],
  },
];

export default function CodeShowcase() {
  const [activeTab, setActiveTab] = useState("typescript");
  const activeLanguage = languages.find((l) => l.id === activeTab)!;

  return (
    <section className="py-28 md:py-36" id="code">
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
              SDK
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Works with your stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-[16px] text-muted"
          >
            First-class SDKs for every major language. Ship in the language you think in.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-3xl"
        >
          <div className="card-highlight overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-terminal-bg">
            {/* Tab Bar */}
            <div className="flex items-center border-b border-white/[0.04] bg-terminal-header">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setActiveTab(lang.id)}
                  className={`relative flex items-center gap-2 px-5 py-3.5 text-[13px] font-medium transition-colors duration-200 ${
                    activeTab === lang.id
                      ? "text-foreground"
                      : "text-muted/50 hover:text-muted"
                  }`}
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded text-[9px] font-bold"
                    style={{
                      backgroundColor: `${lang.color}15`,
                      color: lang.color,
                    }}
                  >
                    {lang.icon}
                  </span>
                  <span className="hidden sm:inline">{lang.label}</span>
                  {activeTab === lang.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Code Content */}
            <div className="relative min-h-[320px] p-5 pl-12">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="font-[family-name:var(--font-mono)] text-[13px] leading-6"
                >
                  <code>
                    {activeLanguage.code.map((token, i) => (
                      <span key={i} className={token.style}>{token.text}</span>
                    ))}
                  </code>
                </motion.pre>
              </AnimatePresence>

              {/* Line numbers */}
              <div className="pointer-events-none absolute left-0 top-0 flex flex-col px-4 py-5 font-[family-name:var(--font-mono)] text-[13px] leading-6 text-white/[0.08]">
                {Array.from({ length: 16 }, (_, i) => (
                  <span key={i} className="text-right">{String(i + 1).padStart(2, " ")}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
