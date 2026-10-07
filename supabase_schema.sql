-- ==============================================================================
-- NOOR LAYERS AI OPERATING SYSTEM - SUPABASE POSTGRESQL PRODUCTION SCHEMA
-- Noor Layers MFG | Custom Apparel & Leather Contract Manufacturing
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. COMPANIES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(255) UNIQUE,
    website VARCHAR(500),
    country VARCHAR(100) NOT NULL,
    city VARCHAR(100),
    industry VARCHAR(150) DEFAULT 'Apparel & Fashion',
    category VARCHAR(150), -- e.g., Sportswear, Streetwear, Leather, Private Label
    company_type VARCHAR(100) DEFAULT 'Brand', -- Brand, Wholesaler, Retailer, Club
    estimated_size VARCHAR(50), -- Startup, Boutique, Mid-Market, Enterprise
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 2. CONTACTS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    full_name VARCHAR(255) NOT NULL,
    title VARCHAR(150), -- Founder, Sourcing Director, Product Manager
    email VARCHAR(255) UNIQUE NOT NULL,
    email_status VARCHAR(50) DEFAULT 'unverified', -- verified, unverified, risky, invalid
    phone VARCHAR(50),
    whatsapp VARCHAR(50),
    linkedin_url VARCHAR(500),
    instagram_handle VARCHAR(100),
    is_primary BOOLEAN DEFAULT true,
    is_blacklisted BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 3. LEAD SOURCES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lead_sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL, -- automated_hunter, website_rfq, website_chat, instagram, manual
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 4. LEADS (CENTRAL CRM PROSPECTS & INQUIRIES)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
    contact_id UUID REFERENCES public.contacts(id) ON DELETE SET NULL,
    source_id UUID REFERENCES public.lead_sources(id) ON DELETE SET NULL,
    source_name VARCHAR(100) DEFAULT 'automated_hunter',
    title VARCHAR(255),
    status VARCHAR(50) NOT NULL DEFAULT 'New Lead', 
    -- New Lead, Researching, Qualified, Contacted, Replied, Interested, Serious Client,
    -- Quote Requested, Quote Sent, Sample Requested, Negotiation, Order Confirmed, 
    -- Production, Shipped, Completed, Lost, Do Not Contact
    priority VARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High, Urgent
    lead_score INTEGER DEFAULT 50 CHECK (lead_score >= 0 AND lead_score <= 100),
    seriousness_score INTEGER DEFAULT 0 CHECK (seriousness_score >= 0 AND seriousness_score <= 100),
    qualification_notes TEXT,
    target_products TEXT[], -- e.g. {"Custom Jackets", "Heavyweight Hoodies", "Sportswear"}
    estimated_quantity INTEGER,
    estimated_value_usd NUMERIC(12, 2),
    manufacturing_fit_reason TEXT,
    last_contacted_at TIMESTAMPTZ,
    next_follow_up_at TIMESTAMPTZ,
    do_not_contact BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 5. LEAD SCORES (AUDIT BREAKDOWN)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lead_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
    overall_score INTEGER NOT NULL,
    industry_relevance INTEGER DEFAULT 0, -- max 25
    location_score INTEGER DEFAULT 0,      -- max 20
    product_fit_score INTEGER DEFAULT 0,   -- max 25
    b2b_viability_score INTEGER DEFAULT 0, -- max 15
    contact_data_score INTEGER DEFAULT 0,  -- max 15
    reasoning TEXT,
    scored_by_agent VARCHAR(100) DEFAULT 'Lead Qualification Agent',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 6. EMAIL CAMPAIGNS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.email_campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    target_segment VARCHAR(150),
    status VARCHAR(50) DEFAULT 'draft', -- draft, scheduled, running, paused, completed
    total_recipients INTEGER DEFAULT 0,
    total_sent INTEGER DEFAULT 0,
    total_opened INTEGER DEFAULT 0,
    total_replied INTEGER DEFAULT 0,
    total_bounced INTEGER DEFAULT 0,
    scheduled_start TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 7. EMAILS (OUTBOUND & INBOUND RECORDS)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.emails (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID REFERENCES public.email_campaigns(id) ON DELETE SET NULL,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    contact_id UUID REFERENCES public.contacts(id) ON DELETE SET NULL,
    direction VARCHAR(20) NOT NULL DEFAULT 'outbound', -- outbound, inbound
    subject VARCHAR(500) NOT NULL,
    body_text TEXT NOT NULL,
    body_html TEXT,
    from_email VARCHAR(255) NOT NULL,
    to_email VARCHAR(255) NOT NULL,
    reply_to VARCHAR(255),
    message_id VARCHAR(255),
    thread_id VARCHAR(255),
    status VARCHAR(50) DEFAULT 'draft', -- draft, pending_approval, sent, delivered, failed, received
    classification VARCHAR(50), 
    -- interested, not_interested, pricing_request, sample_request, moq_inquiry, 
    -- production_inquiry, serious_buyer, spam, bounce, unsubscribe, general
    needs_owner_approval BOOLEAN DEFAULT false,
    owner_approved BOOLEAN DEFAULT false,
    suggested_reply TEXT,
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 8. EMAIL EVENTS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.email_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email_id UUID REFERENCES public.emails(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL, -- sent, delivered, open, click, reply, bounce, complaint, unsubscribe
    event_data JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 9. MESSAGES (MULTI-CHANNEL: WHATSAPP, WEB CHAT, RFQ)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    channel VARCHAR(50) NOT NULL, -- whatsapp, web_rfq, web_chat, email, instagram
    direction VARCHAR(20) NOT NULL DEFAULT 'inbound', -- inbound, outbound
    sender_identifier VARCHAR(255) NOT NULL,
    recipient_identifier VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    metadata JSONB,
    status VARCHAR(50) DEFAULT 'received',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 10. SOCIAL ACCOUNTS & 11. SOCIAL MESSAGES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.social_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform VARCHAR(50) NOT NULL, -- instagram, facebook, linkedin, tiktok
    account_handle VARCHAR(100) NOT NULL,
    account_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    last_synced_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.social_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    social_account_id UUID REFERENCES public.social_accounts(id) ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL,
    external_id VARCHAR(255),
    message_type VARCHAR(50), -- dm, comment, mention
    author_username VARCHAR(150),
    author_name VARCHAR(255),
    content TEXT NOT NULL,
    is_lead_opportunity BOOLEAN DEFAULT false,
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 12. WEBSITE PAGES & 13. WEBSITE PRODUCTS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.website_pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    path VARCHAR(255) UNIQUE NOT NULL, -- /, /catalog, /admin, etc.
    title VARCHAR(255) NOT NULL,
    meta_description TEXT,
    http_status INTEGER DEFAULT 200,
    page_speed_score INTEGER,
    last_checked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.website_products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sku VARCHAR(100) UNIQUE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    specifications JSONB,
    moq INTEGER DEFAULT 50,
    sample_lead_time_days INTEGER DEFAULT 7,
    production_lead_time_days INTEGER DEFAULT 21,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    seo_title VARCHAR(255),
    seo_description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 14. WEBSITE ISSUES & 15. SEO TASKS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.website_issues (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    page_id UUID REFERENCES public.website_pages(id) ON DELETE CASCADE,
    issue_type VARCHAR(100) NOT NULL, -- broken_link, missing_image, slow_lcp, form_error, layout_shift
    severity VARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High, Critical
    description TEXT NOT NULL,
    recommended_fix TEXT,
    auto_fixable BOOLEAN DEFAULT false,
    status VARCHAR(50) DEFAULT 'open', -- open, fixed, ignored
    detected_by VARCHAR(100) DEFAULT 'Website Manager Agent',
    detected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    resolved_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.seo_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    target_url VARCHAR(500) NOT NULL,
    task_category VARCHAR(100) NOT NULL, -- title_tag, meta_desc, heading_structure, image_alt, content_gap
    current_value TEXT,
    suggested_value TEXT,
    expected_impact VARCHAR(50) DEFAULT 'Medium',
    status VARCHAR(50) DEFAULT 'pending', -- pending, applied, rejected
    agent_name VARCHAR(100) DEFAULT 'SEO Agent',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    applied_at TIMESTAMPTZ
);

-- ------------------------------------------------------------------------------
-- 16. CONTENT POSTS (SOCIAL & B2B)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.content_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    topic_category VARCHAR(100) NOT NULL, -- factory_tour, custom_hoodies, leather_jackets, b2b_education
    target_platforms TEXT[] DEFAULT '{"instagram", "linkedin"}',
    caption TEXT NOT NULL,
    hashtags TEXT[],
    image_prompt TEXT,
    image_url VARCHAR(500),
    cta VARCHAR(255),
    scheduled_for TIMESTAMPTZ,
    status VARCHAR(50) DEFAULT 'draft', -- draft, approved, scheduled, published
    performance_metrics JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 17. QUOTES & 18. ORDERS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quotes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quote_number VARCHAR(50) UNIQUE NOT NULL,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
    items JSONB NOT NULL, -- [{ product: 'Hoodie', gsm: 450, qty: 300, unit_price: 18.5 }]
    subtotal NUMERIC(12, 2) NOT NULL,
    shipping_estimate NUMERIC(12, 2) DEFAULT 0,
    total_amount NUMERIC(12, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'USD',
    valid_until DATE,
    status VARCHAR(50) DEFAULT 'draft', -- draft, pending_owner_approval, sent, accepted, rejected, expired
    requires_owner_approval BOOLEAN DEFAULT true,
    owner_approved BOOLEAN DEFAULT false,
    owner_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    quote_id UUID REFERENCES public.quotes(id) ON DELETE SET NULL,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
    product_summary VARCHAR(500) NOT NULL,
    total_quantity INTEGER NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'USD',
    status VARCHAR(50) DEFAULT 'order_confirmed', 
    -- order_confirmed, sample_in_progress, bulk_production, quality_inspection, packaging, shipped, delivered, completed
    production_milestones JSONB,
    destination_country VARCHAR(100),
    tracking_number VARCHAR(150),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 19. FOLLOW UPS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.follow_ups (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
    sequence_step INTEGER DEFAULT 1,
    scheduled_at TIMESTAMPTZ NOT NULL,
    channel VARCHAR(50) DEFAULT 'email', -- email, whatsapp, phone
    suggested_message TEXT,
    status VARCHAR(50) DEFAULT 'pending', -- pending, completed, cancelled, skipped
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 20. AGENT TASKS & 21. AGENT LOGS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.agent_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_name VARCHAR(100) NOT NULL, 
    -- Lead Hunter, Lead Researcher, Lead Qualifier, Email Agent, Reply Agent,
    -- WhatsApp Agent, Website Manager, Product Agent, SEO Agent, Social Agent,
    -- Sales Agent, Order Agent, Reporting Agent, Monitor Agent
    task_type VARCHAR(100) NOT NULL,
    input_payload JSONB,
    output_result JSONB,
    status VARCHAR(50) DEFAULT 'pending', -- pending, running, completed, failed
    error_message TEXT,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.agent_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_name VARCHAR(100) NOT NULL,
    log_level VARCHAR(20) DEFAULT 'info', -- debug, info, warn, error
    message TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 22. AUTOMATION RUNS (N8N)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.automation_runs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workflow_name VARCHAR(150) NOT NULL,
    execution_id VARCHAR(100),
    status VARCHAR(50) NOT NULL, -- success, failed, running, retrying
    items_processed INTEGER DEFAULT 0,
    duration_ms INTEGER,
    error_detail TEXT,
    trigger_type VARCHAR(50) DEFAULT 'schedule', -- schedule, webhook, manual
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 23. DAILY REPORTS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.daily_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_date DATE NOT NULL UNIQUE DEFAULT CURRENT_DATE,
    leads_found INTEGER DEFAULT 0,
    qualified_leads INTEGER DEFAULT 0,
    emails_sent INTEGER DEFAULT 0,
    replies_received INTEGER DEFAULT 0,
    serious_clients INTEGER DEFAULT 0,
    quotes_requested INTEGER DEFAULT 0,
    orders_confirmed INTEGER DEFAULT 0,
    estimated_pipeline_usd NUMERIC(12, 2) DEFAULT 0,
    executive_summary TEXT,
    raw_metrics JSONB,
    sent_to_whatsapp BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 24. SUPPRESSION LIST & 25. BLACKLIST
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.suppression_list (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    reason VARCHAR(100) NOT NULL, -- unsubscribe, bounce, spam_complaint, manual_suppress
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blacklist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    domain_or_email VARCHAR(255) UNIQUE NOT NULL,
    pattern_type VARCHAR(50) DEFAULT 'domain', -- domain, email, ip
    reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 26. SETTINGS & 27. API INTEGRATIONS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.api_integrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    service_name VARCHAR(100) UNIQUE NOT NULL, -- supabase, n8n, gemini_ai, whatsapp_cloud, resend_email, instagram
    is_connected BOOLEAN DEFAULT false,
    endpoint_url VARCHAR(500),
    auth_identifier VARCHAR(255),
    last_ping_status VARCHAR(50) DEFAULT 'unknown', -- healthy, warning, error, disconnected
    last_ping_at TIMESTAMPTZ,
    configuration JSONB,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- INDEXES FOR MAXIMUM QUERY SPEED
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_score ON public.leads(lead_score DESC);
CREATE INDEX IF NOT EXISTS idx_leads_company ON public.leads(company_id);
CREATE INDEX IF NOT EXISTS idx_emails_lead ON public.emails(lead_id);
CREATE INDEX IF NOT EXISTS idx_emails_status ON public.emails(status);
CREATE INDEX IF NOT EXISTS idx_messages_lead ON public.messages(lead_id);
CREATE INDEX IF NOT EXISTS idx_agent_logs_level ON public.agent_logs(log_level);
CREATE INDEX IF NOT EXISTS idx_agent_tasks_agent ON public.agent_tasks(agent_name);

-- ------------------------------------------------------------------------------
-- AUTO UPDATED_AT TRIGGER FUNCTION
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_companies_modtime BEFORE UPDATE ON public.companies FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_contacts_modtime BEFORE UPDATE ON public.contacts FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_leads_modtime BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_quotes_modtime BEFORE UPDATE ON public.quotes FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_orders_modtime BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- ------------------------------------------------------------------------------
-- SEED DATA: INITIAL SYSTEM SETTINGS & SOURCES
-- ------------------------------------------------------------------------------
INSERT INTO public.lead_sources (code, name, description) VALUES
('automated_hunter', 'AI Lead Hunter Agent', 'Automated twice-daily targeted web and registry scan'),
('website_rfq', 'Official Website RFQ Form', 'Inquiries submitted directly via Noor Layers MFG quote desk'),
('website_chat', 'Lumina 24/7 Web Sales Agent', 'Captured through website conversational widget'),
('instagram', 'Instagram B2B Direct Interaction', 'Permitted messages & comments from high-growth labels'),
('manual', 'Direct Trade Fair / Personal Import', 'Introduced via direct phone or WhatsApp conversation')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.settings (key, value, description) VALUES
('company_profile', '{"name": "Noor Layers MFG", "hub": "Sialkot Export Zone, Pakistan", "owner": "Ismail Bhatti", "whatsapp": "+92 315 4533297", "email": "ismailbatti78612@gmail.com"}', 'Core manufacturer corporate identity'),
('ai_provider_config', '{"provider": "Google Gemini", "model": "gemini-1.5-flash", "temperature": 0.3, "auto_reply_enabled": true, "max_tokens": 1500}', 'Active cognitive AI runtime configuration'),
('owner_notification_rules', '{"whatsapp_alerts": true, "email_alerts": true, "urgent_order_threshold_usd": 5000, "daily_report_time": "20:00"}', 'Thresholds and timings for owner briefings')
ON CONFLICT (key) DO NOTHING;
