Build a personal portfolio website for Mohamed Saeed Ali, an IT Systems Administrator and Infrastructure & Security Specialist.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion (scroll and entrance animations)
- next/font (Plus Jakarta Sans + Playfair Display)
- next-themes (dark/light mode)

---

## Design System

Colors:
  --primary:       #185FA5
  --primary-dark:  #0C447C
  --primary-light: #E6F1FB
  --teal:          #0F6E56
  --teal-light:    #E1F5EE
  --bg-warm:       #F1EFE8
  --text-dark:     #2C2C2A
  --text-muted:    #888780

Typography:
  Display headings: Playfair Display Bold (via next/font)
  Body + UI:        Plus Jakarta Sans 400/500 (via next/font)
  Code / badges:    JetBrains Mono (CSS fallback stack)

Spacing scale: 8 / 16 / 24 / 48 / 80px
Border radius:  8px components · 12px cards · 14px large cards
Shadows: none by default · soft on card hover only

Animations (Framer Motion):
  Every section: initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }} transition={{ duration: 0.5 }}
  Stagger child elements with delayChildren: 0.1, staggerChildren: 0.08

---

## Global Layout (layout.tsx)

- Load Plus Jakarta Sans and Playfair Display via next/font/google
- Assign to CSS variables --font-sans and --font-display
- Wrap app in next-themes ThemeProvider (attribute="class", defaultTheme="light")
- Apply scroll-behavior: smooth to <html> in globals.css
- Include all SEO meta tags and JSON-LD schema (see SEO section at bottom)

---

## Site Architecture

Single-page. All sections on one page with smooth scroll anchors:
  #home → #about → #skills → #projects → #experience → #certifications → #testimonials → #contact

---

## SECTION 01 — Navigation (Navbar.tsx)

Sticky top. z-index above all content.

