-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.addresses (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  address text NOT NULL,
  label text,
  created_at timestamp with time zone DEFAULT now(),
  is_default boolean DEFAULT false,
  street_address text,
  landmark text,
  city text,
  state text,
  pincode text,
  CONSTRAINT addresses_pkey PRIMARY KEY (id),
  CONSTRAINT addresses_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.billing_cycles (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  credit_account_id uuid NOT NULL,
  cycle_start_date date NOT NULL,
  cycle_end_date date NOT NULL,
  due_date date NOT NULL,
  opening_balance numeric DEFAULT 0.00,
  total_charges numeric DEFAULT 0.00,
  total_payments numeric DEFAULT 0.00,
  outstanding_amount numeric DEFAULT 0.00,
  status text DEFAULT 'open'::text CHECK (status = ANY (ARRAY['open'::text, 'closed'::text, 'overdue'::text])),
  paid_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT billing_cycles_pkey PRIMARY KEY (id),
  CONSTRAINT billing_cycles_credit_account_id_fkey FOREIGN KEY (credit_account_id) REFERENCES public.business_credit_accounts(id)
);
CREATE TABLE public.brand_discounts (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL,
  min_quantity numeric NOT NULL,
  max_quantity numeric,
  discount_percent numeric NOT NULL CHECK (discount_percent >= 0::numeric AND discount_percent <= 100::numeric),
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT brand_discounts_pkey PRIMARY KEY (id),
  CONSTRAINT brand_discounts_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.brands (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  logo_url text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  catalog_pdf_url text,
  about_text text,
  is_featured boolean DEFAULT false,
  auto_resize_logo boolean DEFAULT true,
  CONSTRAINT brands_pkey PRIMARY KEY (id)
);
CREATE TABLE public.business_credit_accounts (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  credit_limit numeric DEFAULT 500000.00,
  available_credit numeric DEFAULT 500000.00,
  used_credit numeric DEFAULT 0.00,
  kyc_status text DEFAULT 'pending'::text CHECK (kyc_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text])),
  kyc_approved_at timestamp with time zone,
  status text DEFAULT 'active'::text CHECK (status = ANY (ARRAY['active'::text, 'suspended'::text, 'closed'::text])),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT business_credit_accounts_pkey PRIMARY KEY (id),
  CONSTRAINT business_credit_accounts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.categories (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  description text,
  image_url text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  thumbnail_url text,
  detail_level text DEFAULT 'short'::text CHECK (detail_level = ANY (ARRAY['short'::text, 'detailed'::text])),
  rules jsonb DEFAULT '{}'::jsonb,
  CONSTRAINT categories_pkey PRIMARY KEY (id)
);
CREATE TABLE public.category_rules (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL,
  allowed_brands ARRAY DEFAULT '{}'::uuid[],
  allowed_products ARRAY DEFAULT '{}'::uuid[],
  visibility_rules jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT category_rules_pkey PRIMARY KEY (id),
  CONSTRAINT category_rules_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id)
);
CREATE TABLE public.cms_content (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  content_key text NOT NULL UNIQUE,
  content_value text NOT NULL,
  content_type text DEFAULT 'text'::text CHECK (content_type = ANY (ARRAY['text'::text, 'html'::text, 'json'::text])),
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT cms_content_pkey PRIMARY KEY (id)
);
CREATE TABLE public.coupons (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  description text,
  discount_type text NOT NULL CHECK (discount_type = ANY (ARRAY['percentage'::text, 'fixed'::text])),
  discount_value numeric NOT NULL,
  min_order_value numeric DEFAULT 0,
  max_discount numeric,
  valid_from timestamp with time zone NOT NULL DEFAULT now(),
  valid_to timestamp with time zone,
  usage_limit integer,
  times_used integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT coupons_pkey PRIMARY KEY (id)
);
CREATE TABLE public.credit (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  credit_limit numeric NOT NULL,
  overdue boolean DEFAULT false,
  history jsonb,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT credit_pkey PRIMARY KEY (id),
  CONSTRAINT credit_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.credit_payments (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  credit_account_id uuid NOT NULL,
  billing_cycle_id uuid,
  payment_method text NOT NULL CHECK (payment_method = ANY (ARRAY['online'::text, 'bank_transfer'::text, 'cheque'::text, 'other'::text])),
  amount numeric NOT NULL,
  payment_status text DEFAULT 'pending'::text CHECK (payment_status = ANY (ARRAY['pending'::text, 'completed'::text, 'failed'::text, 'refunded'::text])),
  transaction_id text,
  payment_date timestamp with time zone,
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT credit_payments_pkey PRIMARY KEY (id),
  CONSTRAINT credit_payments_credit_account_id_fkey FOREIGN KEY (credit_account_id) REFERENCES public.business_credit_accounts(id),
  CONSTRAINT credit_payments_billing_cycle_id_fkey FOREIGN KEY (billing_cycle_id) REFERENCES public.billing_cycles(id)
);
CREATE TABLE public.credit_statements (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  credit_account_id uuid NOT NULL,
  statement_period_start date NOT NULL,
  statement_period_end date NOT NULL,
  opening_balance numeric NOT NULL,
  closing_balance numeric NOT NULL,
  total_debits numeric DEFAULT 0.00,
  total_credits numeric DEFAULT 0.00,
  generated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT credit_statements_pkey PRIMARY KEY (id),
  CONSTRAINT credit_statements_credit_account_id_fkey FOREIGN KEY (credit_account_id) REFERENCES public.business_credit_accounts(id)
);
CREATE TABLE public.credit_usage (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  credit_account_id uuid NOT NULL,
  order_id uuid,
  quote_request_id uuid,
  transaction_type text NOT NULL CHECK (transaction_type = ANY (ARRAY['debit'::text, 'credit'::text, 'payment'::text, 'adjustment'::text])),
  amount numeric NOT NULL,
  description text,
  balance_after numeric NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT credit_usage_pkey PRIMARY KEY (id),
  CONSTRAINT credit_usage_credit_account_id_fkey FOREIGN KEY (credit_account_id) REFERENCES public.business_credit_accounts(id),
  CONSTRAINT credit_usage_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id),
  CONSTRAINT credit_usage_quote_request_id_fkey FOREIGN KEY (quote_request_id) REFERENCES public.quote_requests(id)
);
CREATE TABLE public.enquiries (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id uuid,
  user_id uuid,
  name text,
  email text,
  phone text,
  message text NOT NULL,
  status text DEFAULT 'pending'::text,
  created_at timestamp with time zone DEFAULT now(),
  product_name text,
  category text,
  contact_email text,
  contact_phone text,
  admin_notes text,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT enquiries_pkey PRIMARY KEY (id),
  CONSTRAINT enquiries_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.featured_brands (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT featured_brands_pkey PRIMARY KEY (id),
  CONSTRAINT featured_brands_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.featured_products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT featured_products_pkey PRIMARY KEY (id),
  CONSTRAINT featured_products_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);
CREATE TABLE public.image_slides (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title text,
  description text,
  image_url text NOT NULL,
  link_url text,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  brand_id uuid,
  CONSTRAINT image_slides_pkey PRIMARY KEY (id),
  CONSTRAINT image_slides_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.inventory (
  product_id text NOT NULL,
  current_stock integer NOT NULL DEFAULT 0,
  low_stock_threshold integer NOT NULL DEFAULT 5,
  last_updated timestamp with time zone DEFAULT now(),
  CONSTRAINT inventory_pkey PRIMARY KEY (product_id)
);
CREATE TABLE public.inventory_logs (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id text NOT NULL,
  change_type text NOT NULL CHECK (change_type = ANY (ARRAY['add'::text, 'reduce'::text])),
  quantity integer NOT NULL,
  reason text,
  updated_by uuid,
  source_ref text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT inventory_logs_pkey PRIMARY KEY (id),
  CONSTRAINT inventory_logs_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.inventory(product_id)
);
CREATE TABLE public.invoices (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  quotation_id uuid,
  user_id uuid,
  company_name text NOT NULL,
  bank_details text NOT NULL,
  status text NOT NULL CHECK (status = ANY (ARRAY['pending'::text, 'paid'::text, 'overdue'::text])),
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT invoices_pkey PRIMARY KEY (id),
  CONSTRAINT invoices_quotation_id_fkey FOREIGN KEY (quotation_id) REFERENCES public.quotations(id),
  CONSTRAINT invoices_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.notifications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  type text NOT NULL CHECK (type = ANY (ARRAY['order'::text, 'quotation'::text, 'return'::text, 'refund'::text, 'payment'::text, 'system'::text, 'enquiry'::text, 'other'::text])),
  message text NOT NULL,
  status text DEFAULT 'unread'::text,
  created_at timestamp with time zone DEFAULT now(),
  sender_id uuid,
  sent_by_admin boolean DEFAULT false,
  source text NOT NULL CHECK (source = ANY (ARRAY['admin'::text, 'app'::text, 'system'::text])),
  target text NOT NULL CHECK (target = ANY (ARRAY['admin'::text, 'user'::text])),
  reference_id uuid,
  is_read boolean DEFAULT false,
  sound_played boolean DEFAULT false,
  metadata jsonb,
  title text NOT NULL DEFAULT ''::text,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT notifications_pkey PRIMARY KEY (id),
  CONSTRAINT notifications_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES public.users(id),
  CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.order_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL,
  product_id uuid NOT NULL,
  product_name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price numeric NOT NULL,
  total_price numeric NOT NULL,
  quality_option_id text,
  quality_option_name text,
  unit text DEFAULT 'units'::text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id),
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);
CREATE TABLE public.orders (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text NOT NULL,
  payment_method text NOT NULL,
  payment_status text DEFAULT 'pending'::text,
  order_status text DEFAULT 'pending'::text CHECK (order_status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'in_transport'::text, 'delivered'::text, 'returned'::text, 'cancelled'::text, 'completed'::text, 'processing'::text, 'quoted'::text, 'rejected'::text])),
  notes text,
  gst_number text,
  total_amount numeric DEFAULT 0,
  subtotal numeric DEFAULT 0,
  gst_amount numeric DEFAULT 0,
  delivery_charge numeric DEFAULT 50,
  invoice_required boolean DEFAULT false,
  items jsonb DEFAULT '[]'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  estimated_delivery timestamp with time zone,
  tracking_milestones jsonb DEFAULT '{}'::jsonb,
  delivered_at timestamp with time zone,
  has_return boolean DEFAULT false,
  return_status text,
  return_requested_at timestamp with time zone,
  status_notes text,
  CONSTRAINT orders_pkey PRIMARY KEY (id),
  CONSTRAINT orders_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.product_brand_mapping (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL,
  brand_id uuid NOT NULL,
  is_primary boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT product_brand_mapping_pkey PRIMARY KEY (id),
  CONSTRAINT product_brand_mapping_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id),
  CONSTRAINT product_brand_mapping_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.product_units (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL,
  unit_id uuid NOT NULL,
  is_default boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT product_units_pkey PRIMARY KEY (id),
  CONSTRAINT product_units_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id),
  CONSTRAINT product_units_unit_id_fkey FOREIGN KEY (unit_id) REFERENCES public.units(id)
);
CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id text NOT NULL UNIQUE,
  brand_id uuid,
  category text,
  subcategory text,
  product_name text NOT NULL,
  description text,
  mrp numeric,
  hsn_number text,
  gst_percent numeric,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  discount_percent numeric,
  final_price numeric,
  photos ARRAY DEFAULT '{}'::text[],
  unit text,
  quality_options jsonb DEFAULT '[]'::jsonb,
  stock_status character varying DEFAULT 'in_stock'::character varying CHECK (stock_status::text = ANY (ARRAY['in_stock'::character varying, 'out_of_stock'::character varying]::text[])),
  pricing_type character varying DEFAULT 'fixed_price'::character varying CHECK (pricing_type::text = ANY (ARRAY['fixed_price'::character varying, 'whatsapp_request'::character varying, 'quote_request'::character varying]::text[])),
  whatsapp_message text,
  quote_instructions text,
  brand_ids jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  enable_quote_request boolean DEFAULT true,
  admin_quote_note text,
  grid_layout text DEFAULT '1x1'::text CHECK (grid_layout = ANY (ARRAY['1x1'::text, '1x3'::text])),
  CONSTRAINT products_pkey PRIMARY KEY (id),
  CONSTRAINT products_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.products_backup (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  product_id text NOT NULL UNIQUE,
  brand_id uuid,
  category text,
  subcategory text,
  product_name text NOT NULL,
  description text,
  mrp numeric,
  hsn_number text,
  gst_percent numeric,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  discount_percent numeric,
  final_price numeric,
  photos ARRAY DEFAULT '{}'::text[],
  unit text,
  quality_options jsonb DEFAULT '[]'::jsonb,
  stock_status character varying DEFAULT 'in_stock'::character varying CHECK (stock_status::text = ANY (ARRAY['in_stock'::character varying, 'out_of_stock'::character varying]::text[])),
  pricing_type character varying DEFAULT 'fixed_price'::character varying CHECK (pricing_type::text = ANY (ARRAY['fixed_price'::character varying, 'whatsapp_request'::character varying, 'quote_request'::character varying]::text[])),
  whatsapp_message text,
  quote_instructions text,
  brand_ids jsonb DEFAULT '[]'::jsonb,
  CONSTRAINT products_backup_pkey PRIMARY KEY (id),
  CONSTRAINT products_backup_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.quotations (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  product_id uuid,
  notes text,
  status text NOT NULL CHECK (status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text])),
  price numeric,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT quotations_pkey PRIMARY KEY (id),
  CONSTRAINT quotations_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.quote_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  quote_id uuid,
  quality_option_id text,
  quality_option_name text NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  unit text NOT NULL,
  unit_price numeric NOT NULL DEFAULT 0,
  total_price numeric NOT NULL DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  brand_id uuid,
  brand_name text,
  CONSTRAINT quote_items_pkey PRIMARY KEY (id),
  CONSTRAINT quote_items_quote_id_fkey FOREIGN KEY (quote_id) REFERENCES public.quotes(id),
  CONSTRAINT quote_items_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.quote_request_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  quote_request_id uuid,
  quality_option_id text,
  quality_option_name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit text DEFAULT 'units'::text,
  created_at timestamp with time zone DEFAULT now(),
  product_id uuid,
  product_name text,
  category text,
  brand_id uuid,
  notes text,
  CONSTRAINT quote_request_items_pkey PRIMARY KEY (id),
  CONSTRAINT quote_request_items_quote_request_id_fkey FOREIGN KEY (quote_request_id) REFERENCES public.quote_requests(id),
  CONSTRAINT quote_request_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id),
  CONSTRAINT quote_request_items_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id)
);
CREATE TABLE public.quote_requests (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  product_name text NOT NULL,
  category text,
  brand_id uuid,
  status text DEFAULT 'pending'::text,
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  request_type text DEFAULT 'single'::text CHECK (request_type = ANY (ARRAY['single'::text, 'multiple'::text])),
  consolidated_name text,
  product_id uuid,
  transport_charges numeric DEFAULT 0,
  admin_status text DEFAULT 'new'::text CHECK (admin_status = ANY (ARRAY['new'::text, 'processing'::text, 'closed'::text])),
  total_amount numeric DEFAULT 0,
  CONSTRAINT quote_requests_pkey PRIMARY KEY (id),
  CONSTRAINT quote_requests_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id),
  CONSTRAINT quote_requests_brand_id_fkey FOREIGN KEY (brand_id) REFERENCES public.brands(id),
  CONSTRAINT quote_requests_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);
