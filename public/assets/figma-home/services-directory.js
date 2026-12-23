(function () {
  'use strict';

  const ICONS = {
    bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><path d="M9 13h.01"/><path d="M15 13h.01"/><path d="M10 16h4"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="m10 13-2 2 2 2"/><path d="m14 13 2 2-2 2"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19 7 14l9-9 5 5-9 9Z"/><path d="m7 14-4 7 7-4"/><path d="m14 7 3 3"/></svg>',
    api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 14v-2.5a1.5 1.5 0 0 1 3 0V14"/><path d="M7 12.5h3"/><path d="M12.5 14v-4h1.5a1.25 1.25 0 0 1 0 2.5h-1.5"/><path d="M17.5 10v4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polygon points="10 9 16 12 10 15 10 9"/></svg>',
    workflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7"/><path d="M7.5 8l3.5 7.5"/><path d="M16.5 8L13 15.5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    cms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
  };

  const SERVICES = [
    {
      slug: 'ai-automation',
      title: 'AI Automation',
      shortTitle: 'AI Automation',
      icon: 'bot',
      summary: 'Eliminate repetitive manual tasks across sales, support, invoicing, and operations with custom AI pipelines.',
      heroLines: ['Automate Repetitive Work', 'With Reliable AI Systems'],
      heroDesc: 'We connect LLMs, business tools, and custom triggers into dependable automation pipelines that run around the clock and save your team hours every week.',
      listHeading: 'AI Automation Solutions',
      listDesc: 'Focused automation systems engineered to remove operational bottlenecks while keeping human oversight and audit logs built in.',
      pillars: [
        { num: '//01', title: 'Workflow & Ops\nAutomation', desc: 'Automate CRM updates, invoicing, onboarding, lead routing, and reporting across the tools your team already relies on every day.' },
        { num: '//02', title: 'Document & Data\nProcessing', desc: 'Extract structured fields from invoices, PDFs, forms, and emails automatically with validation checks and clean database sync.' },
        { num: '//03', title: 'AI Support &\nTriage Pipelines', desc: 'Smart intake routing, draft replies, ticket summarization, and knowledge-base retrieval that cut response times without sacrificing quality.' }
      ],
      journeyHeading: 'How we automate your workflows',
      journeyDesc: 'Every automation ships with error handling, monitoring, and safe fallback paths so operations never stall.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Workflow Audit & Mapping', bullets: ['Identify high-friction repetitive tasks with the strongest time-savings ROI.', 'Map data sources, permissions, approval gates, and failure fallbacks.'] },
        { num: '//02', time: 'Week 2–3', title: 'Pipeline & Prompt Engineering', bullets: ['Build structured automation flows using APIs, webhooks, and vetted LLM prompts.', 'Add deterministic validation layers so outputs remain accurate and consistent.'] },
        { num: '//03', time: 'Week 4', title: 'Testing & Team Rollout', bullets: ['Shadow-test against real historical cases before turning on live execution.', 'Deliver clear dashboards, runbooks, and alert hooks for your operations team.'] },
        { num: '//04', time: 'Ongoing', title: 'Monitoring & Optimization', bullets: ['Track token usage, run latency, and edge cases automatically.', 'Refine prompts and add new automated branches as your volume grows.'] }
      ],
      capHeading: 'Our Capabilities in\nAI Automation',
      capabilities: [
        { icon: 'bot', title: 'LLM Workflow Pipelines', desc: 'Structured prompting, classification, extraction, and summarization connected directly to production apps.' },
        { icon: 'workflow', title: 'CRM & Ops Sync', desc: 'Two-way automation linking HubSpot, Notion, Slack, email, sheets, and billing suites reliably.' },
        { icon: 'cms', title: 'PDF & Invoice Parsing', desc: 'Automated document OCR and schema extraction into clean ERP, database, or accounting records.' },
        { icon: 'shield', title: 'Human-in-the-Loop Gates', desc: 'Approval queues, audit trails, and role permissions before critical customer or financial actions run.' },
        { icon: 'gauge', title: 'Retries & Monitoring', desc: 'Dead-letter queues, structured logging, and instant alerts so failed runs are never silently dropped.' },
        { icon: 'spark', title: 'Knowledge Retrieval (RAG)', desc: 'Grounded answers pulled strictly from your internal docs, SOPs, and product databases.' }
      ]
    },
    {
      slug: 'web-development',
      title: 'Web development',
      shortTitle: 'Web development',
      icon: 'web',
      summary: 'High-performance marketing sites, web apps, and SaaS platforms built with clean, maintainable architecture.',
      heroLines: ['Build Scalable Web Apps', 'Without Hiring Headcount'],
      heroDesc: 'We design, engineer, and launch fast, SEO-ready websites and full-stack web applications tailored for startups and growing product teams.',
      listHeading: 'Web Development Services',
      listDesc: 'Clean, modern engineering built around speed, Core Web Vitals, accessibility, and long-term maintainability.',
      pillars: [
        { num: '//01', title: 'Marketing & Launch\nWebsites', desc: 'Pixel-true, conversion-focused websites built to match your brand design with blazing load times and clean technical SEO.' },
        { num: '//02', title: 'Full-Stack SaaS &\nDashboards', desc: 'Interactive customer portals, admin consoles, and multi-tenant web applications engineered for clarity and reliability.' },
        { num: '//03', title: 'E-Commerce &\nBooking Platforms', desc: 'Custom checkout flows, inventory management, subscription billing, and resilient peak-traffic performance.' }
      ],
      journeyHeading: 'The web build journey, from idea to launch',
      journeyDesc: 'Transparent weekly progress from scoping and architecture through QA and production deployment.',
      phases: [
        { num: '//01', time: 'Week 1–2', title: 'Discovery & Architecture', bullets: ['Align on page structure, user flows, technical stack, and SEO requirements.', 'Finalize data models, integrations, and milestone schedule upfront.'] },
        { num: '//02', time: 'Week 3–6', title: 'Core Web Development', bullets: ['Build responsive, pixel-true interfaces and scalable backend endpoints.', 'Share weekly staging previews so your team reviews live progress early.'] },
        { num: '//03', time: 'Week 7–8', title: 'QA, Speed & Launch', bullets: ['Cross-browser testing, accessibility audit, and Lighthouse 95+ optimization.', 'Zero-downtime deployment, DNS setup, analytics, and clean handover docs.'] },
        { num: '//04', time: 'Ongoing', title: 'Scale & Support', bullets: ['Continuous performance monitoring, security updates, and bug prevention.', 'Ship new features and landing pages quickly as your product evolves.'] }
      ],
      capHeading: 'Our Capabilities in\nWeb Development',
      capabilities: [
        { icon: 'web', title: 'Responsive Web Apps', desc: 'Pixel-sharp layouts crafted across desktop, tablet, and mobile viewports with zero visual regressions.' },
        { icon: 'code', title: 'React, Next.js & TypeScript', desc: 'Modern component architecture delivering clean codebases that internal teams love to maintain.' },
        { icon: 'database', title: 'Backend & Databases', desc: 'Reliable Node.js APIs, PostgreSQL/Firestore schemas, background jobs, and structured caching.' },
        { icon: 'gauge', title: 'Core Web Vitals', desc: 'Image optimization, code splitting, and edge delivery targeting 95+ Lighthouse performance.' },
        { icon: 'eye', title: 'Technical SEO', desc: 'Semantic HTML, Open Graph cards, canonicals, sitemaps, and clean structured schema markup.' },
        { icon: 'rocket', title: 'CI/CD & Cloud Hosting', desc: 'Automated build pipelines, staging previews, and reliable zero-downtime cloud deployments.' }
      ]
    },
    {
      slug: 'ui-ux-design',
      title: 'UI/UX design',
      shortTitle: 'UI/UX design',
      icon: 'pen',
      summary: 'User-centered product interfaces, wireframes, interactive prototypes, and scalable Figma design systems.',
      heroLines: ['Design Digital Products', 'People Actually Enjoy Using'],
      heroDesc: 'We turn complex product requirements into clear user journeys, crisp Figma interfaces, and reusable component systems ready for engineering.',
      listHeading: 'UI/UX Design Services',
      listDesc: 'Thoughtful research, hierarchy, and visual craft focused on clarity, usability, and measurable conversion.',
      pillars: [
        { num: '//01', title: 'UX Research &\nUser Flows', desc: 'Audit friction points, map core tasks, and structure clean information architecture before a single screen is styled.' },
        { num: '//02', title: 'Product & Web\nInterface Design', desc: 'Modern, high-contrast web apps, dashboards, and landing pages crafted with disciplined typography and spacing math.' },
        { num: '//03', title: 'Design Systems &\nPrototypes', desc: 'Tokenized Figma libraries, responsive variants, and clickable prototypes that accelerate developer handoff.' }
      ],
      journeyHeading: 'From rough idea to dev-ready Figma',
      journeyDesc: 'Collaborative design sprints with direct founder and engineering alignment at every milestone.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Discovery & Wireframes', bullets: ['Stakeholder alignment, competitor audit, and key task flow mapping.', 'Low-fidelity wireframes to validate layout structure fast.'] },
        { num: '//02', time: 'Week 2–3', title: 'Visual Direction & UI', bullets: ['Establish typography, color system, elevation rules, and core screens.', 'Design desktop and mobile breakpoints side by side for consistency.'] },
        { num: '//03', time: 'Week 4', title: 'Interactive Prototyping', bullets: ['Connect clickable user flows for internal testing and stakeholder sign-off.', 'Refine micro-interactions, empty states, and edge-case screens.'] },
        { num: '//04', time: 'Week 5', title: 'Design System Handoff', bullets: ['Organize tokens, components, auto-layout rules, and asset exports.', 'Support engineers during QA so the live build matches every pixel.'] }
      ],
      capHeading: 'Our Capabilities in\nUI/UX Design',
      capabilities: [
        { icon: 'pen', title: 'Figma Design Systems', desc: 'Reusable component libraries with variables, states, and strict responsive auto-layout grids.' },
        { icon: 'eye', title: 'UX Audits & Redesigns', desc: 'Identify drop-offs in existing products and streamline navigation, forms, and onboarding.' },
        { icon: 'web', title: 'SaaS Dashboard Design', desc: 'Dense tables, charts, filters, and workflows designed for calm readability under real data.' },
        { icon: 'phone', title: 'Mobile App UI/UX', desc: 'Thumb-friendly iOS and Android flows following native ergonomics and clean motion cues.' },
        { icon: 'layers', title: 'Clickable Prototypes', desc: 'Interactive flows ready for investor pitches, usability validation, and team alignment.' },
        { icon: 'shield', title: 'WCAG Accessibility', desc: 'Disciplined color contrast, legible type scale, focus indicators, and clear keyboard states.' }
      ]
    },
    {
      slug: 'api-integration',
      title: 'API integration',
      shortTitle: 'API integration',
      icon: 'api',
      summary: 'Connect payment gateways, CRMs, ERPs, webhooks, and custom REST/GraphQL services securely and reliably.',
      heroLines: ['Connect Your Tools Into', 'One Seamless Architecture'],
      heroDesc: 'We architect, build, and harden REST/GraphQL APIs, payment flows, webhooks, and third-party syncs so your systems share data accurately in real time.',
      listHeading: 'API Integration Services',
      listDesc: 'Resilient backend bridges built with retries, idempotency, rate-limit handling, and clean documentation.',
      pillars: [
        { num: '//01', title: 'Payment & Billing\nIntegrations', desc: 'Stripe, SSLCommerz, bKash, subscriptions, invoices, refunds, and webhook reconciliation with strict audit integrity.' },
        { num: '//02', title: 'CRM, ERP & SaaS\nConnectors', desc: 'Sync customers, orders, leads, and inventory cleanly across HubSpot, Salesforce, Slack, Shopify, and internal tools.' },
        { num: '//03', title: 'Custom REST &\nGraphQL APIs', desc: 'Clean, versioned API layers with typed schemas, pagination, caching, and developer-ready OpenAPI docs.' }
      ],
      journeyHeading: 'Safe, reliable integration delivery',
      journeyDesc: 'Zero lost events, zero duplicate charges, and full visibility from sandbox to production.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Contract & Auth Planning', bullets: ['Inspect external API limits, payload formats, OAuth scopes, and webhook events.', 'Define canonical data mapping and conflict-resolution rules.'] },
        { num: '//02', time: 'Week 2–3', title: 'Build & Error Handling', bullets: ['Implement typed service adapters, idempotent handlers, and retry backoff.', 'Isolate credentials securely in server-side environment configs.'] },
        { num: '//03', time: 'Week 4', title: 'Sandbox & Load Verification', bullets: ['Test happy paths, partial failures, expired tokens, and duplicate webhooks.', 'Verify reconciliation accuracy with automated integration checks.'] },
        { num: '//04', time: 'Ongoing', title: 'Observability & Updates', bullets: ['Alert immediately on failed syncs or upstream deprecation notices.', 'Keep SDKs and API versions updated without disrupting live traffic.'] }
      ],
      capHeading: 'Our Capabilities in\nAPI Integration',
      capabilities: [
        { icon: 'api', title: 'REST & GraphQL Layers', desc: 'Well-structured endpoints with strict input validation, versioning, and fast query tuning.' },
        { icon: 'share', title: 'Webhook Pipelines', desc: 'Signature-verified event receivers with deduplication, queuing, and guaranteed delivery.' },
        { icon: 'database', title: 'Two-Way Data Sync', desc: 'Scheduled and real-time synchronization keeping CRMs, ERPs, and internal DBs aligned.' },
        { icon: 'lock', title: 'OAuth 2.0 & API Security', desc: 'Secure token refresh, scoped permissions, encrypted secrets, and rate-limit protection.' },
        { icon: 'gauge', title: 'Payment Reconciliation', desc: 'Accurate checkout, subscription lifecycle, invoice state, and failed-payment recovery.' },
        { icon: 'cms', title: 'Clear API Documentation', desc: 'OpenAPI specs, example payloads, and runbooks for easy internal handover.' }
      ]
    },
    {
      slug: 'app-development',
      title: 'App Development',
      shortTitle: 'App Development',
      icon: 'phone',
      summary: 'Native-feeling iOS, Android, and cross-platform mobile apps engineered for smooth performance and growth.',
      heroLines: ['Launch Mobile Apps That', 'Feel Fast on Every Device'],
      heroDesc: 'From MVP validation to full production scale, we design and ship responsive mobile applications connected to dependable cloud backends.',
      listHeading: 'App Development Services',
      listDesc: 'Smooth navigation, offline resilience, push notifications, and clean release pipelines for iOS and Android.',
      pillars: [
        { num: '//01', title: 'Cross-Platform\nMobile Apps', desc: 'Unified codebases delivering native-feeling speed and consistent UI across both iOS and Android simultaneously.' },
        { num: '//02', title: 'Consumer & Field\nOperations Apps', desc: 'Booking platforms, delivery trackers, health/fitness companions, and internal workforce apps built for real-world use.' },
        { num: '//03', title: 'Cloud Backend &\nApp Store Launch', desc: 'Realtime sync, authentication, push alerts, analytics, and complete App Store / Play Store submission support.' }
      ],
      journeyHeading: 'From concept to App Store release',
      journeyDesc: 'Built for smooth gestures, low battery drain, and predictable release updates.',
      phases: [
        { num: '//01', time: 'Week 1–2', title: 'Product Spec & Prototype', bullets: ['Define MVP features, core mobile navigation, and offline expectations.', 'Validate screen flows with a tappable Figma prototype on real devices.'] },
        { num: '//02', time: 'Week 3–7', title: 'App & API Engineering', bullets: ['Develop smooth screens, state management, push alerts, and backend APIs.', 'Ship weekly TestFlight and internal Android preview builds.'] },
        { num: '//03', time: 'Week 8–9', title: 'Device QA & Submission', bullets: ['Test across screen sizes, poor networks, permissions, and edge states.', 'Prepare store screenshots, privacy policies, and store review approvals.'] },
        { num: '//04', time: 'Ongoing', title: 'Updates & Growth', bullets: ['Monitor crash reports, retention funnels, and frame-rate performance.', 'Roll out new OS updates and feature iterations smoothly.'] }
      ],
      capHeading: 'Our Capabilities in\nApp Development',
      capabilities: [
        { icon: 'phone', title: 'iOS & Android Delivery', desc: 'Cross-platform mobile apps engineered with crisp native gestures and smooth transitions.' },
        { icon: 'database', title: 'Offline-First Sync', desc: 'Local caching and queued mutations so apps stay reliable even on unstable connections.' },
        { icon: 'lock', title: 'Auth & Biometrics', desc: 'Secure login, token storage, OTP/social sign-in, and Face ID / fingerprint readiness.' },
        { icon: 'share', title: 'Push & Realtime Updates', desc: 'Timely notifications, live order tracking, chat updates, and background refresh.' },
        { icon: 'gauge', title: 'Performance Tuning', desc: 'Fast startup, lean bundle size, smooth 60fps lists, and careful memory management.' },
        { icon: 'rocket', title: 'Store Release Ops', desc: 'Automated signing, TestFlight/Play Console pipelines, and staged rollout management.' }
      ]
    },
    {
      slug: 'brand-design',
      title: 'Brand Design',
      shortTitle: 'Brand Design',
      icon: 'layers',
      summary: 'Strategic brand identities, logo systems, color palettes, typography, and launch-ready visual guidelines.',
      heroLines: ['Build a Brand Identity', 'That Stands Out Clearly'],
      heroDesc: 'In partnership with Fivro Studio, we craft cohesive visual identities—logos, typography, color systems, and guidelines built to scale across web, product, and print.',
      listHeading: 'Brand Design Services',
      listDesc: 'Distinctive, memorable brand systems engineered for digital clarity and consistent execution everywhere.',
      pillars: [
        { num: '//01', title: 'Visual Identity &\nLogo Systems', desc: 'Primary marks, monograms, lockups, and favicon suites engineered to stay razor-sharp from mobile icons to billboards.' },
        { num: '//02', title: 'Brand Guidelines &\nDesign Language', desc: 'Complete rules for color contrast, typography hierarchy, grid proportions, photography style, and tone of voice.' },
        { num: '//03', title: 'Launch & Collateral\nAssets', desc: 'Pitch decks, social templates, packaging layouts, business cards, and cohesive marketing assets ready to publish.' }
      ],
      journeyHeading: 'Crafting a distinctive brand system',
      journeyDesc: 'Structured creative direction grounded in your positioning and target audience.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Positioning & Audit', bullets: ['Clarify audience, brand personality, differentiation, and visual goals.', 'Review competitor landscape to carve out clean visual territory.'] },
        { num: '//02', time: 'Week 2', title: 'Concept Directions', bullets: ['Present distinct identity concepts applied to real web and mobile mockups.', 'Refine typography, mark geometry, and palette contrast with feedback.'] },
        { num: '//03', time: 'Week 3', title: 'System Expansion', bullets: ['Build full logo variations, icon rules, social kits, and deck templates.', 'Ensure digital accessibility and print-ready color profiles.'] },
        { num: '//04', time: 'Week 4', title: 'Brand Book & Assets', bullets: ['Deliver organized SVG/PNG/PDF exports and a clear brand manual.', 'Smooth handoff straight into our web and UI/UX engineering team.'] }
      ],
      capHeading: 'Our Capabilities in\nBrand Design',
      capabilities: [
        { icon: 'layers', title: 'Logo & Mark Suites', desc: 'Versatile wordmarks, symbols, dark/light lockups, and crisp vector app icons.' },
        { icon: 'palette', title: 'Color & Type Systems', desc: 'Intentional palettes and expressive font pairings tuned for digital and print clarity.' },
        { icon: 'cms', title: 'Brand Guideline Books', desc: 'Actionable rules covering spacing, imagery, dos/don’ts, and layout rhythm.' },
        { icon: 'web', title: 'Digital & Social Kits', desc: 'Ready-to-use Open Graph banners, profile graphics, and modular post templates.' },
        { icon: 'pen', title: 'Pitch Decks & Collateral', desc: 'Investor decks, brochures, stationery, and presentation templates built to convert.' },
        { icon: 'spark', title: 'Rebranding & Refresh', desc: 'Modernize legacy identities while preserving the trust and equity you already earned.' }
      ]
    },
    {
      slug: 'motion-graphics',
      title: 'Motion Graphics',
      shortTitle: 'Motion Graphics',
      icon: 'video',
      summary: 'High-retention product explainers, UI animations, logo reveals, and social launch videos engineered to convert.',
      heroLines: ['Bring Your Brand & Product', 'To Life Through Motion'],
      heroDesc: 'We produce crisp motion graphics, product launch films, UI demos, and animated web micro-interactions that capture attention in the first three seconds.',
      listHeading: 'Motion Graphics Services',
      listDesc: 'Clean pacing, sharp typography, and polished sound design tailored for product launches, ads, and websites.',
      pillars: [
        { num: '//01', title: 'Product Launch &\nExplainer Videos', desc: 'Turn complex SaaS and tech features into crisp, high-retention stories that buyers understand immediately.' },
        { num: '//02', title: 'UI & Feature\nAnimations', desc: 'Clean animated product walkthroughs, interactive demos, and smooth looping graphics for hero sections and decks.' },
        { num: '//03', title: 'Logo Reveals &\nSocial Ad Edits', desc: 'Scroll-stopping vertical reels, kinetic typography ads, and signature brand motion cues optimized for every channel.' }
      ],
      journeyHeading: 'From script to final graded render',
      journeyDesc: 'Tight creative milestones so messaging, pacing, and sound align perfectly.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Script & Storyboard', bullets: ['Craft strong 0–3 second visual hooks, clear copy, and voiceover script.', 'Lock scene-by-scene storyboard pacing before animation begins.'] },
        { num: '//02', time: 'Week 2', title: 'Styleframes & Assets', bullets: ['Design key frames matching your exact brand typography and colors.', 'Prepare layered UI vectors, illustrations, and motion assets.'] },
        { num: '//03', time: 'Week 3', title: 'Animation & Sound Sync', bullets: ['Animate smooth easing curves, transitions, and kinetic text.', 'Mix foley SFX, balanced voiceover, and licensed music beds.'] },
        { num: '//04', time: 'Week 4', title: 'Color & Multi-Format Export', bullets: ['Final polish, crisp color grading, and captions/subtitles.', 'Export optimized 16:9, 1:1, 9:16, WebM, and lightweight web loops.'] }
      ],
      capHeading: 'Our Capabilities in\nMotion Graphics',
      capabilities: [
        { icon: 'video', title: 'Product Launch Films', desc: 'High-impact videos showcasing your product value clearly on homepages and launch days.' },
        { icon: 'spark', title: 'Kinetic Typography', desc: 'Sharp animated headlines and callouts synced naturally to music and narration.' },
        { icon: 'web', title: 'Interactive Web Loops', desc: 'Lightweight MP4/WebM/Lottie animations crafted to keep pages crisp and fast.' },
        { icon: 'layers', title: 'Logo & Brand Stingers', desc: 'Signature animated intros, outros, and lower thirds for video consistency.' },
        { icon: 'pen', title: 'Script & Storyboarding', desc: 'Structured storytelling focused on viewer retention and clear conversion CTAs.' },
        { icon: 'gauge', title: 'Sound Design & Grading', desc: 'Broadcast-balanced audio mixes and filmic color correction for polished delivery.' }
      ]
    },
    {
      slug: 'ai-agents-workflows',
      title: 'AI Agents & Workflows',
      shortTitle: 'AI Agents & Workflows',
      icon: 'workflow',
      summary: 'Multi-step autonomous AI agents with tool calling, memory, approvals, and real business integrations.',
      heroLines: ['Deploy Smart AI Agents', 'With Real Business Guardrails'],
      heroDesc: 'We engineer multi-step AI agents that read context, call your APIs safely, collaborate with your team, and execute structured tasks reliably.',
      listHeading: 'AI Agents & Workflows',
      listDesc: 'Production-grade agent orchestration with clear tool schemas, guardrails, and measurable reliability.',
      pillars: [
        { num: '//01', title: 'Multi-Step Tool-\nCalling Agents', desc: 'Autonomous assistants that query databases, draft quotes, update tickets, and trigger internal APIs with strict schemas.' },
        { num: '//02', title: 'Sales & Support\nCopilots', desc: 'Context-aware agents trained on your SOPs and CRM history to qualify leads, summarize calls, and draft replies.' },
        { num: '//03', title: 'Evaluation &\nSafety Controls', desc: 'Automated test suites, confidence thresholds, spending caps, and human approval checkpoints built in from day one.' }
      ],
      journeyHeading: 'Designing dependable agent workflows',
      journeyDesc: 'Built for real business reliability—not fragile demo prompts.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Scope & Tool Design', bullets: ['Define exact agent responsibilities, boundaries, and allowed API tools.', 'Document edge cases requiring escalation to human teammates.'] },
        { num: '//02', time: 'Week 2–3', title: 'Orchestration & Memory', bullets: ['Build structured multi-step workflows, state persistence, and tool validation.', 'Connect internal docs via clean vector/keyword retrieval pipelines.'] },
        { num: '//03', time: 'Week 4', title: 'Eval Suite & Guardrails', bullets: ['Benchmark accuracy, hallucinations, latency, and cost on test datasets.', 'Add rate limits, permissions, and audit logging before rollout.'] },
        { num: '//04', time: 'Ongoing', title: 'Tuning & Expansion', bullets: ['Review real conversation traces and continuously tighten tool logic.', 'Add new skills and integrations as your team delegates more work.'] }
      ],
      capHeading: 'Our Capabilities in\nAI Agents & Workflows',
      capabilities: [
        { icon: 'workflow', title: 'Multi-Agent Routing', desc: 'Specialized worker agents coordinated cleanly across research, drafting, and execution.' },
        { icon: 'api', title: 'Strict Tool Calling', desc: 'Typed JSON function schemas connecting agents safely to real REST/GraphQL endpoints.' },
        { icon: 'database', title: 'Memory & Context', desc: 'Persistent session state and customer history for relevant, grounded interactions.' },
        { icon: 'shield', title: 'Guardrails & Approvals', desc: 'Input sanitization, output checks, spend limits, and human-in-the-loop sign-off.' },
        { icon: 'eye', title: 'Trace Observability', desc: 'Inspect every tool call, token cost, decision step, and fallback event easily.' },
        { icon: 'spark', title: 'Custom Eval Harnesses', desc: 'Repeatable regression checks protecting agent accuracy as models or prompts evolve.' }
      ]
    },
    {
      slug: 'custom-frontend-stack',
      title: 'Custom Frontend & Stack',
      shortTitle: 'Custom Frontend & Stack',
      icon: 'code',
      summary: 'Modern React, Next.js, TypeScript, and Tailwind engineering tailored for extreme speed and precision.',
      heroLines: ['Pixel-True Frontend Craft', 'Engineered for Pure Speed'],
      heroDesc: 'We build responsive, accessible, component-driven frontend architectures that translate approved Figma designs into razor-sharp production code.',
      listHeading: 'Custom Frontend & Stack',
      listDesc: 'Clean modular engineering with strict TypeScript types, reusable UI primitives, and silky interactions.',
      pillars: [
        { num: '//01', title: 'Figma-to-Code\nPrecision', desc: 'Exact spacing math, responsive breakpoints, typography rhythm, and crisp motion matching your approved design.' },
        { num: '//02', title: 'Component Library &\nArchitecture', desc: 'Reusable React/TypeScript UI systems, state management patterns, and clean folder structures built to scale.' },
        { num: '//03', title: 'Speed & Legacy\nModernization', desc: 'Refactor sluggish frontends onto modern stacks to cut bundle size, improve stability, and boost Core Web Vitals.' }
      ],
      journeyHeading: 'How we engineer your frontend stack',
      journeyDesc: 'Zero shortcuts, clean PRs, and maintainable TypeScript code from start to finish.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Stack & Design Audit', bullets: ['Audit design tokens, responsive rules, routing needs, and performance goals.', 'Configure TypeScript, linting, styling tokens, and build tooling cleanly.'] },
        { num: '//02', time: 'Week 2–4', title: 'UI Primitives & Pages', bullets: ['Build accessible core components, navigation, modals, forms, and layouts.', 'Wire real API states including loading skeletons, errors, and empty views.'] },
        { num: '//03', time: 'Week 5', title: 'Polish & Cross-Device QA', bullets: ['Fine-tune subtle hover/scroll transitions and verify mobile responsiveness.', 'Eliminate layout shifts, dead code, and accessibility issues.'] },
        { num: '//04', time: 'Week 6', title: 'Handover & Docs', bullets: ['Ship clean production builds with clear component documentation.', 'Train your engineers on patterns so future features stay consistent.'] }
      ],
      capHeading: 'Our Capabilities in\nCustom Frontend & Stack',
      capabilities: [
        { icon: 'code', title: 'React & Next.js', desc: 'Server/client rendering strategies chosen deliberately for SEO and snappy UX.' },
        { icon: 'layers', title: 'TypeScript & Tailwind', desc: 'Strongly typed components and disciplined utility-token styling with zero bloat.' },
        { icon: 'gauge', title: 'Bundle Optimization', desc: 'Tree-shaking, lazy loading, responsive images, and sub-second interactive loads.' },
        { icon: 'pen', title: 'Micro-Interactions', desc: 'Smooth CSS transitions, keyboard shortcuts, and GPU-friendly motion cues.' },
        { icon: 'shield', title: 'A11y & Semantics', desc: 'Proper ARIA roles, focus traps, contrast checks, and screen-reader-friendly markup.' },
        { icon: 'web', title: 'Cross-Browser QA', desc: 'Verified consistency across Chrome, Safari, Firefox, Edge, iOS, and Android.' }
      ]
    },
    {
      slug: 'cms-dynamic-sites',
      title: 'CMS & Dynamic Sites',
      shortTitle: 'CMS & Dynamic Sites',
      icon: 'cms',
      summary: 'Headless CMS setups and dynamic content platforms so your team publishes pages without touching code.',
      heroLines: ['Publish & Scale Content', 'Without Waiting on Developers'],
      heroDesc: 'We build fast, structured CMS platforms—blogs, case studies, landing pages, and directories—that empower marketing teams to update content effortlessly.',
      listHeading: 'CMS & Dynamic Site Services',
      listDesc: 'Flexible content schemas paired with blazing-fast frontend delivery and built-in SEO controls.',
      pillars: [
        { num: '//01', title: 'Headless CMS\nArchitecture', desc: 'Structured content models in modern CMS platforms connected seamlessly to fast static or dynamic frontends.' },
        { num: '//02', title: 'Dynamic Blogs &\nCase Studies', desc: 'Filterable resource hubs, portfolios, team directories, and job boards with live previews and clean URLs.' },
        { num: '//03', title: 'SEO & Editorial\nWorkflows', desc: 'Built-in meta fields, redirects, sitemaps, drafts, role permissions, and instant publishing pipelines.' }
      ],
      journeyHeading: 'Building your dynamic content engine',
      journeyDesc: 'Clean editorial experience behind the scenes and fast cached pages for visitors.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Content Modeling', bullets: ['Map collections, reusable page blocks, taxonomies, and editor roles.', 'Plan clean URL structures, redirects, and SEO metadata fields.'] },
        { num: '//02', time: 'Week 2–3', title: 'CMS & Template Build', bullets: ['Configure CMS collections, preview webhooks, and media optimization.', 'Connect structured fields directly to responsive frontend templates.'] },
        { num: '//03', time: 'Week 4', title: 'Migration & Testing', bullets: ['Import existing articles/pages cleanly with zero broken links.', 'Verify draft previews, instant rebuilds, and dynamic search/filtering.'] },
        { num: '//04', time: 'Week 5', title: 'Training & Launch', bullets: ['Record concise walkthroughs so editors publish confidently on day one.', 'Monitor cache invalidation, sitemaps, and search indexing health.'] }
      ],
      capHeading: 'Our Capabilities in\nCMS & Dynamic Sites',
      capabilities: [
        { icon: 'cms', title: 'Flexible Content Models', desc: 'Reusable sections for landing pages, articles, FAQs, pricing, and team bios.' },
        { icon: 'eye', title: 'Draft & Live Previews', desc: 'Editors preview changes inside the real layout safely before publishing.' },
        { icon: 'gauge', title: 'Edge Caching & ISR', desc: 'Instant global page loads that refresh automatically when content changes.' },
        { icon: 'web', title: 'Dynamic Filtering', desc: 'Fast category filters, tag navigation, search bars, and pagination built right in.' },
        { icon: 'lock', title: 'Editorial Permissions', desc: 'Separate author, reviewer, and admin roles protecting production pages.' },
        { icon: 'rocket', title: 'SEO Automation', desc: 'Dynamic Open Graph images, canonical URLs, JSON-LD schema, and XML sitemaps.' }
      ]
    },
    {
      slug: 'security-auth',
      title: 'Security & Auth',
      shortTitle: 'Security & Auth',
      icon: 'shield',
      summary: 'Role-based access, authentication flows, encrypted sessions, input validation, and production hardening.',
      heroLines: ['Protect Users & Data With', 'Production-Grade Security'],
      heroDesc: 'We implement rock-solid authentication, role-based permissions, secure API handling, and thorough security hardening across web and mobile apps.',
      listHeading: 'Security & Auth Services',
      listDesc: 'Defense-in-depth engineering protecting accounts, customer records, payments, and API endpoints.',
      pillars: [
        { num: '//01', title: 'Authentication &\nSession Systems', desc: 'OAuth 2.0, SSO, email/password with MFA, magic links, and secure HTTP-only session management.' },
        { num: '//02', title: 'RBAC & Multi-Tenant\nPermissions', desc: 'Fine-grained admin, manager, and member access rules enforced strictly on both server and database layers.' },
        { num: '//03', title: 'Security Audits &\nHardening', desc: 'Close XSS, CSRF, injection, IDOR, and misconfiguration gaps with headers, rate limiting, and secret hygiene.' }
      ],
      journeyHeading: 'Hardening your app from edge to database',
      journeyDesc: 'Practical, thorough engineering that eliminates vulnerabilities without slowing users down.',
      phases: [
        { num: '//01', time: 'Week 1', title: 'Threat & Access Audit', bullets: ['Review auth flows, token storage, database rules, and exposed endpoints.', 'Prioritize high-risk vulnerabilities and compliance gaps immediately.'] },
        { num: '//02', time: 'Week 2–3', title: 'Auth & RBAC Implementation', bullets: ['Implement server-verified identity checks, role guards, and tenant isolation.', 'Add CSRF protection, input validation schemas, and parameterized queries.'] },
        { num: '//03', time: 'Week 4', title: 'Verification & Hardening', bullets: ['Configure strict CSP/HSTS headers, rate limits, and secure cookie flags.', 'Verify unauthorized access paths return clean 401/403 responses.'] },
        { num: '//04', time: 'Ongoing', title: 'Monitoring & Reviews', bullets: ['Dependency vulnerability scans, audit logs, and key rotation hygiene.', 'Ongoing security review gates as new routes and integrations ship.'] }
      ],
      capHeading: 'Our Capabilities in\nSecurity & Auth',
      capabilities: [
        { icon: 'shield', title: 'RBAC & Tenant Rules', desc: 'Strict server-side and database-rule enforcement so users only see their data.' },
        { icon: 'lock', title: 'SSO, OAuth & MFA', desc: 'Modern passwordless, Google/GitHub sign-in, and two-factor account protection.' },
        { icon: 'api', title: 'Input & Query Safety', desc: 'Schema validation, parameterized database queries, and strict output encoding.' },
        { icon: 'gauge', title: 'Rate Limiting & DDoS', desc: 'Abuse protection across logins, public forms, webhooks, and sensitive API routes.' },
        { icon: 'database', title: 'Secrets & Encryption', desc: 'Zero hardcoded keys, server-side env hygiene, and encrypted sensitive records.' },
        { icon: 'eye', title: 'Audit Logs & Alerts', desc: 'Track critical admin actions, permission changes, and anomalous sign-in events.' }
      ]
    }
  ];

  const ALL_OVERVIEW = {
    slug: 'all-services',
    title: 'All Services',
    shortTitle: 'All Services',
    icon: 'grid',
    heroLines: ['All 12 Services Under', 'One Design & Tech Roof'],
    heroDesc: 'Explore every capability across RanSovie & Fivro Studio. Click any service below to view its dedicated roadmap, deliverables, and technical capabilities.',
    journeyHeading: 'The Studio journey, from idea to growth',
    journeyDesc: 'A structured, transparent delivery process that takes your product from initial scoping through launch and ongoing scale.',
    phases: [
      { num: '//01', time: 'Week 1–2', title: 'Discovery & Architecture', bullets: ['Product scoping, user flows, wireframes and visual direction aligned with your business goals.', 'Technical stack, data model, API contracts and clear delivery milestones approved upfront.'] },
      { num: '//02', time: 'Week 3–6', title: 'Core Development', bullets: ['Pixel-true frontend components, scalable backend services and clean third-party integrations.', 'Weekly live staging previews so you can click through progress and give feedback early.'] },
      { num: '//03', time: 'Week 7–8', title: 'QA, Security & Launch', bullets: ['Cross-device testing, accessibility checks, technical SEO and Core Web Vitals optimization.', 'Zero-downtime production deployment, security hardening and clean team handover docs.'] },
      { num: '//04', time: 'Ongoing', title: 'Scale & Optimize', bullets: ['Performance monitoring, analytics insights and rapid iteration based on real user feedback.', 'Continuous feature delivery and engineering support as your product and team expand.'] }
    ],
    capHeading: 'Our Capabilities in\nDevelopment',
    capabilities: [
      { icon: 'code', title: 'Custom Frontend & Stack', desc: 'Modern React, Next.js and TypeScript interfaces engineered for speed, accessibility and responsive precision.' },
      { icon: 'pen', title: 'UI/UX & API Integration', desc: 'Design-system-driven screens seamlessly connected to dependable REST, GraphQL and realtime API layers.' },
      { icon: 'share', title: 'APIs & Third-Party Sync', desc: 'Smooth integrations across payment gateways, CRMs, ERPs, analytics suites and automated webhook flows.' },
      { icon: 'cms', title: 'CMS & Dynamic Sites', desc: 'Structured content platforms and headless CMS setups so your team can publish and update pages effortlessly.' },
      { icon: 'shield', title: 'Authentication & Security', desc: 'Role-based permissions, encrypted sessions, input validation and hardened production security standards.' },
      { icon: 'rocket', title: 'Speed & Cloud Deployment', desc: 'Optimized Core Web Vitals, global edge caching, CI/CD automation and resilient cloud infrastructure.' }
    ]
  };

  function bySlug(slug) {
    if (!slug || slug === 'all-services' || slug === 'capabilities' || slug === 'process') return null;
    return SERVICES.find((s) => s.slug === slug) || null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderLines(lines) {
    return lines.map((line) => escapeHtml(line)).join('<br />');
  }

  function initServicesDirectory() {
    const switcher = document.getElementById('sv-switcher-list');
    const breadcrumbEl = document.querySelector('[data-sv-breadcrumb]');
    const heroTitleEl = document.querySelector('[data-sv-hero-title]');
    const heroDescEl = document.querySelector('[data-sv-hero-desc]');
    const listHeadingEl = document.querySelector('[data-sv-list-heading]');
    const listDescEl = document.querySelector('[data-sv-list-desc]');
    const listBodyEl = document.querySelector('[data-sv-list-body]');
    const catalogEl = document.querySelector('[data-sv-catalog]');
    const journeyHeadingEl = document.querySelector('[data-sv-journey-heading]');
    const journeyDescEl = document.querySelector('[data-sv-journey-desc]');
    const phasesEl = document.querySelector('[data-sv-phases]');
    const capHeadingEl = document.querySelector('[data-sv-cap-heading]');
    const capGridEl = document.querySelector('[data-sv-cap-grid]');

    if (!heroTitleEl || !listBodyEl || !catalogEl || !phasesEl || !capGridEl) return;

    // Build 12-item switcher bar (All Services + 11 dedicated services)
    if (switcher) {
      const items = [ALL_OVERVIEW, ...SERVICES];
      switcher.innerHTML = items
        .map((item) => {
          const href = item.slug === 'all-services' ? '#all-services' : `#${item.slug}`;
          return `<a href="${href}" class="rs-sv-tab" data-sv-slug="${item.slug}">${ICONS[item.icon] || ICONS.grid}<span>${escapeHtml(item.shortTitle)}</span></a>`;
        })
        .join('');
    }

    // Build 12-card overview catalog grid (11 services + All-in-One Custom Scope card)
    catalogEl.innerHTML = [
      ...SERVICES.map((svc, idx) => {
        const num = `//${String(idx + 1).padStart(2, '0')}`;
        return (
          `<a href="#${svc.slug}" class="rs-sv-catalog-card" data-sv-slug="${svc.slug}">` +
          `<div class="rs-sv-catalog-top">` +
          `<span class="rs-sv-catalog-icon" aria-hidden="true">${ICONS[svc.icon]}</span>` +
          `<span class="rs-sv-catalog-num">${num}</span>` +
          `</div>` +
          `<h3 class="rs-sv-catalog-title">${escapeHtml(svc.title)}</h3>` +
          `<p class="rs-sv-catalog-desc">${escapeHtml(svc.summary)}</p>` +
          `<span class="rs-sv-catalog-link">Explore service <span aria-hidden="true">→</span></span>` +
          `</a>`
        );
      }),
      `<button type="button" class="rs-sv-catalog-card rs-sv-catalog-card--cta" data-open-discovery>` +
        `<div class="rs-sv-catalog-top">` +
        `<span class="rs-sv-catalog-icon" aria-hidden="true">${ICONS.grid}</span>` +
        `<span class="rs-sv-catalog-num">//12</span>` +
        `</div>` +
        `<h3 class="rs-sv-catalog-title">Full Studio Pipeline</h3>` +
        `<p class="rs-sv-catalog-desc">Need multiple services combined? We bundle design, engineering, APIs, and AI into one unified delivery squad.</p>` +
        `<span class="rs-sv-catalog-link">Book a discovery call <span aria-hidden="true">→</span></span>` +
      `</button>`
    ].join('');

    const discoveryBtn = catalogEl.querySelector('[data-open-discovery]');
    if (discoveryBtn) {
      discoveryBtn.addEventListener('click', () => {
        const headerCallBtn = document.querySelector('header button[type="button"]');
        if (headerCallBtn && headerCallBtn.textContent && headerCallBtn.textContent.includes('Book')) {
          headerCallBtn.click();
        } else {
          window.location.href = '/contact.html';
        }
      });
    }

    function syncMenuAndTabs(activeSlug) {
      document.querySelectorAll('.rs-sv-tab').forEach((tab) => {
        const isActive = tab.getAttribute('data-sv-slug') === activeSlug;
        tab.classList.toggle('is-active', isActive);
        if (isActive) {
          tab.setAttribute('aria-current', 'true');
        } else {
          tab.removeAttribute('aria-current');
        }
      });

      const menu = document.getElementById('desktop-services-menu');
      if (menu) {
        menu.querySelectorAll('.rs-nav-mega-tile').forEach((tile) => {
          const href = tile.getAttribute('href') || '';
          const matchAll =
            activeSlug === 'all-services' &&
            (href === '/services.html' || href === '#all-services' || href === '/services.html#all-services');
          const matchSvc =
            activeSlug !== 'all-services' && (href === `#${activeSlug}` || href.endsWith(`#${activeSlug}`));
          tile.classList.toggle('is-active', Boolean(matchAll || matchSvc));
        });
      }
    }

    function applyService(rawSlug, shouldScroll) {
      const svc = bySlug(rawSlug);
      const data = svc || ALL_OVERVIEW;
      const activeSlug = svc ? svc.slug : 'all-services';

      // Page title
      document.title = svc
        ? `${svc.title} | RanSovie IT Agency & Technology`
        : 'All Services | RanSovie IT Agency & Technology';

      // Hero copy
      if (breadcrumbEl) {
        breadcrumbEl.textContent = svc
          ? `Home / Services / ${svc.title}`
          : 'Home / Services / All 12 Services';
      }
      heroTitleEl.innerHTML = renderLines(data.heroLines);
      if (heroDescEl) heroDescEl.textContent = data.heroDesc;

      // White primary section: either dedicated 3-row breakdown OR all-12 interactive catalog
      if (svc) {
        if (listHeadingEl) listHeadingEl.textContent = svc.listHeading;
        if (listDescEl) listDescEl.textContent = svc.listDesc;
        catalogEl.hidden = true;
        listBodyEl.hidden = false;
        listBodyEl.innerHTML = svc.pillars
          .map(
            (p) =>
              `<article class="rs-sv-row">` +
              `<span class="rs-sv-row-num">${escapeHtml(p.num)}</span>` +
              `<h3 class="rs-sv-row-title">${p.title.split('\n').map(escapeHtml).join('<br />')}</h3>` +
              `<p class="rs-sv-row-desc">${escapeHtml(p.desc)}</p>` +
              `</article>`
          )
          .join('');
      } else {
        if (listHeadingEl) listHeadingEl.textContent = 'All 12 Services & Capabilities';
        if (listDescEl) {
          listDescEl.textContent =
            'Select any service below to focus the entire page on its dedicated deliverables, workflow timeline, and technical stack.';
        }
        catalogEl.hidden = false;
        listBodyEl.hidden = true;
      }

      // Sticky Process Journey
      if (journeyHeadingEl) journeyHeadingEl.textContent = data.journeyHeading;
      if (journeyDescEl) journeyDescEl.textContent = data.journeyDesc;
      phasesEl.innerHTML = data.phases
        .map(
          (ph) =>
            `<article class="rs-sv-phase-card">` +
            `<div class="rs-sv-phase-top">` +
            `<span class="rs-sv-phase-num">${escapeHtml(ph.num)}</span>` +
            `<span class="rs-sv-phase-time">${escapeHtml(ph.time)}</span>` +
            `</div>` +
            `<h3 class="rs-sv-phase-title">${escapeHtml(ph.title)}</h3>` +
            `<ul class="rs-sv-phase-list">${ph.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` +
            `</article>`
        )
        .join('');

      // Dark 3x2 Capabilities Grid
      if (capHeadingEl) capHeadingEl.innerHTML = renderLines(data.capHeading.split('\n'));
      capGridEl.innerHTML = data.capabilities
        .map(
          (cap) =>
            `<article class="rs-sv-cap-card">` +
            `<span class="rs-sv-cap-icon" aria-hidden="true">${ICONS[cap.icon] || ICONS.code}</span>` +
            `<h3 class="rs-sv-cap-title">${escapeHtml(cap.title)}</h3>` +
            `<p class="rs-sv-cap-desc">${escapeHtml(cap.desc)}</p>` +
            `</article>`
        )
        .join('');

      syncMenuAndTabs(activeSlug);

      // Gentle re-trigger fade animation
      const detailRoot = document.querySelector('[data-sv-list-section]');
      if (detailRoot) {
        detailRoot.classList.remove('rs-sv-fade-in');
        void detailRoot.offsetWidth;
        detailRoot.classList.add('rs-sv-fade-in');
      }

      if (shouldScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function readSlugFromHash() {
      return (window.location.hash || '').replace(/^#/, '').trim();
    }

    // Intercept mega-menu, switcher, catalog, and footer hash links on services.html
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const isCatalogOrTab = link.hasAttribute('data-sv-slug');
      const isSamePageAll =
        href === '/services.html' || href === '#all-services' || href === '/services.html#all-services';
      const hashMatch = href.match(/^(?:\/services\.html)?#([a-z0-9-]+)$/i);

      if (isSamePageAll) {
        e.preventDefault();
        if (window.location.hash !== '#all-services') {
          history.pushState(null, '', '#all-services');
        }
        applyService('all-services', true);
        return;
      }

      if (isCatalogOrTab || (hashMatch && bySlug(hashMatch[1]))) {
        const targetSlug = link.getAttribute('data-sv-slug') || (hashMatch ? hashMatch[1] : '');
        if (!targetSlug) return;
        if (targetSlug === 'all-services' || bySlug(targetSlug)) {
          e.preventDefault();
          const newHash = `#${targetSlug}`;
          if (window.location.hash !== newHash) {
            history.pushState(null, '', newHash);
          }
          applyService(targetSlug, true);
        }
      }
    });

    window.addEventListener('hashchange', () => {
      applyService(readSlugFromHash(), true);
    });

    window.addEventListener('popstate', () => {
      applyService(readSlugFromHash(), false);
    });

    // Initial render
    applyService(readSlugFromHash(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServicesDirectory);
  } else {
    initServicesDirectory();
  }
})();
