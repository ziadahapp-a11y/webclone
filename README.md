# Vercel & Stripe Website Clones

Pixel-perfect clones of [Vercel](https://vercel.com) and [Stripe](https://stripe.com) homepages, built following the methodology from [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template).

## Tech Stack

- **Next.js 15** — App Router, React 19, TypeScript strict
- **Tailwind CSS v4** — utility-first CSS
- **Lucide React** — icons

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with links to both clones |
| `/vercel` | Vercel.com homepage clone |
| `/stripe` | Stripe.com homepage clone |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    page.tsx              # Index with links to both clones
    vercel/page.tsx       # Vercel clone route
    stripe/page.tsx       # Stripe clone route
  components/
    vercel/               # Vercel clone components
      Navbar.tsx
      HeroSection.tsx
      TabsSection.tsx
      FeaturesSection.tsx
      DeploySection.tsx
      AIGatewaySection.tsx
      CTASection.tsx
      Footer.tsx
      icons.tsx
    stripe/               # Stripe clone components
      Navbar.tsx
      HeroSection.tsx
      StatsSection.tsx
      ProductsSection.tsx
      SocialProofSection.tsx
      DeveloperSection.tsx
      CTASection.tsx
      Footer.tsx
      icons.tsx
docs/
  research/               # Component specs (clone-website methodology)
```

## Cloned Sections

### Vercel Clone
- Sticky navbar with scroll effect
- Hero with gradient background and grid lines
- Tabbed content switcher (AI Apps, Web Apps, Ecommerce, etc.)
- Features grid (Framework-Defined Infrastructure, Fluid Compute, AI Gateway)
- Deploy section with terminal demo
- AI Gateway with model leaderboard
- CTA section
- Footer

### Stripe Clone
- Sticky navbar with scroll effect
- Hero with gradient mesh background and wave SVG
- Stats bar (135+ currencies, $1.9tn volume, 99.999% uptime)
- Products section (Payments, Billing, Radar, Issuing, Connect)
- Social proof (case studies + testimonials)
- Developer section with code demo
- CTA section
- Footer
