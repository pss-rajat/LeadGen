# Design Guidelines: B2B Lead Generation SaaS Platform

## Design Approach

**Selected Approach:** Modern B2B SaaS Design System
**Primary References:** Linear (clean data tables), Stripe Dashboard (billing clarity), Notion (intuitive forms)
**Rationale:** This utility-focused platform requires clarity, efficiency, and trust. Users need to quickly search leads, manage subscriptions, and track spending without visual friction.

## Core Design Elements

### Typography
- **Primary Font:** Inter or similar (Google Fonts CDN)
- **Headings:** Font weights 600-700, sizes from text-3xl (hero) down to text-lg (section headers)
- **Body Text:** Font weight 400, text-base (16px) for optimal readability
- **Data Tables:** Font weight 500, text-sm for dense information
- **Numeric Data:** Tabular numbers, font weight 600 for emphasis

### Layout System
- **Spacing Scale:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24
- **Container Max-Width:** max-w-7xl for main content areas, max-w-6xl for forms
- **Grid System:** 12-column grid for dashboards, 2-column for forms, single column for tables
- **Section Padding:** py-12 mobile, py-20 desktop for vertical rhythm

### Component Library

**Navigation**
- Sticky top navigation with logo left, user menu right
- Sidebar navigation for authenticated app (Dashboard, Search Leads, AI Bots, Billing, Admin)
- Breadcrumb navigation for deep pages

**Cards & Containers**
- Rounded corners (rounded-lg)
- Subtle borders with shadow-sm for depth
- Pricing cards with border-2 on hover for emphasis
- Dashboard cards with icon, metric, and trend indicator

**Forms**
- Generous input spacing (p-4)
- Labels above inputs with text-sm font-medium
- Helper text below inputs in text-sm muted
- Inline validation with icon indicators
- Multi-step forms for campaign setup

**Data Tables**
- Sticky header row
- Alternating row backgrounds for readability
- Action buttons (Export, Push to CRM) aligned right
- Inline status badges (Completed, Interested, No Answer)
- Sortable columns with arrow indicators

**Buttons & CTAs**
- Primary: Solid background, rounded-md, px-6 py-3
- Secondary: Border with transparent background
- Destructive: For subscription cancellations
- Icon buttons: Square, rounded-md, p-2

**Modals & Overlays**
- Top-up credit modal: Centered, max-w-md, with amount selection tiles
- Campaign upload: Multi-step modal with progress indicator
- Confirmation dialogs: max-w-sm with clear action buttons

## Page-Specific Layouts

### Landing Page (Public)
**Structure:** Full-width hero, pricing section, testimonials, footer
- **Hero Section:** 80vh height with background gradient overlay, centered content
  - Headline: text-5xl font-bold
  - Subheadline: text-xl with max-w-2xl
  - CTA buttons: [Get Started] primary, [Watch Demo] secondary with play icon
- **Pricing Cards:** 3-column grid (lg:grid-cols-3), centered alignment
  - Lead Search card, Bot Script #1, Bot Script #2
  - Price prominent (text-4xl font-bold), per-unit text (text-sm)
  - Feature list with checkmark icons
- **Testimonials:** 2-column grid with avatar, quote, name, company
- **Footer:** 4-column grid (Company, Product, Resources, Contact)

### Dashboard (Authenticated)
**Layout:** Sidebar (w-64) + Main content area
- **Stats Row:** 4-column grid showing Credits Balance, Total Searches, Active Bots, This Month Cost
  - Large number (text-3xl font-bold), label below (text-sm)
- **Quick Actions:** Card with 3 prominent buttons in row
- **Recent Activity:** Table with last 5 transactions
- **Campaign Performance:** Bar chart placeholder with metrics

### Lead Search Module
**Form Layout:** Single column, max-w-2xl centered
- Industry dropdown, Country dropdown, Job Title input, Keywords textarea
- "Search 100 Leads — $5" button full-width, large (py-4)
- Balance reminder above button: "Current balance: $25.00"

**Results Table:** Full-width with 7 columns
- Export button group (CSV, Excel) top-right
- 100 rows with pagination (10 per page)
- Checkbox column for bulk selection

### AI Voice Bot Module
**Subscription Page:** 2-column comparison (lg:grid-cols-2)
- Script cards with feature lists, subscribe button
- After subscription: Campaign builder with 4-step process
  - Upload CSV (drag-drop zone)
  - Select script (radio cards)
  - Configure settings (form with time picker)
  - Review & launch (summary card)

**Live Dashboard:** Full-width table with filters
- Status filters: All, Completed, In Progress, No Answer
- Metrics cards above table (Calls Made, Leads Generated, Conversion Rate)
- Call status badges with icons

### Billing Page
**Layout:** 2-column (lg:grid-cols-3, balance card spans 2 cols)
- Balance card: Large number display, top-up button
- Transaction table: Date, Description, Amount columns
- Invoice download links with PDF icon

### Admin Panel
**Layout:** Tab navigation at top (Users, Usage, Reports, Settings)
- User table: Email, Balance, Total Spent, Last Active, Actions
- Usage graphs: Line chart for searches over time
- Bot activity: Table with campaign stats

## Images

**Hero Section:** Full-width background image showing professional B2B setting
- Business professionals collaborating or modern office environment
- Dark gradient overlay (from-black/60 to transparent) for text readability
- Buttons with backdrop-blur-sm and semi-transparent background

**Dashboard Illustrations:** Empty state illustrations for:
- No leads found (magnifying glass icon illustration)
- No active campaigns (robot icon illustration)
- No transaction history (receipt icon illustration)

**Pricing Section:** Optional icon illustrations above each pricing card

## Animations
Minimal and purposeful:
- Page transitions: Fade in content (200ms)
- Button hover: Scale slightly (scale-105)
- Card hover: Lift with shadow increase
- Modal entrance: Fade + slide down (300ms)
- NO scroll-triggered animations, NO parallax effects

## Quality Standards
- All forms include validation states and error messages
- Loading states for async actions (skeleton screens for tables)
- Empty states with helpful CTAs
- Responsive breakpoints: sm, md, lg, xl
- Accessible focus states on all interactive elements
- Consistent spacing between all sections (gap-8 for grids, space-y-6 for stacks)