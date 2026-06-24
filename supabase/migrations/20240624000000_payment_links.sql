-- Create payment_links table
CREATE TABLE IF NOT EXISTS public.payment_links (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    link_id VARCHAR(50) UNIQUE NOT NULL, -- The short ID for the URL (e.g., 'a1b2c3d4')
    amount NUMERIC NOT NULL,
    currency VARCHAR(10) DEFAULT 'XLM',
    description VARCHAR(255),
    customer_info VARCHAR(255),
    metadata JSONB,
    private_settlement BOOLEAN DEFAULT false,
    wallet_address VARCHAR(255) NOT NULL, -- The destination wallet
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE
);

-- Set up Row Level Security
ALTER TABLE public.payment_links ENABLE ROW LEVEL SECURITY;

-- Allow public read access to payment links (so checkout page can fetch it by link_id)
CREATE POLICY "Allow public read access on payment_links"
    ON public.payment_links FOR SELECT
    USING (true);

-- Allow authenticated users to insert their own links
-- For the sake of this prototype and testing, we will allow insert by anyone (or handle auth securely in API)
CREATE POLICY "Allow anon insert on payment_links"
    ON public.payment_links FOR INSERT
    WITH CHECK (true);

-- Create subscriptions table
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    plan_name VARCHAR(100) NOT NULL,
    amount NUMERIC NOT NULL,
    currency VARCHAR(10) DEFAULT 'USDC',
    billing_cycle VARCHAR(20) NOT NULL, -- 'weekly', 'monthly'
    active_subscribers INTEGER DEFAULT 0,
    wallet_address VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up RLS
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access on subscriptions"
    ON public.subscriptions FOR SELECT USING (true);
CREATE POLICY "Allow anon insert on subscriptions"
    ON public.subscriptions FOR INSERT WITH CHECK (true);
