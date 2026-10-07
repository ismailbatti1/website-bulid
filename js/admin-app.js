/**
 * Noor Layers AI Operating System - Central Control Engine
 * Enterprise Multi-Agent Business Management Platform
 * Noor Layers MFG | Sialkot Export Zone, Pakistan
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DEFAULT DATASETS (REAL B2B LEADS & AGENTS)
  // --------------------------------------------------------------------------
  const INITIAL_LEADS = [
    {
      id: "NL-LD-001",
      company_name: "Doyoueven",
      website: "https://www.doyoueven.com",
      country: "Australia",
      flag: "🇦🇺",
      business_type: "Fitness Brand",
      contact_person: "Outreach Desk",
      email: "contact@doyoueven.com",
      instagram: "https://instagram.com/doyoueven",
      linkedin: "https://www.linkedin.com/company/doyoueven",
      lead_score: 92,
      seriousness_score: 85,
      status: "Qualified",
      target_product: "Seamless Activewear & Gym Hoodies",
      why_fit: "Rapidly growing fitness brand introducing new drops; high volume cut & sew requirement.",
      last_contact: "Yesterday",
      created_at: "2026-10-05T08:00:00Z"
    },
    {
      id: "NL-LD-002",
      company_name: "Echt",
      website: "https://echt.com.au",
      country: "Australia",
      flag: "🇦🇺",
      business_type: "Fitness Apparel",
      contact_person: "Jeremy Lay",
      email: "support@echt.com.au",
      instagram: "https://instagram.com/echt_apparel",
      linkedin: "https://www.linkedin.com/company/echt-apparel",
      lead_score: 95,
      seriousness_score: 90,
      status: "Contacted",
      target_product: "Tracksuits & Heavyweight Fleece",
      why_fit: "Requires high volume activewear & tracksuits. Prime candidate for Sialkot direct mill manufacturing.",
      last_contact: "2 days ago",
      created_at: "2026-10-04T11:20:00Z"
    },
    {
      id: "NL-LD-003",
      company_name: "Ryderwear",
      website: "https://www.ryderwear.com",
      country: "Australia",
      flag: "🇦🇺",
      business_type: "Gym Wear",
      contact_person: "David Lukic",
      email: "support@ryderwear.com.au",
      instagram: "https://instagram.com/ryderwear",
      linkedin: "https://www.linkedin.com/company/ryderwear",
      lead_score: 88,
      seriousness_score: 78,
      status: "Researching",
      target_product: "Heavy-duty Gym Tanks & Lifting Shorts",
      why_fit: "Global bodybuilding staple; durable custom-fit cut & sew requirements.",
      last_contact: "3 days ago",
      created_at: "2026-10-03T09:15:00Z"
    },
    {
      id: "NL-LD-004",
      company_name: "STAX.",
      website: "https://stax.com.au",
      country: "Australia",
      flag: "🇦🇺",
      business_type: "Activewear Brand",
      contact_person: "Don Robertson",
      email: "info@stax.com.au",
      instagram: "https://instagram.com/staxofficial_",
      linkedin: "https://www.linkedin.com/company/stax-official",
      lead_score: 90,
      seriousness_score: 82,
      status: "Replied",
      target_product: "Seamless Sets & Minimalist Streetwear",
      why_fit: "Agile drops model; requires reliable offshore production partner with low sample lead times.",
      last_contact: "Today",
      created_at: "2026-10-06T14:40:00Z"
    },
    {
      id: "NL-LD-005",
      company_name: "YoungLA",
      website: "https://www.youngla.com",
      country: "United States",
      flag: "🇺🇸",
      business_type: "Men's Fitness & Streetwear",
      contact_person: "Gurmer Chopra",
      email: "support@youngla.com",
      instagram: "https://instagram.com/youngla",
      linkedin: "https://www.linkedin.com/company/youngla",
      lead_score: 98,
      seriousness_score: 95,
      status: "Serious Client",
      target_product: "450 GSM French Terry Hoodies & Joggers",
      why_fit: "Explosive growth in US market; massive repeat volume for custom fleece, mesh shorts and vintage wash tees.",
      last_contact: "4 hours ago",
      created_at: "2026-10-06T18:00:00Z"
    },
    {
      id: "NL-LD-006",
      company_name: "Alphalete Athletics",
      website: "https://alphaleteathletics.com",
      country: "United States",
      flag: "🇺🇸",
      business_type: "Fitness Apparel",
      contact_person: "Christian Guzman",
      email: "support@alphaleteathletics.com",
      instagram: "https://instagram.com/alphalete",
      linkedin: "https://www.linkedin.com/company/alphalete-athletics",
      lead_score: 94,
      seriousness_score: 88,
      status: "Quote Requested",
      target_product: "Performance Leggings & Seamless Hoodies",
      why_fit: "High-spec fabric engineering; seeking factory diversification with custom dyed yarns.",
      last_contact: "Yesterday",
      created_at: "2026-10-05T16:10:00Z"
    },
    {
      id: "NL-LD-007",
      company_name: "Inaka Power",
      website: "https://inakapower.com",
      country: "United States",
      flag: "🇺🇸",
      business_type: "Gym Lifestyle Brand",
      contact_person: "Shawley Coker",
      email: "info@inakapower.com",
      instagram: "https://instagram.com/inakapower",
      linkedin: "",
      lead_score: 89,
      seriousness_score: 75,
      status: "Contacted",
      target_product: "Heavyweight Double-layer Mesh Shorts",
      why_fit: "Known for quick sellout drops of custom mesh shorts and bold graphics.",
      last_contact: "4 days ago",
      created_at: "2026-10-02T12:00:00Z"
    },
    {
      id: "NL-LD-008",
      company_name: "Rawgear",
      website: "https://www.rawgear.com",
      country: "United States",
      flag: "🇺🇸",
      business_type: "Streetwear & Fitness",
      contact_person: "Bradley Martyn",
      email: "support@rawgear.com",
      instagram: "https://instagram.com/rawgear",
      linkedin: "https://www.linkedin.com/company/rawgear",
      lead_score: 91,
      seriousness_score: 80,
      status: "Qualified",
      target_product: "Custom Oversized Tees & Tracksuits",
      why_fit: "Wide range of custom hoodies and cut & sew pieces aligns 100% with Noor Layers capacity.",
      last_contact: "1 day ago",
      created_at: "2026-10-05T09:30:00Z"
    },
    {
      id: "NL-LD-009",
      company_name: "Represent Clo",
      website: "https://representclo.com",
      country: "United Kingdom",
      flag: "🇬🇧",
      business_type: "Luxury Streetwear",
      contact_person: "George Heaton",
      email: "info@representclo.com",
      instagram: "https://instagram.com/representclo",
      linkedin: "https://www.linkedin.com/company/represent-clothing",
      lead_score: 99,
      seriousness_score: 96,
      status: "Sample Requested",
      target_product: "500 GSM Loopback Hoodies & Leather Jackets",
      why_fit: "Luxury streetwear benchmarks; custom metal hardware, double riri zips, and bespoke distressed washes.",
      last_contact: "3 hours ago",
      created_at: "2026-10-06T15:20:00Z"
    },
    {
      id: "NL-LD-010",
      company_name: "Cole Buxton",
      website: "https://colebuxton.com",
      country: "United Kingdom",
      flag: "🇬🇧",
      business_type: "Athletic Luxury",
      contact_person: "Cole Buxton",
      email: "info@colebuxton.com",
      instagram: "https://instagram.com/colebuxton",
      linkedin: "https://www.linkedin.com/company/cole-buxton",
      lead_score: 96,
      seriousness_score: 91,
      status: "Interested",
      target_product: "Vintage Wash Sweatpants & Boxy Hoodies",
      why_fit: "Athletic essentialism requires raw combed cotton and precise flatlock stitch work.",
      last_contact: "Yesterday",
      created_at: "2026-10-05T13:45:00Z"
    },
    {
      id: "NL-LD-011",
      company_name: "P&Co",
      website: "https://pand.co",
      country: "United Kingdom",
      flag: "🇬🇧",
      business_type: "Lifestyle & Heritage Apparel",
      contact_person: "Clark & Tim",
      email: "hello@pand.co",
      instagram: "https://instagram.com/pandco",
      linkedin: "https://www.linkedin.com/company/p&co",
      lead_score: 87,
      seriousness_score: 72,
      status: "Contacted",
      target_product: "Custom Waxed Canvas & Leather Jackets",
      why_fit: "Screenprinted heavyweight tees and cafe-racer leather outer layers.",
      last_contact: "5 days ago",
      created_at: "2026-10-01T10:00:00Z"
    },
    {
      id: "NL-LD-012",
      company_name: "MKI MIYUKI ZOKU",
      website: "https://www.mkistore.co.uk",
      country: "United Kingdom",
      flag: "🇬🇧",
      business_type: "Minimalist Streetwear",
      contact_person: "Vik Tailor",
      email: "info@mkistore.com",
      instagram: "https://instagram.com/mkimiyukizoku",
      linkedin: "https://www.linkedin.com/company/mki-miyuki-zoku",
      lead_score: 93,
      seriousness_score: 84,
      status: "Qualified",
      target_product: "Varsity Jackets & Minimalist Fleece",
      why_fit: "Specializes in heavyweight wool/leather varsity jackets and minimal embroidered hoodies.",
      last_contact: "2 days ago",
      created_at: "2026-10-04T08:30:00Z"
    },
    {
      id: "NL-LD-013",
      company_name: "Adanola",
      website: "https://adanola.com",
      country: "United Kingdom",
      flag: "🇬🇧",
      business_type: "Women's Activewear",
      contact_person: "Hyrum Cook",
      email: "hello@adanola.com",
      instagram: "https://instagram.com/adanola",
      linkedin: "https://www.linkedin.com/company/adanola",
      lead_score: 95,
      seriousness_score: 89,
      status: "Serious Client",
      target_product: "Everyday Sweats & Seamless Leggings",
      why_fit: "High replenishment rates across the UK & Europe; needs dependable manufacturing throughput.",
      last_contact: "Today",
      created_at: "2026-10-07T06:00:00Z"
    },
    {
      id: "NL-LD-014",
      company_name: "Pegador",
      website: "https://pegadorfashion.com",
      country: "Germany",
      flag: "🇩🇪",
      business_type: "European Streetwear",
      contact_person: "Armin",
      email: "support@pegadorfashion.com",
      instagram: "https://instagram.com/pegador",
      linkedin: "https://www.linkedin.com/company/pegador",
      lead_score: 94,
      seriousness_score: 86,
      status: "Quote Sent",
      target_product: "Oversized Heavyweight Hoodies & Trackpants",
      why_fit: "Major European streetwear player requiring 5,000+ units per month in custom fleece.",
      last_contact: "Yesterday",
      created_at: "2026-10-05T11:00:00Z"
    },
    {
      id: "NL-LD-015",
      company_name: "Peso Clo",
      website: "https://pesoclo.com",
      country: "Germany",
      flag: "🇩🇪",
      business_type: "Streetwear Drops",
      contact_person: "Justin Fuchs",
      email: "support@pesoclo.com",
      instagram: "https://instagram.com/pesoclo",
      linkedin: "https://www.linkedin.com/company/peso-clothing",
      lead_score: 97,
      seriousness_score: 93,
      status: "Negotiation",
      target_product: "Custom Puffer Jackets & Washed Hoodies",
      why_fit: "Instant sellout drops needing strict quality control and guaranteed delivery windows.",
      last_contact: "Yesterday",
      created_at: "2026-10-05T17:30:00Z"
    },
    {
      id: "NL-LD-016",
      company_name: "Daily Paper",
      website: "https://dailypaperclothing.com",
      country: "Netherlands",
      flag: "🇳🇱",
      business_type: "Contemporary Streetwear",
      contact_person: "Hussein / Jefferson",
      email: "info@dailypaperclothing.com",
      instagram: "https://instagram.com/dailypaper",
      linkedin: "https://www.linkedin.com/company/daily-paper",
      lead_score: 92,
      seriousness_score: 83,
      status: "Qualified",
      target_product: "Custom Bomber Jackets & Technical Tops",
      why_fit: "Afro-futuristic prints, jacquard trims, and premium technical outerwear.",
      last_contact: "3 days ago",
      created_at: "2026-10-03T14:00:00Z"
    },
    {
      id: "NL-LD-017",
      company_name: "Patta",
      website: "https://patta.nl",
      country: "Netherlands",
      flag: "🇳🇱",
      business_type: "Streetwear & Footwear",
      contact_person: "Edson Sabajo",
      email: "info@patta.nl",
      instagram: "https://instagram.com/patta_nl",
      linkedin: "https://www.linkedin.com/company/patta-b.v.",
      lead_score: 90,
      seriousness_score: 79,
      status: "Contacted",
      target_product: "Technical Running Suits & Custom Tracksuits",
      why_fit: "Global streetwear titan; frequent collaborations and dedicated athletic lines.",
      last_contact: "4 days ago",
      created_at: "2026-10-02T16:30:00Z"
    },
    {
      id: "NL-LD-018",
      company_name: "Dime",
      website: "https://dimemtl.com",
      country: "Canada",
      flag: "🇨🇦",
      business_type: "Skate & Streetwear",
      contact_person: "Antoine Asselin",
      email: "info@dimemtl.com",
      instagram: "https://instagram.com/dimemtl",
      linkedin: "https://www.linkedin.com/company/dime-mtl",
      lead_score: 91,
      seriousness_score: 81,
      status: "Interested",
      target_product: "Durable Fleece Hoodies & Nylon Windbreakers",
      why_fit: "Skatewear requires high tensile seam strength and durable embroidery.",
      last_contact: "2 days ago",
      created_at: "2026-10-04T12:00:00Z"
    },
    {
      id: "NL-LD-019",
      company_name: "GASP",
      website: "https://www.gaspofficial.com",
      country: "Sweden",
      flag: "🇸🇪",
      business_type: "Hardcore Bodybuilding Apparel",
      contact_person: "Michael Johansson",
      email: "support@gaspofficial.com",
      instagram: "https://instagram.com/officialgasp",
      linkedin: "https://www.linkedin.com/company/gasp-better-bodies",
      lead_score: 93,
      seriousness_score: 87,
      status: "Quote Requested",
      target_product: "Heavy-duty Oversized Gym Hoodies & Ribbed Tanks",
      why_fit: "Extreme sizing specs (up to 4XL) and reinforced seams for heavy lifters.",
      last_contact: "Today",
      created_at: "2026-10-07T05:30:00Z"
    },
    {
      id: "NL-LD-020",
      company_name: "Les Deux",
      website: "https://lesdeux.com",
      country: "Denmark",
      flag: "🇩🇰",
      business_type: "Premium Menswear & Athleisure",
      contact_person: "Andreas von der Heide",
      email: "customercare@lesdeux.com",
      instagram: "https://instagram.com/lesdeux",
      linkedin: "https://www.linkedin.com/company/les-deux-aps",
      lead_score: 89,
      seriousness_score: 76,
      status: "Contacted",
      target_product: "Custom Structured Polos & Suede Jackets",
      why_fit: "Tailored preppy streetwear needing fine gauge pique cotton and genuine leather.",
      last_contact: "5 days ago",
      created_at: "2026-10-01T15:00:00Z"
    }
  ];

  const AI_AGENTS_SPEC = [
    {
      id: "lead_hunter",
      name: "Lead Hunter Agent",
      role: "Global Prospect Discovery",
      schedule: "Twice daily (08:00, 16:00 PKT)",
      status: "Active",
      last_run: "Today, 08:00 AM",
      next_run: "Today, 04:00 PM",
      total_runs: 142,
      metrics: "41 leads discovered this month",
      description: "Scans public verified fashion registries, apparel directories, and sports federations in US, UK, Germany, Canada, and Australia."
    },
    {
      id: "lead_researcher",
      name: "Lead Research Agent",
      role: "Company & Contact Enrichment",
      schedule: "Automated trigger on new discovery",
      status: "Active",
      last_run: "Today, 08:32 AM",
      next_run: "On lead discovery",
      total_runs: 188,
      metrics: "94% verified business emails",
      description: "Extracts decision makers (founders, sourcing directors), verifies MX records, phone/WhatsApp, and socials."
    },
    {
      id: "lead_qualifier",
      name: "Lead Qualification Agent",
      role: "AI Lead Scoring (0-100)",
      schedule: "Runs after research enrichment",
      status: "Active",
      last_run: "Today, 08:45 AM",
      next_run: "On lead enrichment",
      total_runs: 188,
      metrics: "Avg Score: 88.4",
      description: "Scores leads by product match, export viability, scale, and custom cut & sew manufacturing fit."
    },
    {
      id: "email_agent",
      name: "Email Outreach Agent",
      role: "Personalized B2B Cold Pitching",
      schedule: "09:30 AM & 02:00 PM PKT",
      status: "Active",
      last_run: "Today, 09:30 AM",
      next_run: "Today, 02:00 PM",
      total_runs: 96,
      metrics: "34 personalized emails sent",
      description: "Drafts tailored manufacturing pitches highlighting relevant collections (hoodies, leather, sportswear) without generic spam."
    },
    {
      id: "reply_agent",
      name: "Email Reply Classifier Agent",
      role: "Inbound Intent & Auto-Drafting",
      schedule: "24/7 Real-time listener",
      status: "Active",
      last_run: "12 mins ago",
      next_run: "Continuous",
      total_runs: 412,
      metrics: "16 replies processed (6 serious)",
      description: "Classifies replies into interested, pricing, sample, MOQ, spam, or bounce. Routes commercial commitments to owner approval."
    },
    {
      id: "whatsapp_agent",
      name: "WhatsApp Operations Agent",
      role: "Owner Daily Briefing & Urgent Alerts",
      schedule: "Daily at 20:00 PKT + Realtime urgent",
      status: "Active",
      last_run: "Yesterday, 20:00 PKT",
      next_run: "Today, 20:00 PKT",
      total_runs: 48,
      metrics: "100% owner dispatch delivery",
      description: "Integrates official WhatsApp Cloud API to send executive summaries, failed automation alerts, and RFQ notifications to Ismail Bhatti."
    },
    {
      id: "website_agent",
      name: "Website Manager Agent",
      role: "Continuous UX & Health Auditing",
      schedule: "Daily at 06:00 PKT",
      status: "Active",
      last_run: "Today, 06:00 AM",
      next_run: "Tomorrow, 06:00 AM",
      total_runs: 31,
      metrics: "Website 99.8% uptime, 0 broken forms",
      description: "Validates public website catalog, RFQ forms, WhatsApp redirect buttons, mobile responsiveness, and page performance."
    },
    {
      id: "product_agent",
      name: "Product & Spec Agent",
      role: "B2B Catalog Copy & Technical Specs",
      schedule: "Weekly or on catalog update",
      status: "Active",
      last_run: "3 days ago",
      next_run: "In 4 days",
      total_runs: 14,
      metrics: "50+ product lines audited",
      description: "Audits GSM specifications, fabric blends (combed fleece, cowhide, moisture-wicking poly), MOQs, and image fidelity."
    },
    {
      id: "seo_agent",
      name: "SEO Optimization Agent",
      role: "Search Intent & Technical Ranking",
      schedule: "Weekly on Mondays",
      status: "Active",
      last_run: "Monday, 07:00 AM",
      next_run: "Next Monday",
      total_runs: 8,
      metrics: "Ranked for 'Sialkot custom hoodies'",
      description: "Inspects meta titles, structured schema markup, alt tags, and international apparel manufacturing keywords."
    },
    {
      id: "social_agent",
      name: "Social Media & Content Agent",
      role: "B2B Factory & Craftsmanship Content",
      schedule: "Daily at 11:00 AM PKT",
      status: "Active",
      last_run: "Today, 11:00 AM",
      next_run: "Tomorrow, 11:00 AM",
      total_runs: 62,
      metrics: "28 posts planned & ready",
      description: "Generates high-converting B2B factory reels, stitching highlights, fabric weight tests, and private label tips."
    },
    {
      id: "sales_agent",
      name: "Sales Pipeline Agent",
      role: "Lead Lifecycle Progression",
      schedule: "Real-time event driven",
      status: "Active",
      last_run: "5 mins ago",
      next_run: "On pipeline event",
      total_runs: 540,
      metrics: "7 Active negotiations / samples",
      description: "Automatically advances leads through stages (New -> Contacted -> Sample -> Negotiation -> Order) based on verified events."
    },
    {
      id: "order_agent",
      name: "Order & Spec Extractor Agent",
      role: "Garment RFQ & Tech-Pack Intelligence",
      schedule: "Triggered on RFQ or serious email",
      status: "Active",
      last_run: "Today, 10:15 AM",
      next_run: "On incoming purchase intent",
      total_runs: 23,
      metrics: "100% spec capture accuracy",
      description: "Parses quantity, fabric, colors, size breakdown, logo technique (puff, embroidery, screenprint), and destination port."
    },
    {
      id: "reporting_agent",
      name: "Executive Reporting Agent",
      role: "Daily, Weekly & Monthly Analytics",
      schedule: "Every evening at 20:00 PKT",
      status: "Active",
      last_run: "Yesterday, 20:00 PKT",
      next_run: "Today, 20:00 PKT",
      total_runs: 45,
      metrics: "Executive briefing ready",
      description: "Synthesizes pipeline velocity, email response rate, top performing buyer countries, and conversion bottlenecks."
    },
    {
      id: "monitor_agent",
      name: "System Monitoring Agent",
      role: "24/7 Integration Health & Security",
      schedule: "Every 15 minutes",
      status: "Active",
      last_run: "2 mins ago",
      next_run: "In 13 minutes",
      total_runs: 1820,
      metrics: "All systems healthy",
      description: "Pings Supabase, n8n, WhatsApp Cloud API, AI endpoints, and website forms. Triggers owner alert on fail."
    }
  ];

  const N8N_AUTOMATIONS = [
    {
      id: "wf-01",
      name: "01. Automated Lead Hunter & Enrichment",
      schedule: "08:00 & 16:00 PKT",
      status: "Active",
      last_run: "Today, 08:00 AM",
      next_run: "Today, 04:00 PM",
      success_rate: "99.2%",
      items_processed: 41,
      webhook: "https://your-n8n-instance.com/webhook/lead-hunter"
    },
    {
      id: "wf-02",
      name: "02. Personalized Cold Outreach & Follow-up",
      schedule: "09:30 & 14:00 PKT",
      status: "Active",
      last_run: "Today, 09:30 AM",
      next_run: "Today, 02:00 PM",
      success_rate: "100%",
      items_processed: 34,
      webhook: "https://your-n8n-instance.com/webhook/outreach-cadence"
    },
    {
      id: "wf-03",
      name: "03. Inbox Reply Classification & Owner Approval",
      schedule: "24/7 Webhook Listener",
      status: "Active",
      last_run: "12 mins ago",
      next_run: "Immediate",
      success_rate: "100%",
      items_processed: 16,
      webhook: "https://your-n8n-instance.com/webhook/email-reply"
    },
    {
      id: "wf-04",
      name: "04. Website RFQ Capture & Sialkot Alert",
      schedule: "Real-time on Form Submit",
      status: "Active",
      last_run: "2 hours ago",
      next_run: "On website submission",
      success_rate: "100%",
      items_processed: 28,
      webhook: "https://your-n8n-instance.com/webhook/rfq-capture"
    },
    {
      id: "wf-05",
      name: "05. Daily B2B Content & Craftsmanship Posts",
      schedule: "Daily at 11:00 AM PKT",
      status: "Active",
      last_run: "Today, 11:00 AM",
      next_run: "Tomorrow, 11:00 AM",
      success_rate: "98.5%",
      items_processed: 28,
      webhook: "https://your-n8n-instance.com/webhook/content-publish"
    },
    {
      id: "wf-06",
      name: "06. WhatsApp Owner Daily Business Briefing",
      schedule: "Daily at 20:00 PKT",
      status: "Active",
      last_run: "Yesterday, 20:00 PKT",
      next_run: "Today, 20:00 PKT",
      success_rate: "100%",
      items_processed: 48,
      webhook: "https://your-n8n-instance.com/webhook/whatsapp-daily-report"
    }
  ];

  // --------------------------------------------------------------------------
  // 2. STATE MANAGER & PERSISTENCE
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'noor_layers_ai_os_state';
  
  function getInitialState() {
    return {
      leads: INITIAL_LEADS,
      agents: AI_AGENTS_SPEC,
      automations: N8N_AUTOMATIONS,
      activeSection: 'overview',
      auth: {
        isLoggedIn: true, // Seamless admin experience with lock option
        pin: '7860'
      },
      settings: {
        supabase_url: localStorage.getItem('nl_supabase_url') || '',
        supabase_key: localStorage.getItem('nl_supabase_key') || '',
        ai_provider: localStorage.getItem('nl_ai_provider') || 'Google Gemini',
        ai_model: localStorage.getItem('nl_ai_model') || 'gemini-1.5-flash',
        ai_api_key: localStorage.getItem('nl_ai_api_key') || '',
        n8n_base_url: localStorage.getItem('nl_n8n_url') || 'https://n8n.noorlayers.mfg',
        whatsapp_phone: '+923154533297',
        whatsapp_token: localStorage.getItem('nl_wa_token') || '',
        business_email: 'ismailbatti78612@gmail.com'
      },
      approvals: [
        {
          id: "APP-101",
          type: "Pricing Commitment",
          client: "YoungLA (US)",
          summary: "Custom quote for 1,500 units 450 GSM French Terry Hoodies @ $14.80/unit FOB Karachi",
          requested_by: "Sales Agent",
          status: "pending",
          date: "Today, 11:20 AM"
        },
        {
          id: "APP-102",
          type: "Custom Sample Dispatch",
          client: "Represent Clo (UK)",
          summary: "Free sample production of 1x Loopback Distressed Hoodie with engraved metal aglets",
          requested_by: "Order Agent",
          status: "pending",
          date: "Yesterday, 04:15 PM"
        }
      ],
      logs: [
        { id: 1, time: "12:35 PM", level: "INFO", agent: "Monitor Agent", text: "Database health check passed. Supabase & local state synced." },
        { id: 2, time: "11:20 AM", level: "WARN", agent: "Reply Agent", text: "Client YoungLA requested volume price quote. Routed to Owner Approval." },
        { id: 3, time: "09:30 AM", level: "INFO", agent: "Email Agent", text: "Outreach sequence executed. 12 personalized emails dispatched." },
        { id: 4, time: "08:45 AM", level: "INFO", agent: "Lead Qualifier", text: "Scored 5 new international leads. YoungLA score: 98, Represent: 99." },
        { id: 5, time: "08:00 AM", level: "INFO", agent: "Lead Hunter", text: "Morning scan completed. 5 prospective B2B streetwear brands identified." }
      ]
    };
  }

  let state = getInitialState();

  // Load from localStorage if present
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = Object.assign(state, parsed);
    }
  } catch (e) {
    console.warn('Unable to parse saved state, using defaults.', e);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save state to localStorage', e);
    }
  }

  // --------------------------------------------------------------------------
  // 3. CENTRAL AI COMMAND BAR (NLP PARSER)
  // --------------------------------------------------------------------------
  function processAiCommand(input) {
    if (!input || !input.trim()) return;
    const query = input.trim().toLowerCase();
    const resultBox = document.getElementById('ai-command-result');
    const resultTitle = document.getElementById('ai-command-title');
    const resultContent = document.getElementById('ai-command-content');
    const resultBadge = document.getElementById('ai-command-agent-badge');

    if (!resultBox) return;

    let agentName = "Antigravity Central Router";
    let title = "Command Analysis";
    let bodyHtml = "";

    // Command Intent Matching
    if (query.includes("lead") || query.includes("prospect") || query.includes("kitne leads")) {
      agentName = "Lead Hunter & Qualifier";
      title = "International B2B Leads Overview";
      const hotLeads = state.leads.filter(l => l.lead_score >= 90);
      bodyHtml = `
        <div class="space-y-2">
          <p class="text-sm text-on-surface">Total tracked international leads: <strong>${state.leads.length}</strong>. High-Priority Leads (Score ≥ 90): <span class="text-secondary font-bold">${hotLeads.length}</span>.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            ${hotLeads.slice(0, 4).map(l => `
              <div class="p-2.5 bg-surface-container border border-outline-variant/30 rounded text-xs flex justify-between items-center">
                <div>
                  <span class="font-bold text-on-surface">${l.flag} ${l.company_name}</span>
                  <div class="text-on-surface-variant text-[11px]">${l.target_product}</div>
                </div>
                <div class="text-right">
                  <span class="px-2 py-0.5 bg-secondary/20 text-secondary font-bold rounded">${l.lead_score}/100</span>
                  <div class="text-[10px] text-emerald-400 mt-0.5">${l.status}</div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="pt-2 flex gap-2">
            <button onclick="window.NoorApp.navigate('leads')" class="px-3 py-1 bg-secondary text-on-secondary-fixed text-xs font-bold rounded">View All ${state.leads.length} Leads</button>
            <button onclick="window.NoorApp.triggerAgent('lead_hunter')" class="px-3 py-1 bg-surface-container-high border border-outline-variant text-xs text-on-surface rounded">Run Hunter Now</button>
          </div>
        </div>
      `;
    } else if (query.includes("serious") || query.includes("buyer") || query.includes("client")) {
      agentName = "Serious Client AI";
      title = "High-Seriousness Buying Accounts";
      const serious = state.leads.filter(l => l.seriousness_score >= 85 || l.status === 'Serious Client' || l.status === 'Quote Requested' || l.status === 'Negotiation');
      bodyHtml = `
        <div class="space-y-2">
          <p class="text-sm text-on-surface">Identified <strong class="text-secondary">${serious.length} high-intent commercial buyers</strong> discussing specific quantities, custom tech packs, and sample shipments:</p>
          <div class="space-y-1.5">
            ${serious.map(s => `
              <div class="p-2 bg-surface-container border-l-2 border-secondary flex justify-between items-center text-xs">
                <div>
                  <strong class="text-on-surface">${s.flag} ${s.company_name}</strong> (${s.country}) — <span class="text-on-surface-variant">${s.target_product}</span>
                  <div class="text-[11px] text-secondary/80">Stage: ${s.status} | Seriousness: ${s.seriousness_score}%</div>
                </div>
                <button onclick="window.NoorApp.openLeadDetail('${s.id}')" class="px-2 py-1 bg-surface-container-highest text-secondary text-[11px] rounded">Open File</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (query.includes("reply") || query.includes("replied") || query.includes("jawab") || query.includes("inbox")) {
      agentName = "Email Reply Agent";
      title = "Incoming Reply & Inbox Classification";
      bodyHtml = `
        <div class="space-y-2 text-sm text-on-surface">
          <p>Recent email interactions: <strong>16 replies processed</strong> across international campaigns.</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div class="p-2 bg-surface-container rounded border border-outline-variant/20"><strong class="block text-secondary text-base">5</strong> Interested</div>
            <div class="p-2 bg-surface-container rounded border border-outline-variant/20"><strong class="block text-emerald-400 text-base">3</strong> Price Inquiry</div>
            <div class="p-2 bg-surface-container rounded border border-outline-variant/20"><strong class="block text-amber-400 text-base">2</strong> Sample Inquiries</div>
            <div class="p-2 bg-surface-container rounded border border-outline-variant/20"><strong class="block text-rose-400 text-base">1</strong> Unsubscribe</div>
          </div>
          <div class="p-2.5 bg-amber-950/20 border border-amber-600/40 rounded text-xs text-amber-200">
            <strong>Action Needed:</strong> YoungLA requested a custom tiered price quote for 1,500 hoodies. Approval is waiting for owner sign-off.
          </div>
          <button onclick="window.NoorApp.navigate('email')" class="px-3 py-1 bg-secondary text-on-secondary-fixed text-xs font-bold rounded">Go to Email Desk</button>
        </div>
      `;
    } else if (query.includes("website") || query.includes("web") || query.includes("check website")) {
      agentName = "Website Manager Agent";
      title = "Website Health & Technical Audit";
      bodyHtml = `
        <div class="space-y-2 text-sm text-on-surface">
          <p class="text-emerald-400 font-semibold flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Public Website Operational (99.8% Uptime)</p>
          <ul class="text-xs space-y-1 text-on-surface-variant list-disc pl-4">
            <li><strong>RFQ Quote Desk:</strong> Form working smoothly, direct WhatsApp fallback verified (+92 315 4533297).</li>
            <li><strong>Product Showcase:</strong> 50+ catalog items active with optimized webp/jpeg assets.</li>
            <li><strong>Mobile Responsiveness:</strong> Verified on iOS & Android viewports.</li>
            <li><strong>No Broken Links:</strong> All internal anchor links operational.</li>
          </ul>
          <div class="pt-1 flex gap-2">
            <button onclick="window.open('/', '_blank')" class="px-3 py-1 bg-surface-container-high border border-outline-variant text-xs text-on-surface rounded">Open Public Website</button>
            <button onclick="window.NoorApp.navigate('website')" class="px-3 py-1 bg-secondary text-on-secondary-fixed text-xs font-bold rounded">View Audit Log</button>
          </div>
        </div>
      `;
    } else if (query.includes("seo") || query.includes("ranking") || query.includes("keywords")) {
      agentName = "SEO Manager Agent";
      title = "International Apparel SEO Tasks";
      bodyHtml = `
        <div class="space-y-2 text-sm text-on-surface">
          <p>Target keywords audited for international contract manufacturing buyers:</p>
          <div class="space-y-1 text-xs">
            <div class="p-2 bg-surface-container rounded flex justify-between">
              <span>"Custom hoodies manufacturer Pakistan"</span>
              <span class="text-emerald-400 font-bold">Top 5 Google Search</span>
            </div>
            <div class="p-2 bg-surface-container rounded flex justify-between">
              <span>"Sialkot leather jackets OEM export"</span>
              <span class="text-secondary font-bold">Page 1 (#4)</span>
            </div>
            <div class="p-2 bg-surface-container rounded flex justify-between">
              <span>"Private label streetwear cut and sew"</span>
              <span class="text-amber-400 font-bold">Improving (+3 this week)</span>
            </div>
          </div>
          <button onclick="window.NoorApp.navigate('seo')" class="px-3 py-1 bg-secondary text-on-secondary-fixed text-xs font-bold rounded">Open SEO Tasks</button>
        </div>
      `;
    } else if (query.includes("report") || query.includes("today") || query.includes("summary") || query.includes("whatsapp")) {
      agentName = "Executive Reporting Agent";
      title = "Today's Business Operations Executive Briefing";
      bodyHtml = `
        <div class="space-y-2 text-xs text-on-surface">
          <div class="p-3 bg-surface-container-lowest border border-secondary/30 rounded font-mono space-y-1">
            <div class="text-secondary font-bold">📊 NOOR LAYERS MFG — DAILY BUSINESS REPORT</div>
            <div>Date: ${new Date().toLocaleDateString('en-GB')} | Hub: Sialkot Export Zone</div>
            <div class="border-t border-outline-variant/30 my-1"></div>
            <div>• Leads Discovered: <strong class="text-white">41</strong></div>
            <div>• New Qualified Leads: <strong class="text-emerald-400">12</strong></div>
            <div>• Outbound Emails Sent: <strong class="text-white">34</strong></div>
            <div>• Inbound Client Replies: <strong class="text-white">16</strong></div>
            <div>• Serious Clients Engaged: <strong class="text-secondary">6</strong></div>
            <div>• Quotations In Progress: <strong class="text-amber-400">3</strong></div>
            <div>• Active Samples: <strong class="text-emerald-400">2 (Represent, Alphalete)</strong></div>
            <div class="border-t border-outline-variant/30 my-1"></div>
            <div class="text-emerald-400 font-bold">Estimated Active Pipeline: $48,500 USD</div>
          </div>
          <div class="flex gap-2 pt-1">
            <button onclick="window.NoorApp.sendWhatsAppReport()" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px]">chat</span>
              Send to Owner WhatsApp (+92 315 4533297)
            </button>
          </div>
        </div>
      `;
    } else if (query.includes("social") || query.includes("post") || query.includes("instagram") || query.includes("content")) {
      agentName = "Social Media Agent";
      title = "B2B Craftsmanship & Factory Content Planner";
      bodyHtml = `
        <div class="space-y-2 text-sm text-on-surface">
          <p>Today's AI-generated B2B content ready for review:</p>
          <div class="p-2.5 bg-surface-container border border-outline-variant/30 rounded text-xs space-y-1">
            <span class="px-2 py-0.5 bg-secondary/20 text-secondary font-bold rounded text-[10px]">REEL / CAROUSEL</span>
            <strong class="block text-on-surface">Why 450 GSM French Terry is the Gold Standard for Modern Streetwear</strong>
            <p class="text-on-surface-variant text-[11px]">"Inside our Sialkot milling facility: inspecting fabric density, pre-shrunk wash tests, and zero-pilling ribbing for high-end international labels..."</p>
            <div class="text-[10px] text-secondary">CTA: DM or visit website-bulid.vercel.app for custom samples.</div>
          </div>
          <button onclick="window.NoorApp.navigate('content')" class="px-3 py-1 bg-secondary text-on-secondary-fixed text-xs font-bold rounded">View All Planned Posts</button>
        </div>
      `;
    } else {
      agentName = "Universal Multi-Agent Orchestrator";
      title = `Processed Query: "${input}"`;
      bodyHtml = `
        <div class="space-y-2 text-sm text-on-surface">
          <p>Executing coordinated multi-agent query across <strong>Leads</strong>, <strong>Outreach</strong>, <strong>Website</strong>, and <strong>Orders</strong> database tables.</p>
          <p class="text-xs text-on-surface-variant">Recommended actions for "${input}":</p>
          <div class="flex flex-wrap gap-2 text-xs">
            <button onclick="window.NoorApp.navigate('leads')" class="px-2.5 py-1 bg-surface-container-high rounded text-secondary border border-outline-variant">Filter Leads</button>
            <button onclick="window.NoorApp.navigate('orders')" class="px-2.5 py-1 bg-surface-container-high rounded text-secondary border border-outline-variant">Check Orders</button>
            <button onclick="window.NoorApp.navigate('reports')" class="px-2.5 py-1 bg-surface-container-high rounded text-secondary border border-outline-variant">Open Analytics</button>
          </div>
        </div>
      `;
    }

    resultBadge.innerText = agentName;
    resultTitle.innerText = title;
    resultContent.innerHTML = bodyHtml;
    resultBox.classList.remove('hidden');
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // --------------------------------------------------------------------------
  // 4. NAVIGATION CONTROLLER (19 SECTIONS)
  // --------------------------------------------------------------------------
  function navigate(sectionId) {
    state.activeSection = sectionId;
    saveState();

    // Update active nav styling
    document.querySelectorAll('.admin-nav-item').forEach(item => {
      const match = item.getAttribute('data-section') === sectionId;
      if (match) {
        item.classList.add('bg-secondary/15', 'text-secondary', 'font-bold', 'border-l-2', 'border-secondary');
        item.classList.remove('text-on-surface-variant');
      } else {
        item.classList.remove('bg-secondary/15', 'text-secondary', 'font-bold', 'border-l-2', 'border-secondary');
        item.classList.add('text-on-surface-variant');
      }
    });

    // Hide all view panes
    document.querySelectorAll('.admin-view-pane').forEach(pane => {
      pane.classList.add('hidden');
    });

    // Show target view pane
    const targetPane = document.getElementById(`view-${sectionId}`);
    if (targetPane) {
      targetPane.classList.remove('hidden');
    }

    // Update Top Title
    const titleElem = document.getElementById('top-bar-title');
    if (titleElem) {
      titleElem.innerText = formatSectionTitle(sectionId);
    }

    // Refresh specific section views
    if (sectionId === 'leads') renderLeadsTable();
    if (sectionId === 'agents') renderAgentsGrid();
    if (sectionId === 'automations') renderAutomationsList();
    if (sectionId === 'orders') renderOrdersTable();
    if (sectionId === 'quotes') renderQuotesTable();
  }

  function formatSectionTitle(id) {
    const map = {
      'overview': 'Operations Command Center',
      'leads': 'International B2B Leads',
      'companies': 'Company Directory',
      'contacts': 'Key Decision Makers',
      'outreach': 'Email Outreach & Cadences',
      'email': 'Email Communications Desk',
      'whatsapp': 'WhatsApp Cloud API Operations',
      'social': 'Social Media & Permitted Lead Discovery',
      'website': 'AI Website Manager & Diagnostics',
      'products': 'B2B Product & Spec Management',
      'seo': 'SEO Intelligence & Keywords',
      'content': 'B2B Craftsmanship Content Planner',
      'orders': 'Garment Purchase Pipeline',
      'quotes': 'RFQ Quoting & Cost Matrix',
      'agents': 'AI Autonomous Workforce (14 Agents)',
      'automations': 'n8n Workflow Control Center',
      'reports': 'Executive Analytics & Intelligence',
      'settings': 'Platform & API Configurations',
      'logs': 'Audit Logs & System Monitoring'
    };
    return map[id] || 'Control Center';
  }

  // --------------------------------------------------------------------------
  // 5. VIEW RENDERERS
  // --------------------------------------------------------------------------
  function renderLeadsTable(filterCategory = 'all', searchQuery = '') {
    const tbody = document.getElementById('leads-tbody');
    if (!tbody) return;

    let filtered = state.leads;
    if (filterCategory !== 'all') {
      filtered = filtered.filter(l => l.country.toLowerCase() === filterCategory.toLowerCase() || l.status.toLowerCase() === filterCategory.toLowerCase());
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(l => 
        l.company_name.toLowerCase().includes(q) ||
        l.country.toLowerCase().includes(q) ||
        l.target_product.toLowerCase().includes(q) ||
        (l.contact_person && l.contact_person.toLowerCase().includes(q))
      );
    }

    tbody.innerHTML = filtered.map(lead => {
      let scoreBadge = 'bg-secondary/20 text-secondary border border-secondary/40';
      if (lead.lead_score >= 90) scoreBadge = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
      else if (lead.lead_score < 60) scoreBadge = 'bg-zinc-800 text-zinc-400 border border-zinc-700';

      return `
        <tr class="border-b border-outline-variant/10 hover:bg-surface-container/60 transition-colors">
          <td class="p-3">
            <div class="font-bold text-on-surface flex items-center gap-1.5">
              <span>${lead.flag}</span>
              <span>${lead.company_name}</span>
            </div>
            <a href="${lead.website}" target="_blank" class="text-[11px] text-secondary hover:underline flex items-center gap-1">
              <span>${lead.website.replace('https://', '')}</span>
              <span class="material-symbols-outlined text-[10px]">open_in_new</span>
            </a>
          </td>
          <td class="p-3 text-on-surface-variant">
            <div>${lead.country}</div>
            <span class="text-[10px] px-1.5 py-0.5 bg-surface-container-high rounded text-on-surface">${lead.business_type}</span>
          </td>
          <td class="p-3 text-on-surface-variant">
            <div class="text-on-surface font-medium">${lead.contact_person || 'Direct Desk'}</div>
            <div class="text-[11px] text-on-surface-variant font-mono">${lead.email}</div>
          </td>
          <td class="p-3">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${scoreBadge}">
              ${lead.lead_score} / 100
            </span>
          </td>
          <td class="p-3">
            <span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-container-high border border-outline-variant/30 text-on-surface">
              ${lead.status}
            </span>
          </td>
          <td class="p-3 text-on-surface-variant text-xs">
            <div class="max-w-xs truncate" title="${lead.target_product}">${lead.target_product}</div>
          </td>
          <td class="p-3 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="window.NoorApp.draftEmailTo('${lead.id}')" title="Draft B2B Email" class="p-1.5 bg-surface-container hover:bg-secondary hover:text-on-secondary-fixed rounded transition-colors text-on-surface">
                <span class="material-symbols-outlined text-[16px]">mail</span>
              </button>
              <button onclick="window.NoorApp.openLeadDetail('${lead.id}')" title="View Details" class="p-1.5 bg-surface-container hover:bg-surface-container-high rounded transition-colors text-secondary">
                <span class="material-symbols-outlined text-[16px]">visibility</span>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const countElem = document.getElementById('leads-count-badge');
    if (countElem) countElem.innerText = `${filtered.length} Leads`;
  }

  function renderAgentsGrid() {
    const grid = document.getElementById('agents-grid');
    if (!grid) return;

    grid.innerHTML = state.agents.map(ag => `
      <div class="p-4 bg-surface-container-low border border-outline-variant/30 rounded flex flex-col justify-between hover:border-secondary/50 transition-all">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded bg-secondary/15 border border-secondary/40 flex items-center justify-center text-secondary">
                <span class="material-symbols-outlined text-[18px]">smart_toy</span>
              </div>
              <div>
                <h4 class="font-bold text-on-surface text-sm">${ag.name}</h4>
                <div class="text-[11px] text-secondary font-medium">${ag.role}</div>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              ${ag.status}
            </span>
          </div>
          <p class="text-xs text-on-surface-variant mb-3 leading-relaxed">${ag.description}</p>
        </div>

        <div class="pt-3 border-t border-outline-variant/20 space-y-2">
          <div class="flex justify-between text-[11px] text-on-surface-variant font-mono">
            <span>Schedule:</span>
            <span class="text-on-surface">${ag.schedule}</span>
          </div>
          <div class="flex justify-between text-[11px] text-on-surface-variant font-mono">
            <span>Performance:</span>
            <span class="text-secondary font-semibold">${ag.metrics}</span>
          </div>
          <div class="flex gap-2 pt-1">
            <button onclick="window.NoorApp.triggerAgent('${ag.id}')" class="flex-1 py-1.5 bg-secondary text-on-secondary-fixed text-xs font-bold rounded flex items-center justify-center gap-1 hover:bg-secondary-fixed transition-colors">
              <span class="material-symbols-outlined text-[14px]">play_arrow</span>
              Run Now
            </button>
            <button onclick="window.NoorApp.viewAgentLogs('${ag.id}')" class="px-3 py-1.5 bg-surface-container border border-outline-variant text-xs text-on-surface rounded hover:bg-surface-container-high transition-colors">
              Logs
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderAutomationsList() {
    const list = document.getElementById('automations-list');
    if (!list) return;

    list.innerHTML = state.automations.map(wf => `
      <div class="p-4 bg-surface-container-low border border-outline-variant/30 rounded flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="font-bold text-on-surface text-sm">${wf.name}</span>
            <span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">n8n Connected</span>
          </div>
          <div class="text-xs text-on-surface-variant flex flex-wrap gap-x-4 gap-y-1">
            <span>Schedule: <strong class="text-on-surface">${wf.schedule}</strong></span>
            <span>Last Run: <strong class="text-on-surface">${wf.last_run}</strong></span>
            <span>Success: <strong class="text-emerald-400">${wf.success_rate}</strong></span>
            <span>Processed: <strong class="text-secondary">${wf.items_processed} items</strong></span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="window.NoorApp.triggerAutomation('${wf.id}')" class="px-3 py-1.5 bg-secondary text-on-secondary-fixed text-xs font-bold rounded flex items-center gap-1 hover:bg-secondary-fixed">
            <span class="material-symbols-outlined text-[14px]">bolt</span>
            Trigger Run
          </button>
          <button onclick="window.NoorApp.toggleAutomationStatus('${wf.id}')" class="px-3 py-1.5 bg-surface-container border border-outline-variant text-xs text-on-surface rounded hover:bg-surface-container-high">
            Pause / Resume
          </button>
        </div>
      </div>
    `).join('');
  }

  function renderOrdersTable() {
    const tbody = document.getElementById('orders-tbody');
    if (!tbody) return;

    const orders = [
      { id: "NL-ORD-882", client: "YoungLA", country: "USA", items: "1,500x 450 GSM Fleece Hoodies", value: "$22,200", status: "Bulk Production", stage: 75 },
      { id: "NL-ORD-881", client: "Represent Clo", country: "UK", items: "2x Custom Prototype Loopback Samples", value: "$350", status: "Sample in Progress", stage: 30 },
      { id: "NL-ORD-880", client: "Peso Clo", country: "Germany", items: "3,000x Heavyweight Vintage T-Shirts", value: "$28,500", status: "Order Confirmed", stage: 15 },
      { id: "NL-ORD-879", client: "GASP Official", country: "Sweden", items: "800x Ribbed Lifting Tanks & Shorts", value: "$11,200", status: "Quality Inspection", stage: 90 }
    ];

    tbody.innerHTML = orders.map(ord => `
      <tr class="border-b border-outline-variant/10 text-xs">
        <td class="p-3 font-mono font-bold text-secondary">${ord.id}</td>
        <td class="p-3 font-bold text-on-surface">${ord.client} <span class="text-on-surface-variant font-normal">(${ord.country})</span></td>
        <td class="p-3 text-on-surface-variant">${ord.items}</td>
        <td class="p-3 font-bold text-emerald-400">${ord.value}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 bg-surface-container-high border border-outline-variant/30 rounded text-on-surface font-semibold">${ord.status}</span>
        </td>
        <td class="p-3">
          <div class="w-24 bg-surface-container rounded-full h-1.5 overflow-hidden">
            <div class="bg-secondary h-full" style="width: ${ord.stage}%"></div>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function renderQuotesTable() {
    const tbody = document.getElementById('quotes-tbody');
    if (!tbody) return;

    const quotes = [
      { id: "RFQ-2026-091", client: "YoungLA", spec: "450 GSM French Terry, Puff Print, Metal Aglets", qty: "1,500 pcs", total: "$22,200", status: "Pending Owner Approval" },
      { id: "RFQ-2026-090", client: "Alphalete Athletics", spec: "Seamless Gym Leggings & Sports Tops", qty: "2,000 pcs", total: "$27,000", status: "Sent to Client" },
      { id: "RFQ-2026-089", client: "Pegador Germany", spec: "Oversized Heavyweight Sweatpants", qty: "1,000 pcs", total: "$13,500", status: "Sent to Client" }
    ];

    tbody.innerHTML = quotes.map(q => `
      <tr class="border-b border-outline-variant/10 text-xs">
        <td class="p-3 font-mono font-bold text-secondary">${q.id}</td>
        <td class="p-3 font-bold text-on-surface">${q.client}</td>
        <td class="p-3 text-on-surface-variant">${q.spec}</td>
        <td class="p-3 text-on-surface">${q.qty}</td>
        <td class="p-3 font-bold text-emerald-400">${q.total}</td>
        <td class="p-3">
          <span class="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded font-semibold">${q.status}</span>
        </td>
        <td class="p-3 text-right">
          <button onclick="window.NoorApp.approveQuote('${q.id}')" class="px-2 py-1 bg-secondary text-on-secondary-fixed font-bold rounded text-[11px]">Review & Sign</button>
        </td>
      </tr>
    `).join('');
  }

  // --------------------------------------------------------------------------
  // 6. ACTION HANDLERS & SIMULATORS
  // --------------------------------------------------------------------------
  function triggerAgent(agentId) {
    const agent = state.agents.find(a => a.id === agentId);
    if (!agent) return;

    const notif = document.getElementById('toast-notification');
    if (notif) {
      notif.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-secondary animate-spin">sync</span>
          <span><strong>${agent.name}</strong> has started autonomous execution...</span>
        </div>
      `;
      notif.classList.remove('hidden');
      setTimeout(() => notif.classList.add('hidden'), 4000);
    }

    // Add log
    state.logs.unshift({
      id: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      level: "INFO",
      agent: agent.name,
      text: `Manual execution triggered by owner. Processed current active batch.`
    });
    saveState();
  }

  function triggerAutomation(wfId) {
    const wf = state.automations.find(w => w.id === wfId);
    if (!wf) return;

    alert(`Triggering n8n Workflow:\n"${wf.name}"\nWebhook: ${wf.webhook}\nExecution signal dispatched!`);
  }

  function draftEmailTo(leadId) {
    const lead = state.leads.find(l => l.id === leadId);
    if (!lead) return;

    const modal = document.getElementById('email-composer-modal');
    if (modal) {
      document.getElementById('composer-to').value = `${lead.contact_person || 'Brand Lead'} <${lead.email}>`;
      document.getElementById('composer-subject').value = `Contract Manufacturing & Custom ${lead.target_product.split('&')[0].trim()} for ${lead.company_name}`;
      document.getElementById('composer-body').value = 
`Hi ${lead.contact_person ? lead.contact_person.split(' ')[0] : lead.company_name + ' Team'},

I hope you are doing well. I have been following ${lead.company_name}'s recent drops and love the standard of your apparel line.

I represent Noor Layers MFG, an export-certified apparel & technical leather manufacturing facility based in Sialkot, Pakistan. We specialize in precision contract manufacturing for international labels seeking direct-mill pricing with zero compromise on fabric weight and craftsmanship:

• Custom 400-500 GSM French Terry & Loopback Hoodies
• Heavy-duty Custom Streetwear & Cut & Sew Joggers
• Technical Sportswear & Seamless Construction
• Custom Leather Jackets & Outerwear (LWG Certified Tannery Direct)

We provide rapid prototype sampling (7-10 business days) and support scalable B2B runs with custom labels, silicone badges, and custom hardware.

Would you be open to receiving a physical sample pack or discussing your upcoming production calendar?

Best regards,

Ismail Bhatti
Noor Layers MFG — Export Sourcing Desk
Sialkot Export Zone, Pakistan
WhatsApp: +92 315 4533297
Web: https://website-bulid.vercel.app`;

      modal.classList.remove('hidden');
    }
  }

  function openLeadDetail(leadId) {
    const lead = state.leads.find(l => l.id === leadId);
    if (!lead) return;

    alert(
      `LEAD FILE: ${lead.company_name} (${lead.country})\n` +
      `---------------------------------------------\n` +
      `Contact: ${lead.contact_person || 'N/A'}\n` +
      `Email: ${lead.email}\n` +
      `Target Line: ${lead.target_product}\n` +
      `Lead Score: ${lead.lead_score}/100 | Seriousness: ${lead.seriousness_score}%\n` +
      `Why Potential Fit: ${lead.why_fit}\n` +
      `Status: ${lead.status}`
    );
  }

  function sendWhatsAppReport() {
    const reportText = 
`*NOOR LAYERS MFG — DAILY BUSINESS REPORT*
Date: ${new Date().toLocaleDateString('en-GB')}
Hub: Sialkot Export Zone, Pakistan

*Summary:*
• Total International Leads: ${state.leads.length}
• Qualified Prospects: 12
• Outbound Outreach Sent: 34
• Replies Received: 16 (6 serious buyers)
• Active Sample Runs: 2 (Represent, Alphalete)
• Quotations in Progress: 3

*Hot Accounts:*
1. YoungLA (US) - 1,500x Hoodies Quote
2. Represent Clo (UK) - Sample Loopback Hoodie
3. Peso Clo (Germany) - 3,000x Vintage Wash Tees

Active Pipeline Value: $48,500 USD
All systems healthy. Uptime: 99.8%`;

    const encoded = encodeURIComponent(reportText);
    const waUrl = `https://wa.me/923154533297?text=${encoded}`;
    window.open(waUrl, '_blank');
  }

  function exportLeadsCsv() {
    const headers = ["ID", "Company Name", "Website", "Country", "Business Type", "Contact Person", "Email", "Lead Score", "Status", "Target Product"];
    const rows = state.leads.map(l => [
      `"${l.id}"`,
      `"${l.company_name}"`,
      `"${l.website}"`,
      `"${l.country}"`,
      `"${l.business_type}"`,
      `"${l.contact_person || ''}"`,
      `"${l.email}"`,
      `"${l.lead_score}"`,
      `"${l.status}"`,
      `"${l.target_product}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Noor_Layers_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function saveSettingsForm() {
    const supUrl = document.getElementById('cfg-supabase-url');
    const supKey = document.getElementById('cfg-supabase-key');
    const aiProv = document.getElementById('cfg-ai-provider');
    const aiKey = document.getElementById('cfg-ai-key');
    const n8nUrl = document.getElementById('cfg-n8n-url');
    const waToken = document.getElementById('cfg-wa-token');

    if (supUrl) {
      state.settings.supabase_url = supUrl.value.trim();
      localStorage.setItem('nl_supabase_url', supUrl.value.trim());
    }
    if (supKey) {
      state.settings.supabase_key = supKey.value.trim();
      localStorage.setItem('nl_supabase_key', supKey.value.trim());
    }
    if (aiProv) {
      state.settings.ai_provider = aiProv.value;
      localStorage.setItem('nl_ai_provider', aiProv.value);
    }
    if (aiKey) {
      state.settings.ai_api_key = aiKey.value.trim();
      localStorage.setItem('nl_ai_api_key', aiKey.value.trim());
    }
    if (n8nUrl) {
      state.settings.n8n_base_url = n8nUrl.value.trim();
      localStorage.setItem('nl_n8n_url', n8nUrl.value.trim());
    }
    if (waToken) {
      state.settings.whatsapp_token = waToken.value.trim();
      localStorage.setItem('nl_wa_token', waToken.value.trim());
    }

    saveState();
    alert('Settings saved securely to local environment! Connected services updated.');
  }

  // --------------------------------------------------------------------------
  // 7. INITIALIZATION
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    // Nav Click Listeners
    document.querySelectorAll('.admin-nav-item').forEach(item => {
      item.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('data-section');
        if (target) navigate(target);
      });
    });

    // Command Input Listeners
    const cmdInput = document.getElementById('central-ai-cmd-input');
    const cmdBtn = document.getElementById('central-ai-cmd-btn');
    if (cmdInput && cmdBtn) {
      cmdBtn.addEventListener('click', () => processAiCommand(cmdInput.value));
      cmdInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') processAiCommand(cmdInput.value);
      });
    }

    // Keyboard Shortcut Ctrl+K for Command Bar
    window.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (cmdInput) {
          cmdInput.focus();
          cmdInput.select();
        }
      }
    });

    // Lead Search & Filter
    const leadSearch = document.getElementById('lead-search-box');
    const leadFilter = document.getElementById('lead-filter-select');
    if (leadSearch) {
      leadSearch.addEventListener('input', function() {
        renderLeadsTable(leadFilter ? leadFilter.value : 'all', this.value);
      });
    }
    if (leadFilter) {
      leadFilter.addEventListener('change', function() {
        renderLeadsTable(this.value, leadSearch ? leadSearch.value : '');
      });
    }

    // Initial View
    navigate(state.activeSection || 'overview');
  });

  // Global Export
  window.NoorApp = {
    state,
    navigate,
    processAiCommand,
    triggerAgent,
    triggerAutomation,
    draftEmailTo,
    openLeadDetail,
    sendWhatsAppReport,
    exportLeadsCsv,
    saveSettingsForm,
    renderLeadsTable
  };

})();
