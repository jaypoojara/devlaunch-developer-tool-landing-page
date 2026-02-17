# DevLaunch — Developer Tool Landing Page

> A terminal-aesthetic landing page for developer tools, CLIs, and APIs. Think Linear meets Railway.

## Brand Identity

- **Personality**: Technical, precise, developer-focused, dark mode native — inspired by Raycast.com
- **Design Style**: Raycast-style — near-black backgrounds, red/pink accents, grain textures, glass-morphism, dramatic scroll animations
- **Primary Color**: Red/Pink `#FF6363` — Raycast-inspired warm accent
- **Secondary Color**: Blue `#56C2FF` — used for secondary accents
- **Background**: Near-black `#080810` with subtle grid pattern and grain texture
- **Surface**: Dark `#12141D` for cards, `#1A1D28` for elevated elements
- **Borders**: Very subtle white at 8% opacity, glass-morphism style
- **Text**: White `#F5F5F7` (headlines), `#8E8E93` (muted body text)
- **Heading Font**: Space Grotesk — modern, geometric, great for tech brands
- **Body Font**: DM Sans — clean and readable
- **Code Font**: JetBrains Mono — the gold standard for developer content

## Pages

- **Homepage** (`/`) — The full landing page with all sections listed below

## Sections (in order)

1. **Navbar** — Fixed at top with glass-blur effect. Logo, nav links (Features, Docs, Changelog, Pricing), GitHub stars badge, "Get Started" button. Collapses to hamburger on mobile.

2. **Terminal Hero** — Large headline "Ship code, not config" with glowing cyan accent. Subheadline, two CTA buttons (Get Started + GitHub). Below: animated terminal window showing `npm install`, `devlaunch init`, and `devlaunch deploy` commands typed in real-time with a blinking cursor. Copy button on the terminal.

3. **Integrations Grid** — "Works with everything you already use" — 12 integration tiles (GitHub, VS Code, Docker, Vercel, AWS, Netlify, Supabase, Cloudflare, GitLab, Datadog, Sentry, Stripe) with hover animations.

4. **Code Showcase** — "Works with your stack" — Tabbed code block with TypeScript, Python, Go, and cURL examples showing the DevLaunch SDK usage. Manual syntax highlighting in One Dark theme colors.

5. **Features Grid** — "Everything you need to ship" — 6 feature cards in a 3-column grid (Lightning Fast CLI, Type-Safe Config, Plugin Ecosystem, Zero-Config Deploy, Built-in Testing, CI/CD Native). Each has a colored icon, title, and description. Hover reveals a subtle gradient.

6. **Documentation Preview** — "Docs that actually help" — 4 cards linking to Quick Start, API Reference, Configuration, and Plugins. Each has a tag badge and arrow hover effect.

7. **Changelog Timeline** — "Shipping fast, shipping often" — Timeline of 4 versions (v2.4.0 to v2.1.0) with dates, version badges, and bullet-pointed changes. The latest version has an accent-colored indicator.

8. **CTA Section** — "Ready to ship faster?" — Install command with copy button, two CTA buttons (Get Started + Talk to Sales), and a note about the free tier.

9. **Footer** — Logo, description, social links (GitHub, X, Discord), and 4 columns of links (Product, Developers, Company, Legal). Bottom bar with copyright and system status indicator.

10. **Command Palette** — Hidden Easter egg! Press `Cmd+K` (or `Ctrl+K`) to open a search-style command palette with navigation and action shortcuts. Fuzzy search included.

## Components

- **Navbar** (`components/Navbar.tsx`) — Sticky navigation with scroll-aware background blur
- **TerminalHero** (`components/TerminalHero.tsx`) — Hero with typing animation and copy button
- **IntegrationsGrid** (`components/IntegrationsGrid.tsx`) — Partner/integration logo tiles
- **CodeShowcase** (`components/CodeShowcase.tsx`) — Multi-language tabbed code viewer
- **FeaturesGrid** (`components/FeaturesGrid.tsx`) — 6 feature cards in bento grid
- **DocsPreview** (`components/DocsPreview.tsx`) — Documentation preview cards
- **ChangelogTimeline** (`components/ChangelogTimeline.tsx`) — Version history timeline
- **CTASection** (`components/CTASection.tsx`) — Final call-to-action with install command
- **Footer** (`components/Footer.tsx`) — Site footer with links and social
- **CommandPalette** (`components/CommandPalette.tsx`) — Cmd+K command palette Easter egg

## Animations (Raycast-style)

All animations use Framer Motion with custom cubic-bezier easing `[0.23, 1, 0.32, 1]` for spring-like feel:
- Navbar: smooth fade-in with rounded glass-morphism container
- Hero: dramatic staggered fade + slide up + blur-in for each element (badge, headline, subheadline, CTAs, terminal)
- Terminal: real-time typing animation with red/pink blinking cursor
- Code tabs: animated underline indicator (layoutId), smooth content transitions
- Features: staggered blur-in reveal on scroll with colored hover gradients
- Integrations: staggered scale-in with blur on scroll, gradient-border hover effects
- Docs/Changelog: blur-in + slide animations on scroll
- CTA: red glow background with grain texture overlay
- Command Palette: scale + fade overlay with glass-morphism
- **Special effects**: diagonal red gradient beams in hero (like Raycast's 3D shapes), noise/grain texture overlays, section dividers with colored accent lines, animated gradient borders on hover, inset card highlights

## Tech Stack

- Next.js 16 with App Router
- Tailwind CSS 4
- Framer Motion for animations
- TypeScript
- Google Fonts: Space Grotesk, DM Sans, JetBrains Mono

## Recent Changes

- Feb 17, 2026: Redesigned entire page with Raycast.com-inspired color theme and animations — near-black backgrounds, red/pink accents, grain textures, glass-morphism cards, diagonal gradient beams, blur-in scroll animations, section accent line dividers, and animated gradient borders.
- Feb 17, 2026: Built complete DevLaunch landing page with all 10 sections, dark terminal aesthetic, typing animation, code showcase, and Cmd+K command palette Easter egg.

## How to Customize

- **To change the product name**: Update text in Navbar, TerminalHero, CTASection, and Footer
- **To change colors**: Edit the CSS variables in `app/globals.css` (the `:root` section)
- **To change terminal commands**: Edit the `terminalLines` array in `components/TerminalHero.tsx`
- **To change code examples**: Edit the `languages` array in `components/CodeShowcase.tsx`
- **To change features**: Edit the `features` array in `components/FeaturesGrid.tsx`
- **To change integrations**: Edit the `integrations` array in `components/IntegrationsGrid.tsx`
- **To change changelog**: Edit the `changelog` array in `components/ChangelogTimeline.tsx`
- **To add new pages**: Create a folder in `app/` with a `page.tsx` file (e.g., `app/pricing/page.tsx`)
