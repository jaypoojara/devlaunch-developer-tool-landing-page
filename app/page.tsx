import Navbar from "@/components/Navbar";
import TerminalHero from "@/components/TerminalHero";
import IntegrationsGrid from "@/components/IntegrationsGrid";
import CodeShowcase from "@/components/CodeShowcase";
import FeaturesGrid from "@/components/FeaturesGrid";
import DocsPreview from "@/components/DocsPreview";
import ChangelogTimeline from "@/components/ChangelogTimeline";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <div className="min-h-screen bg-background bg-grid">
      <Navbar />
      <main>
        <TerminalHero />
        <IntegrationsGrid />
        <CodeShowcase />
        <FeaturesGrid />
        <DocsPreview />
        <ChangelogTimeline />
        <CTASection />
      </main>
      <Footer />
      <CommandPalette />
    </div>
  );
}