CREATE TABLE public.quotes (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  quote_request_id uuid,
  admin_user_id uuid,
  status text DEFAULT 'pending'::text CHECK (status = ANY (ARRAY['pending'::text, 'accepted'::text, 'rejected'::text, 'expired'::text, 'archived'::text])),
  subtotal numeric NOT NULL DEFAULT 0,
  tax_amount numeric DEFAULT 0,
  total_amount numeric NOT NULL DEFAULT 0,
  validity_days integer DEFAULT 7,
  payment_terms text,
  additional_notes text,
  bank_name text,
  account_number text,
  ifsc_code text,
  upi_id text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  order_status character varying DEFAULT 'pending'::character varying CHECK (order_status::text = ANY (ARRAY['pending'::character varying, 'confirmed'::character varying, 'in_transport'::character varying, 'delivered'::character varying, 'returned'::character varying, 'cancelled'::character varying, 'completed'::character varying, 'processing'::character varying, 'quoted'::character varying, 'rejected'::character varying]::text[])),
  status_notes text,
  transport_charges numeric DEFAULT 0,
  CONSTRAINT quotes_pkey PRIMARY KEY (id),
  CONSTRAINT quotes_quote_request_id_fkey FOREIGN KEY (quote_request_id) REFERENCES public.quote_requests(id),
  CONSTRAINT quotes_admin_user_id_fkey FOREIGN KEY (admin_user_id) REFERENCES public.users(id)
);
CREATE TABLE public.return_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  return_id uuid NOT NULL,
  product_id text NOT NULL,
  product_name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price numeric NOT NULL,
  total_price numeric NOT NULL,
  quality_option_name text,
  unit text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT return_items_pkey PRIMARY KEY (id),
  CONSTRAINT return_items_return_id_fkey FOREIGN KEY (return_id) REFERENCES public.returns(id)
);
CREATE TABLE public.returns (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL,
  user_id uuid NOT NULL,
  return_status text DEFAULT 'pending'::text CHECK (return_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text, 'completed'::text, 'cancelled'::text])),
  return_reason text,
  notes text,
  refund_amount numeric DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT returns_pkey PRIMARY KEY (id),
  CONSTRAINT returns_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id),
  CONSTRAINT returns_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.schema_migrations (
  version text NOT NULL,
  applied_at timestamp with time zone DEFAULT now(),
  CONSTRAINT schema_migrations_pkey PRIMARY KEY (version)
);
CREATE TABLE public.settings (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  value jsonb NOT NULL,
  description text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT settings_pkey PRIMARY KEY (id)
);
CREATE TABLE public.tax_config (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  config_key text NOT NULL UNIQUE,
  config_value jsonb NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT tax_config_pkey PRIMARY KEY (id)
);
CREATE TABLE public.units (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text NOT NULL UNIQUE,
  symbol text,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT units_pkey PRIMARY KEY (id)
);
CREATE TABLE public.users (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile character varying NOT NULL UNIQUE,
  email text UNIQUE,
  pan character varying UNIQUE,
  password_hash text,
  role text NOT NULL CHECK (role = ANY (ARRAY['customer'::text, 'admin'::text])),
  credit_limit numeric DEFAULT 0,
  status text DEFAULT 'active'::text,
  created_at timestamp with time zone DEFAULT now(),
  gst_number character varying UNIQUE,
  user_type text DEFAULT 'individual'::text CHECK (user_type = ANY (ARRAY['individual'::text, 'company'::text])),
  company_name text,
  is_gst_registered boolean DEFAULT false,
  is_business boolean DEFAULT false,
  pan_number text,
  business_name text,
  fcm_token text,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT users_pkey PRIMARY KEY (id)
);
CREATE TABLE public.wishlist (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  product_id uuid NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT wishlist_pkey PRIMARY KEY (id),
  CONSTRAINT wishlist_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id),
  CONSTRAINT wishlist_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);