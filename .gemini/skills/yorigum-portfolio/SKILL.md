---
name: yorigum-portfolio
description: "Portfolio copy, Next.js technical SEO/GEO, and UI consistency rules for yorigum.xyz (Yohanes Rizky Gumilir, Android Mobile Developer)."
---

# yorigum.xyz Portfolio Skill

Use this skill whenever updating copy, case studies, SEO metadata, JSON-LD, or UI sections in `my-links/`.

## 1. Positioning & Persona
- **Primary role**: Android Mobile Developer in Jakarta specializing in Kotlin, Jetpack Compose, Clean Architecture, Hilt/Koin, Room, and GraphQL/REST.
- **Core production domains**:
  - **Automotive Retail & After-Sales (PT. AGIT / Astra International)**: Salesman (Sales) and Workshop (After-Sales) apps, Asian Technology Excellence Award (Salesman App), maps integration, and an internal multi-protocol mobile printer library supporting `ZPL`, `ESC/POS`, and `CPCL`.
  - **Fintech (Ezeelink Indonesia)**: Mobile KYC verification systems and P2P fintech apps in Kotlin (Android) and Swift (iOS).
  - **Developer Tooling**: **ZEScra** (`/tools/zescra`), a web utility for testing and debugging `ESC/POS` and `ZPL` thermal printer commands.
- **Audio / Music Production**: Secondary creative background; keep primary hero, case studies, and hiring CTAs focused on Android Mobile Developer career opportunities.

## 2. Copywriting & Evidence Rules (`antislop` + `bahasa-inti`)
- **Never invent metrics**: Do not add user counts, percentages (e.g., `90%+`, `99%+`), or FPS claims unless explicitly provided and verified.
- **No AI slop**: Avoid buzzwords (*unlock, elevate, seamless, cutting-edge, revolutionary*) and **never use em dashes (`—`)** in UI copy.
- **Case study structure**: Use **Context (Problem) -> What I Built (Architecture) -> Outcome** for every featured project.
- **Bilingual parity (`/en` and `/id`)**: Keep all sections, eyebrows, card bodies, career achievements, CTAs, and footer text 100% translated into natural Bahasa Indonesia on `/id` (follow `bahasa-website` and `bahasa-seo` rules: active verbs, consistent *Anda*, no Title Case in body lists).

## 3. Next.js Technical SEO & GEO
- **Title tags**: Use `title: { absolute: data.meta.seoTitle }` in `src/app/[lang]/page.tsx` so `layout.tsx`'s `title.template` never double-appends `| Yohanes Rizky Gumilir`.
- **Meta description**: Keep `seoDescription` between 120 and 158 characters per locale.
- **JSON-LD**: Maintain `Person`, `ProfilePage`, and `SoftwareApplication` (ZEScra) schemas in `src/app/[lang]/page.tsx`, matching real `worksFor`, `award`, and `knowsAbout` values.
- **Anchor hygiene**: Every `Navbar` and `Footer` `#` link must target a real section ID (`#stack`, `#case-studies`, `#career`, `#devtools`, `#cta`).

## 4. Design System Locks (`DESIGN.md`)
- **Palette**: Light `#f5f5f7`, Dark `#09090b`, single blue accent (`#0069d2` / `#0071e3` / `#2997ff`). No decorative radial blur orbs.
- **Shapes**: Cards `rounded-2xl`, inputs/chips `rounded-xl`, CTAs `rounded-full`.
- **Verification**: Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` in `my-links/` after every change.
