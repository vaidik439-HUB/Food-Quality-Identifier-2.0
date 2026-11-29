# Design System & UI Architecture (Food Quality Identifier 2.0)

## Brand Identity & Palette
- **Deep Forest Green**: `#064E3B`
- **Primary Emerald**: `#087F5B` (hover `#066346`)
- **Fresh Emerald Accent**: `#10B981`
- **Soft Lime Accent**: `#BEF264`
- **Warm Off-White Canvas (Light)**: `#F7F8F5` / Pure White Surface `#FFFFFF` with subtle slate/sage hairline borders
- **Dark Charcoal Ink**: `#18221D` / Muted Secondary Text `#526058`
- **Obsidian Dark Canvas**: `#0B1411` / Elevated Card Surface `#101B17`
- **Semantic Status**:
  - Info Blue: `#2563EB`
  - Warning Amber: `#EA7317`
  - Critical / Error Red: `#BA1A1A` / `#DC2626`

## Typography
- **UI Font**: `Plus Jakarta Sans` (`--font-sans`)
- **Numeric & Metric Font**: `IBM Plex Mono` (`--font-mono`, `tabular-nums`) for scores, timers, dates, FSSAI/GS1 codes, and KPI counters.

## Navigation & Multi-Page Architecture
- **3-Zone Top Bar (`TopNav.tsx`)**:
  - Left: Geometric leaf brand mark + app title linking to `/`.
  - Center: Single-line primary pages (`Home`, `Features`, `How It Works`, `Food Scanner`, `Mobile App`, `About`, plus `My Dashboard` when signed in).
  - Right: Unread notification bell badge (`/notifications`), language selector (`EN` / `HI` / `GU`), dark/light theme toggle, account dropdown (exposing workspace routes `/dashboard`, `/inventory`, `/calendar`, `/history`, `/guides`, `/insights`, `/assistant`, `/business`, `/settings`, `/contact`, and `/admin` for verified admins), prominent `Start Scanning` CTA, and responsive mobile hamburger drawer.
- **Mobile Bottom Navigation (`MobileBottomNav.tsx`)**:
  - Compact `h-14` thumb dock linking directly to `Home`, `Food Scanner`, `Food Inventory`, `Expiry Alerts` (with unread badge), and `My Dashboard`.
- **Standalone Multi-Page Public & Workspace Routes**:
  - Public Marketing & Science: `/`, `/features`, `/how-it-works`, `/mobile-app`, `/about`, `/contact`.
  - Core Tools & Workspace: `/scanner`, `/results`, `/dashboard`, `/inventory` (List / 3-column Grid / Expiry Calendar views), `/calendar`, `/notifications` (horizon filters: Overdue, Today, Tomorrow, Within 3 Days, Within 7 Days), `/history`, `/guides`, `/insights`, `/assistant`, `/business`, `/settings`.
  - Admin Console (`/admin`): Left-sidebar navigation across `Overview`, `Users & Direct Inbox`, `AI Telemetry & Quotas`, `Security Monitoring`, `System Health`, `Feedback`, and `Newsletter`.
- **4-Column Commercial Footer (`SiteFooter.tsx`)**:
  - Columns for Brand + PWA Mobile App shortcut, Platform pages, Kitchen Workspace routes, and Support & Legal links + newsletter signup form.

## Motion & Accessibility Discipline (`<MotionConfig reducedMotion="user">`)
- GPU-composited transforms and opacity transitions only (`EASE_OUT_EXPO`, `SPRING_SNAPPY`).
- Interactive touch targets maintain `>= 40px–44px` height, semantic headings (`<h1>`–`<h3>`), and WCAG 2.2 AA contrast across Light and Obsidian Dark modes.
