# Noor Layers AI Operating System & Global B2B Portal

Production-grade autonomous AI business operations platform built for **Noor Layers MFG** (Sialkot Export Zone, Pakistan).

Designed as **ONE unified system**: Public Customer Portal + Executive Admin AI Command Center + Supabase Central Memory + n8n 24/7 Automation Engine + Multi-Agent Cognitive Workforce.

---

## 1. Unified Architecture

```
                                  ┌─────────────────────────────┐
                                  │      Antigravity 2.0        │
                                  │   (Central Command Center)  │
                                  └──────────────┬──────────────┘
                                                 │
                        ┌────────────────────────┼────────────────────────┐
                        ▼                        ▼                        ▼
           ┌────────────────────────┐┌────────────────────────┐┌────────────────────────┐
           │      Customer Web      ││   Executive Admin OS   ││    Supabase Postgres   │
           │  (index.html / RFQ)    ││  (admin.html / 19 View)││  (27 Relational Tables)│
           └────────────┬───────────┘└───────────┬────────────┘└───────────┬────────────┘
                        │                        │                         │
                        └────────────────────────┼─────────────────────────┘
                                                 │
                                                 ▼
                                  ┌─────────────────────────────┐
                                  │     n8n Automation Engine   │
                                  │  (Lead Hunter, Cold Outreach│
                                  │   WhatsApp, Reply Handling) │
                                  └──────────────┬──────────────┘
                                                 │
                       ┌─────────────────────────┴────────────────────────┐
                       ▼                                                  ▼
          ┌──────────────────────────┐                      ┌──────────────────────────┐
          │  Meta WhatsApp Cloud API │                      │   Google Gemini API      │
          │  (Owner Daily Briefing)  │                      │   (Multi-Agent Reasoning)│
          └──────────────────────────┘                      └──────────────────────────┘
```

---

## 2. Directory Structure

```
website-bulid/
├── index.html                  # Official Public B2B Manufacturing Website
├── admin.html                  # Central Executive Admin AI Operating System (19 Views)
├── supabase_schema.sql         # Production PostgreSQL schema (27 tables + audit triggers)
├── Noor_Layers_MFG_Leads.csv   # 41 Pre-researched high-scoring international B2B leads
├── Noor_Layers_MFG_Leads.pdf   # Printable international lead sheet
├── vercel.json                 # Clean URL routing (/admin, /api/inquiry)
├── run_localhost.bat           # One-click Windows local server launcher
├── start_server.ps1            # Native PowerShell HTTP server (Port 8080)
├── push_to_github.bat          # Automated GitHub deployment script
├── api/
│   └── inquiry.js              # Serverless inquiry desk with FormSubmit + Supabase + n8n hooks
├── js/
│   ├── admin-app.js            # Admin NLP command parser, state management & 19 views
│   ├── catalog-app.js          # Interactive public product catalog controller
│   ├── catalog-data.js         # 50+ Real manufactured products & specs
│   └── chatbot.js              # 24/7 Web sales assistant widget (Lumina)
└── images/
    ├── catalog/                # High-resolution manufactured product imagery
    └── *.jpeg                  # Showcase banners & factory photography
```

---

## 3. Executive Control Center (admin.html)

Access the control center locally at `http://localhost:8080/admin.html` or live on Vercel at `https://your-domain.vercel.app/admin`.

### 19 Integrated Navigation Panes:
1. **Overview**: Executive morning briefing, KPI ledger ($48.5K pipeline, 41 leads, 16 replies), and Owner Approval queue.
2. **Leads**: 41 pre-researched international sportswear/streetwear brands with AI scores (0-100), filters, and CSV export.
3. **Companies**: International brand directory across US, UK, Australia, Germany, Netherlands, Sweden, Canada.
4. **Contacts**: Verified founders, creative directors, and sourcing managers with email/WhatsApp/socials.
5. **Email Outreach**: Multi-stage cold sequence tracker (Day 1, 3, 7, 14 cadences).
6. **Email Desk**: Inbound reply classifier (Interested, Price, Sample, Serious Buyer, Spam, Bounce) with AI auto-drafts.
7. **WhatsApp Cloud API**: Daily 20:00 PKT owner report generator & instant dispatch to Ismail Bhatti (+92 315 4533297).
8. **Social Media**: Compliant Instagram monitoring (@noor_layers.mfg) and permitted B2B messaging.
9. **Website Manager**: 99.8% uptime checker, mobile responsiveness, and RFQ form health auditor.
10. **Products & Specs**: 50+ item catalog manager with GSM, composition, MOQ, and sample lead times.
11. **SEO Manager**: International apparel manufacturing keyword rank tracker.
12. **Content Planner**: AI factory reels, craftsmanship posts, and private label educational copy.
13. **Orders Pipeline**: Purchase lifecycle from Inquiry -> Qualified -> Quote -> Sample -> Production -> Shipped.
14. **Quotes**: RFQ cost engine (fleece GSM, cut-and-make, embroidery, trims, shipping).
15. **AI Agents**: 14 autonomous agents with live status, run triggers, and performance logs.
16. **n8n Automations**: 6 production workflow controllers with webhook dispatchers.
17. **Reports & Analytics**: Conversion funnel, response rate, and country performance charts.
18. **Settings & APIs**: Secure browser-saved API keys (Supabase, Gemini/OpenAI, n8n, WhatsApp Cloud API).
19. **System Logs**: Complete audit trail, suppression list, and commercial protection rules.

---

## 4. Central AI Command Bar (NLP)

Press `Ctrl+K` from any screen in the Admin OS to type natural language commands in English or Urdu:
- `"Show me today's leads"`
- `"Find serious clients"`
- `"How many people replied today?"`
- `"Check the website"`
- `"Check SEO"`
- `"Send WhatsApp report"`
- `"Create today's social posts"`

The NLP router parses the intent, queries the dataset, selects the corresponding agent, and renders actionable response cards.

---

## 5. Supabase Setup (Central Memory)

1. Create a project at [https://supabase.com](https://supabase.com).
2. Go to **SQL Editor** in Supabase.
3. Paste and run `supabase_schema.sql`.
4. Copy your **Project URL** and **Anon Key** into **Admin OS → Settings → Supabase Central Database**.

---

## 6. How to Run Locally

Double-click `run_localhost.bat`:
- Public Website: `http://localhost:8080/`
- Admin Control Center: `http://localhost:8080/admin.html`

---

## 7. How to Deploy to Vercel

Double-click `push_to_github.bat`:
Your commits will push to `https://github.com/ismailbatti1/website-bulid.git`, and Vercel will deploy automatically.