Behavior:
  - At page top: fully transparent, no border, no background
  - On scroll > 50px: white background + 0.5px bottom border (#D3D1C7) + transition

Left: Logo mark — 36×36px rounded square (#0C447C fill), bold monospace "MS" in white,
      followed by "Mohamed Saeed Ali" in 14px Plus Jakarta Sans medium.

Center (desktop): nav links — Home · About · Skills · Projects · Experience · Certifications · Contact
  Each link: 14px, muted color, hover transitions to primary blue, smooth underline on active section

Right: dark/light mode toggle icon button + "Hire Me" filled blue button (small, links to #contact)

Mobile: hamburger icon opens a full-width slide-down drawer with all nav links stacked.
        Drawer closes on link click.

Active section detection: use IntersectionObserver on all section IDs,
  highlight the matching nav link when that section is >50% in viewport.

---

## SECTION 02 — Hero (Hero.tsx)

Full viewport height (min-h-screen). Background: #F1EFE8 (warm off-white).
Split layout: text left 58%, graphic right 42%. Stack vertically on mobile.

Left — content:

  Eyebrow label (12px, all-caps, letter-spacing: 0.15em, muted color):
    "IT SYSTEMS ADMINISTRATOR  ·  INFRASTRUCTURE & SECURITY"

  H1 (Playfair Display Bold, 58–70px, clamp, color #0C447C, line-height 1.1):
    "Building Secure
     Infrastructure
     That Delivers."

  Sub-headline (Plus Jakarta Sans, 18px, color --text-muted, max-width 460px, line-height 1.7):
    "I design, secure, and maintain enterprise Windows Server environments,
     ERP systems, and disaster recovery pipelines for organisations
     that can't afford downtime."

  CTA row (margin-top 40px, gap 16px):
    Primary button: "View My Work →"  — blue filled, links to #projects
    Secondary button: "Download CV"   — outline blue, downloads /Mohamed-Saeed-Ali-CV.pdf

  Availability chip (margin-top 24px):
    Small pill — green dot (8px circle, #0F6E56) + "Available for new opportunities"
    Subtle border, light bg, 12px font

Right — hero graphic (inline SVG, built as HeroGraphic.tsx component):
  Abstract server/network illustration in blue and teal palette.
  Three rounded rectangles representing server units, stacked with slight offset.
  Connecting lines between them with small circle nodes at intersections.
  Nodes animate with a slow pulse (scale 1 → 1.15 → 1, repeat, 2s duration).
  Entire graphic has a slow floating animation (translateY -8px → 8px, 4s ease-in-out loop).
  All animation via Framer Motion. No external image files.

Trust bar (full width, below the split, border-top and border-bottom 0.5px #D3D1C7):
  Background white. Padding 16px 0.
  Label "Core expertise:" in muted 12px on the left.
  Then plain text chips separated by · :
    Windows Server · Active Directory · Sophos Firewall · Veeam B&R · Dynamics AX 2012 · PowerShell
  Animate in with staggered fade (Framer Motion).
  Each chip is a plain <span> — never an image.

---

## SECTION 03 — About (About.tsx)

Background: white. Padding: 80px vertical.
Split layout: left 38% avatar column, right 62% content. Stack on mobile.

Left:
  Avatar circle — 128px diameter.
  Show <img src="/images/avatar.jpg" alt="Mohamed Saeed Ali" /> if file exists,
  fallback to CSS circle with #0C447C background and "MS" initials in white
  Playfair Display 36px centered.
  Blue ring border (4px, #185FA5, 4px offset).

Right:
  H2 (Playfair Display, 36px, #0C447C):
    "I keep critical systems running — and attackers out."

  Three paragraphs (Plus Jakarta Sans 16px, line-height 1.8, --text-dark):

    Para 1:
      "With a Bachelor's in Computer Science & AI from Benha University and
       hands-on experience across help desk, ISP support, and enterprise sysadmin
       roles, I have built a full-stack view of IT infrastructure — from patching
       endpoints to hardening firewalls."

    Para 2:
      "Currently at Star Egypt, I manage a Windows Server environment that includes
       Active Directory, Group Policy, Microsoft Dynamics AX 2012 ERP, and a
       Sophos-protected network. I own the Veeam backup and disaster recovery
       strategy for the organisation."

    Para 3:
      "I am actively expanding into cloud infrastructure and DevOps — because the
       future of systems administration is hybrid."

  Stats row (margin-top 40px, 3 cards side by side, gap 16px):
    Each stat card: #E6F1FB background, 8px radius, 0.5px border #B5D4F4, padding 20px 24px.
    Large number in Playfair Display 32px #0C447C.
    Label in Plus Jakarta Sans 13px muted below.

    Card 1: "3+"  — "Years of experience"
    Card 2: "150+" — "Users supported"
    Card 3: "99.9%" — "Uptime target maintained"

---

## SECTION 04 — Skills (Skills.tsx)

Background: #E6F1FB. Padding: 80px vertical. Centered layout max-width 860px.

SectionHeading component (reusable):
  Small eyebrow label above in teal (12px all-caps muted).
  H2 below in Playfair Display 40px #0C447C.

Eyebrow: "WHAT I WORK WITH"
H2: "My Technical Stack"

Three tab buttons (shadcn Tabs component, centered):
  "Core Skills"  |  "Tools & Platforms"  |  "Currently Learning"

Tab panel content animates in with Framer Motion (opacity 0→1, y 8→0) on tab switch.

Tab 1 — Core Skills:
  Badge grid, 4 columns desktop / 2 columns mobile, gap 10px.
  Each badge: white bg, 0.5px border #B5D4F4, #185FA5 text, 8px radius,
              Plus Jakarta Sans 13px, padding 8px 16px.
  Skills:
    Windows Server Administration, Active Directory, Group Policy,
    Microsoft Dynamics AX 2012, Sophos Firewall, Veeam Backup & Replication,
    Disaster Recovery Planning, Network Security, DNS / DHCP / VPN,
    PowerShell Scripting, Patch Management, Endpoint Protection,
    Remote Support (RDP / AnyDesk), Access Control Management

Tab 2 — Tools & Platforms:
  Same badge style.
  Items:
    Windows Server 2016/2019, Windows 10/11, Ubuntu, CentOS,
    TCP/IP Networking, LAN / WAN, Routing & Switching,
    Sophos XG Firewall, Veeam B&R, Microsoft Dynamics AX 2012,
    Active Directory, Group Policy Objects, RDP, AnyDesk, TeamViewer

Tab 3 — Currently Learning:
  Teal variant badges: #E1F5EE bg, 0.5px border #1D9E75, #085041 text.
  Items:
    Microsoft Azure (AZ-104), Cloud Fundamentals,
    Infrastructure Automation, CI/CD Concepts,
    Containerization Basics, Advanced Linux Administration

---

## SECTION 05 — Projects (Projects.tsx)

Background: white. Padding: 80px vertical.

Eyebrow: "SELECTED WORK"
H2: "What I've Built"

3-card grid (equal columns desktop, stacked mobile, gap 24px).

Each ProjectCard.tsx:
  White background.
  3px solid top border in #185FA5.
  12px border radius.
  Padding 28px.
  Hover: translateY(-4px) + box-shadow (Framer Motion whileHover).

  Inside card (top to bottom):
    Tech badge row (small monospace chips, #F1EFE8 bg, 12px font, gap 6px)
    H3 (Plus Jakarta Sans 18px bold, #0C447C, margin-top 16px)
    Three labeled paragraphs (13px, line-height 1.7):
      "Problem:" label in #185FA5 bold + body text in --text-muted
      "Solution:" label in #185FA5 bold + body text in --text-dark
      "Result:" label in #0F6E56 bold + body text in --text-dark
    "View Details →" link at bottom (14px, #185FA5, no underline, hover underline)

Card 1:
  Badges: Veeam · Windows Server · PowerShell
  H3: "Enterprise Backup & Disaster Recovery"
  Problem: No automated backup strategy — manual processes risked data loss and extended recovery times.
  Solution: Designed and configured Veeam Backup & Replication with automated job scheduling, off-site retention policies, and documented recovery validation procedures.
  Result: Full data protection across all critical systems with tested RTO/RPO compliance and zero data loss incidents.

Card 2:
  Badges: PowerShell · Active Directory · Group Policy
  H3: "Automated User Onboarding System"
  Problem: Manual user provisioning was slow, inconsistent, and regularly caused permission errors on day one.
  Solution: Built a PowerShell script that provisions AD accounts, assigns security groups, configures permissions, and applies GPO — triggered on HR request.
  Result: Reduced onboarding time by approximately 60% and eliminated day-one permission errors entirely.

Card 3:
  Badges: PowerShell · Windows Server · Task Scheduler
  H3: "System Health Monitoring Dashboard"
  Problem: No proactive visibility into CPU, disk, or memory pressure — issues were only caught after user complaints.
  Solution: Developed monitoring scripts tracking resource utilisation across all servers, alerting on threshold breaches, and logging to a centralised daily report.
  Result: Enabled proactive maintenance scheduling and significantly reduced unplanned downtime incidents.

---

## SECTION 06 — Experience (Experience.tsx)

Background: #F1EFE8. Padding: 80px vertical.

Eyebrow: "CAREER HISTORY"
H2: "Career Timeline"

Vertical timeline layout:
  Left side: thin 1px vertical line in #B5D4F4, full height of the section.
  Each entry: blue filled circle (10px) on the line + card to the right.
  Gap between entries: 40px.
  Most recent entry first.

Each TimelineEntry.tsx:
  Date chip above card (12px, muted, monospace).
  White card: 0.5px border #D3D1C7, 12px radius, padding 24px 28px.
  Role title: Plus Jakarta Sans 16px bold #0C447C.
  Company: 14px muted, italic.
  Bullet list (<ul><li>) — Plus Jakarta Sans 14px, --text-dark, line-height 1.7.
  Tech tag row at bottom: small #E6F1FB chips with #185FA5 text, 6px radius.

Entry 1:
  Date: Dec 2025 – Present
  Role: System Administrator / IT Support Specialist
  Company: Star Egypt
  Bullets:
    - Administer Windows Server infrastructure including Active Directory, Group Policy, and domain services
    - Manage Microsoft Dynamics AX 2012 ERP for performance, availability, and secure user access
    - Configure and maintain Sophos Firewall — network policies, VPN connectivity, threat prevention
    - Own Veeam Backup & Replication strategy including automated jobs and recovery validation
    - Apply security hardening, access control policies, and patch management across all systems
    - Provide advanced infrastructure, server, and network support organisation-wide
  Tags: Windows Server · AD · Dynamics AX · Sophos · Veeam · PowerShell

Entry 2:
  Date: Mar 2025 – Sep 2025
  Role: Technical Support Specialist
  Company: Telecoms Egypt
  Bullets:
    - Delivered technical support for residential and business connectivity issues
    - Diagnosed DSL and fiber network faults with high first-call resolution rates
    - Assisted customers with router configuration and network troubleshooting
    - Escalated complex incidents with detailed documentation
  Tags: DSL · Fiber · Router Config · Remote Diagnostics

Entry 3:
  Date: Apr 2024 – Feb 2025
  Role: IT Help Desk Technician
  Company: Modern Chemical
  Bullets:
    - Provided technical support for 150+ users across enterprise departments
    - Managed Active Directory accounts, permissions, and security groups
    - Resolved hardware, software, and network issues on-site and remotely
    - Deployed system updates and endpoint security solutions
  Tags: Active Directory · Endpoint Support · Hardware · Help Desk

Entry 4 (Education — teal accent dot instead of blue):
  Date: 2018 – 2022
  Type: Education
  Degree: Bachelor of Computer Science & Artificial Intelligence
  Institution: Benha University
  Note: Graduation Project — Malware Detection Using AI Techniques · Grade: Excellent

---

## SECTION 07 — Certifications (Certifications.tsx)

Background: white. Padding: 80px vertical.

Eyebrow: "CREDENTIALS"
H2: "Certifications & Education"

Responsive grid: 3 columns desktop / 2 tablet / 1 mobile. Gap 20px.

Each CertCard.tsx:
  White bg, 0.5px border #D3D1C7, 12px radius, padding 20px 24px.
  Top row: colored square icon placeholder (32px, #E6F1FB, #185FA5 center dot) + status chip right-aligned.
  Status chip: "Completed" — #EAF3DE bg #3B6D11 text · "In Progress" — #FAEEDA bg #633806 text.
  Title: Plus Jakarta Sans 15px bold #2C2C2A.
  Subtitle: 13px muted.

Cards:
  1. BSc Computer Science & AI · Benha University · 2022 · Completed
  2. Graduation Project: Malware Detection AI · Grade: Excellent · Completed
  3. Microsoft Azure Fundamentals (AZ-900) · Microsoft · In Progress
  4. Cloud & DevOps Fundamentals · In Progress
  5. Infrastructure Automation · In Progress
  6. Advanced Linux Administration · In Progress

Muted note below grid (14px italic centered):
  "Actively pursuing Microsoft Azure and Sophos certifications to align with
   enterprise infrastructure requirements."

---

## SECTION 08 — Testimonials (Testimonials.tsx)

Background: #E1F5EE (light teal). Padding: 80px vertical.

Eyebrow: "WHAT OTHERS SAY"
H2: "Recommendations"

2-card grid (desktop), stacked (mobile). Gap 24px.

Each card:
  White bg, 3px left border #0F6E56, 12px radius, padding 28px.
  Large decorative opening quote mark (48px, #0F6E56, Playfair Display, aria-hidden).
  Quote text (16px italic #2C2C2A, line-height 1.8).
  Author row (margin-top 20px): initials circle (40px, #E1F5EE, #085041 text) + name bold 14px + title+company muted 13px.

Quote 1:
  "Mohamed's PowerShell automation completely transformed our onboarding process.
   What used to take hours now runs in minutes with zero permission errors."
  — IT Manager · Modern Chemical

Quote 2:
  "Reliable, precise, and always on top of the infrastructure. Mohamed's Veeam
   implementation gave us full confidence in our data protection strategy."
  — Operations Director · Star Egypt

Link below cards (centered, 14px, teal color):
  "View LinkedIn Recommendations →" → https://linkedin.com/in/mohamedelkorady
  target="_blank" rel="noopener noreferrer"

---

## SECTION 09 — Contact (Contact.tsx)

Background: #0C447C (dark navy). White text. Padding: 100px vertical.

Eyebrow (light blue muted, 12px all-caps): "GET IN TOUCH"
H2 (white, Playfair Display 42px): "Let's Work Together"

Sub-headline (light blue-white, 18px, max-width 540px, centered):
  "Looking for a reliable IT Systems Administrator?
   I am open to full-time roles, contract work, and remote opportunities."

Contact details (2-column grid desktop, stacked mobile, margin-top 48px):
  Each row: small icon placeholder (inline SVG circle 20px) + label muted + value white.

  Email:    mohamedelkorady94@gmail.com  (mailto: link, white hover underline)
  Phone:    +20 128 357 5599             (tel: link)
  Phone 2:  +20 102 709 4971             (tel: link)
  LinkedIn: linkedin.com/in/mohamedelkorady (external link, new tab)
  Location: Banha, Egypt

CTA buttons row (margin-top 48px, centered, gap 16px):
  Primary:   "Send Me an Email →"
             — white bg, #0C447C text, hover: #E6F1FB bg
             — href="mailto:mohamedelkorady94@gmail.com"
  Secondary: "Download CV"
             — outline white border, white text, hover: white bg #0C447C text
             — <a href="/Mohamed-Saeed-Ali-IT-Systems-Administrator-CV.pdf" download>

---

## Footer (Footer.tsx)

Background: #042C53 (deepest navy). Padding 32px vertical.
Single row desktop, 3-row stacked mobile.

Left:  "Mohamed Saeed Ali · IT Systems Administrator"  (14px white)
Center: mohamedelkorady94@gmail.com · linkedin.com/in/mohamedelkorady  (13px muted links)
Right: "© 2025 Mohamed Saeed Ali"  (13px muted)

---

## Reusable Components

SectionHeading.tsx — props: eyebrow, heading, centered (bool)
  Eyebrow: 12px all-caps letter-spacing teal, margin-bottom 12px
  Heading: Playfair Display, size passed as prop (default 40px), #0C447C

SkillBadge.tsx    — props: label, variant ("primary" | "teal" | "neutral")
ProjectCard.tsx   — props: badges[], title, problem, solution, result
TimelineEntry.tsx — props: date, role, company, bullets[], tags[], type ("work"|"education")
CertCard.tsx      — props: title, subtitle, status ("completed"|"in-progress")
StatCard.tsx      — props: value, label

---

## SEO — layout.tsx <head>

export const metadata = {
  title: "Mohamed Saeed Ali | IT Systems Administrator & Infrastructure Specialist",
  description:
    "IT Systems Administrator specialising in Windows Server, Active Directory, " +
    "Sophos Firewall, Veeam Backup & Replication, and Microsoft Dynamics AX 2012. " +
    "Available for full-time, contract, and remote opportunities.",
  keywords: [
    "IT Systems Administrator", "Windows Server Administrator",
    "Active Directory Engineer", "Sophos Firewall", "Veeam Backup",
    "Infrastructure Specialist", "Network Security", "PowerShell",
    "Disaster Recovery", "ERP Support", "Microsoft Dynamics AX",
    "Mohamed Saeed Ali"
  ],
  openGraph: {
    title: "Mohamed Saeed Ali — IT Systems Administrator",
    description:
      "3+ years enterprise infrastructure experience. " +
      "Windows Server · AD · Sophos · Veeam. Open to new opportunities.",
    url: "https://yourdomain.com",
    siteName: "Mohamed Saeed Ali Portfolio",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Saeed Ali | IT Systems Administrator",
    description: "Infrastructure & Security Specialist. Open to new opportunities.",
    images: ["/og-cover.jpg"],
  },
  alternates: {
    canonical: "https://yourdomain.com",
  },
};

JSON-LD schema — add inside layout.tsx <body> as a <script type="application/ld+json">:
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Mohamed Saeed Ali",
  "jobTitle": "IT Systems Administrator",
  "description": "Infrastructure and Security Specialist with expertise in Windows Server, Active Directory, Sophos Firewall, and Veeam Backup & Replication.",
  "email": "mohamedelkorady94@gmail.com",
  "telephone": "+201283575599",
  "url": "https://yourdomain.com",
  "sameAs": ["https://linkedin.com/in/mohamedelkorady"],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Banha",
    "addressCountry": "EG"
  },
  "knowsAbout": [
    "Windows Server Administration",
    "Active Directory",
    "Group Policy",
    "Sophos Firewall",
    "Veeam Backup and Replication",
    "Microsoft Dynamics AX 2012",
    "PowerShell Scripting",
    "Network Security",
    "Disaster Recovery",
    "DNS DHCP VPN"
  ],
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Benha University"
  }
}

---

## File Structure

app/
  layout.tsx            ← metadata, fonts, ThemeProvider, JSON-LD
  page.tsx              ← imports all sections in order
  globals.css           ← CSS variables, base styles, smooth scroll

components/
  layout/
    Navbar.tsx
    Footer.tsx
  sections/
    Hero.tsx
    HeroGraphic.tsx     ← inline SVG server illustration
    About.tsx
    Skills.tsx
    Projects.tsx
    Experience.tsx
    Certifications.tsx
    Testimonials.tsx
    Contact.tsx
  ui/
    SectionHeading.tsx
    SkillBadge.tsx
    ProjectCard.tsx
    TimelineEntry.tsx
    CertCard.tsx
    StatCard.tsx

public/
  Mohamed-Saeed-Ali-IT-Systems-Administrator-CV.pdf
  og-cover.jpg          ← 1200×630px OG image
  images/
    avatar.jpg          ← professional headshot (optional, fallback to initials)

---

## Implementation Rules for Codex

1. Run: npx shadcn@latest init — then add: button badge tabs card separator
2. Install: framer-motion next-themes
3. "use client" only on: Navbar (scroll listener + IntersectionObserver),
   Skills (tab state), HeroGraphic (Framer Motion), ProjectCard (whileHover)
   Everything else stays as Server Components
4. CV download: use plain <a href="..." download> — never next/link for file downloads
5. All section IDs match nav hrefs exactly: id="about" ↔ href="#about"
6. Framer Motion entrance: wrap each section's direct children in a motion.div
   with viewport={{ once: true }} so animation fires only once per page load
7. Dark mode: ThemeProvider in layout.tsx, toggle button in Navbar switches
   between light and dark class on <html>. All colors must work in both modes
   using Tailwind dark: variants
8. Fonts: assign to CSS variables in globals.css:
   --font-sans: var(--plus-jakarta-sans)
   --font-display: var(--playfair-display)
   Apply font-family via Tailwind config extension
9. No placeholder library images — use CSS-only avatar fallback and
   inline SVG for the hero graphic
10. All external links: target="_blank" rel="noopener noreferrer"
11. Smooth scroll polyfill not needed — CSS scroll-behavior: smooth on html is sufficient
12. Mobile breakpoints: stack all 2-col layouts at < 768px, reduce font sizes
    using Tailwind responsive prefixes (sm: md: lg:)
13. Do not add any country-specific content, flags, or regional targeting —
    this is a universal personal branding site