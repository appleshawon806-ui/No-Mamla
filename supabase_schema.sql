-- ============================================================================
-- নো মামলা (No Mamla / PathSathi BD) — Supabase PostgreSQL Schema & Seed Data
-- Run this SQL inside Supabase SQL Editor (https://app.supabase.com)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. VEHICLES TABLE (User Garage: Bike / Car + Doc Expiry + Maintenance Notes)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('motorcycle', 'car')),
  year INTEGER NOT NULL DEFAULT 2024,
  color TEXT NOT NULL DEFAULT '#10B981',
  color_name TEXT NOT NULL DEFAULT 'Emerald Green',
  engine_cc INTEGER,
  registration_number TEXT DEFAULT '',
  document_expiry_dates JSONB NOT NULL DEFAULT '{}'::jsonb,
  maintenance_notes TEXT DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read vehicles" ON public.vehicles;
CREATE POLICY "Public read vehicles"
  ON public.vehicles FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public insert vehicles" ON public.vehicles;
CREATE POLICY "Public insert vehicles"
  ON public.vehicles FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public update vehicles" ON public.vehicles;
CREATE POLICY "Public update vehicles"
  ON public.vehicles FOR UPDATE
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete vehicles" ON public.vehicles;
CREATE POLICY "Public delete vehicles"
  ON public.vehicles FOR DELETE
  USING (true);

-- ----------------------------------------------------------------------------
-- 2. TRAFFIC LAWS TABLE (Bike / Car / License BRTA Rules & BDT Fines)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.traffic_laws (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('bike', 'car', 'license')),
  sub_category TEXT NOT NULL DEFAULT 'general',
  sub_category_bn TEXT NOT NULL DEFAULT 'সাধারণ বিধি',
  sub_category_en TEXT NOT NULL DEFAULT 'General Regulations',
  section_number TEXT NOT NULL,
  offense_title TEXT NOT NULL,
  offense_title_bn TEXT NOT NULL,
  fine_amount_bdt INTEGER NOT NULL DEFAULT 0,
  penalty_text_en TEXT NOT NULL,
  penalty_text_bn TEXT NOT NULL,
  details TEXT NOT NULL,
  details_bn TEXT NOT NULL,
  rule_kind TEXT NOT NULL DEFAULT 'enacted_law',
  source_name TEXT NOT NULL DEFAULT 'Road Transport Act, 2018 (Bangladesh)',
  source_url TEXT NOT NULL DEFAULT 'https://brta.gov.bd/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.traffic_laws ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read traffic_laws" ON public.traffic_laws;
CREATE POLICY "Public read traffic_laws"
  ON public.traffic_laws FOR SELECT
  USING (true);

-- ----------------------------------------------------------------------------
-- 3. LEGAL UPDATES TABLE (Latest BRTA & RTHD Announcements & Guidelines)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.legal_updates (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  badge TEXT NOT NULL,
  badge_bn TEXT NOT NULL,
  summary TEXT NOT NULL,
  summary_bn TEXT NOT NULL,
  full_details TEXT NOT NULL,
  full_details_bn TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'legal_update',
  rule_nature TEXT NOT NULL DEFAULT 'published_rules',
  publication_date TEXT NOT NULL DEFAULT '2026-12-01',
  effective_date TEXT NOT NULL DEFAULT '2026-12-01',
  last_verified_at TEXT NOT NULL DEFAULT '2026-12-01',
  verification_status TEXT NOT NULL DEFAULT 'verified',
  source_name TEXT NOT NULL DEFAULT 'Bangladesh Road Transport Authority (BRTA)',
  source_url TEXT NOT NULL DEFAULT 'https://brta.gov.bd/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.legal_updates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read legal_updates" ON public.legal_updates;
CREATE POLICY "Public read legal_updates"
  ON public.legal_updates FOR SELECT
  USING (true);

-- ----------------------------------------------------------------------------
-- 4. MAP ALERTS TABLE (Community Police Checkpost & Traffic Jam Pins)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.map_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_type TEXT NOT NULL CHECK (alert_type IN ('Police Checkpost', 'Traffic Jam')),
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.map_alerts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read map_alerts" ON public.map_alerts;
CREATE POLICY "Public read map_alerts"
  ON public.map_alerts FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public insert map_alerts" ON public.map_alerts;
CREATE POLICY "Public insert map_alerts"
  ON public.map_alerts FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete map_alerts" ON public.map_alerts;
CREATE POLICY "Public delete map_alerts"
  ON public.map_alerts FOR DELETE
  USING (true);

-- ============================================================================
-- SAMPLE BANGLADESHI BRTA SEED DATA
-- ============================================================================

INSERT INTO public.vehicles (brand, model, type, year, color, color_name, engine_cc, registration_number, document_expiry_dates, maintenance_notes, is_active)
SELECT 'Yamaha', 'R15 V4', 'motorcycle', 2024, '#10B981', 'Emerald Green', 155, 'DHAKA METRO-LA-54-2281',
       '{"tax_token":"2027-06-30","insurance":"2027-03-15"}'::jsonb,
       'Next engine oil (10W-40 Yamalube) service at 4,500 km.', true
WHERE NOT EXISTS (SELECT 1 FROM public.vehicles WHERE registration_number = 'DHAKA METRO-LA-54-2281');

INSERT INTO public.vehicles (brand, model, type, year, color, color_name, engine_cc, registration_number, document_expiry_dates, maintenance_notes, is_active)
SELECT 'Toyota', 'Corolla Axio', 'car', 2021, '#0F172A', 'Obsidian Black', 1500, 'DHAKA METRO-GA-39-8410',
       '{"tax_token":"2027-09-20","fitness":"2027-08-10"}'::jsonb,
       'AC filter cleaned; wheel alignment due in 2 months.', false
WHERE NOT EXISTS (SELECT 1 FROM public.vehicles WHERE registration_number = 'DHAKA METRO-GA-39-8410');

-- Traffic Laws (Bike, Car, License)
INSERT INTO public.traffic_laws
  (id, category, sub_category, sub_category_bn, sub_category_en, section_number, offense_title, offense_title_bn, fine_amount_bdt, penalty_text_en, penalty_text_bn, details, details_bn)
VALUES
  ('sb-bike-helmet-sec92', 'bike', 'helmet_pillion', 'হেলমেট ও আরোহী', 'Helmet & Pillion Rules', 'Section 92',
   'Riding without BSTI-approved helmet or carrying extra pillion',
   'বিএসটিআই অনুমোদিত হেলমেট ছাড়া মোটরসাইকেল চালানো বা অতিরিক্ত আরোহী বহন',
   10000, 'Up to BDT 10,000 fine and/or imprisonment + 1–2 demerit points',
   'সর্বোচ্চ ১০,০০০ টাকা জরিমানা অথবা কারাদণ্ড + ১–২ পয়েন্ট কর্তন',
   'Both rider and 1 pillion passenger must wear properly strapped safety helmets under Road Transport Act 2018 & RTR 2022.',
   'সড়ক পরিবহন আইন ২০১৮ অনুযায়ী চালক ও একজন সহযাত্রী উভয়েরই অনুমোদিত হেলমেট স্ট্র্যাপ বেঁধে পরিধান করা বাধ্যতামূলক।'),

  ('sb-bike-speed-sec87', 'bike', 'speed_lane', 'গতিসীমা ও লেন শৃঙ্খলা', 'Speed Limits & Lane Rules', 'Section 87 / Sec 44',
   'Exceeding BRTA Motorcycle Speed Limit (30 km/h City / 60 km/h Highway)',
   'বিআরটিএ নির্ধারিত মোটরসাইকেল গতিসীমা লঙ্ঘন (সিটি ৩০ / হাইওয়ে ৬০ কিমি/ঘণ্টা)',
   10000, 'Up to BDT 10,000 fine and/or up to 3 months imprisonment',
   'সর্বোচ্চ ১০,০০০ টাকা জরিমানা এবং/অথবা সর্বোচ্চ ৩ মাস কারাদণ্ড',
   'Per BRTA Speed Limit Guidelines 2024, motorcycles are capped at 30 km/h on city roads and 60 km/h on highways/expressways.',
   '২০২৪ সালের বিআরটিএ গতিসীমা নির্দেশিকা অনুযায়ী শহরের রাস্তায় মোটরসাইকেলের সর্বোচ্চ গতি ৩০ এবং মহাসড়কে ৬০ কিমি/ঘণ্টা।'),

  ('sb-bike-plate-sec72', 'bike', 'registration_plate', 'নম্বর প্লেট ও রেজিস্ট্রেশন', 'Registration & Number Plate', 'Section 72',
   'Operating motorcycle without valid BRTA Digital Number Plate / Blue Book',
   'বৈধ বিআরটিএ ডিজিটাল নম্বর প্লেট বা রেজিস্ট্রেশন ছাড়া মোটরসাইকেল চালানো',
   50000, 'Up to BDT 50,000 fine and/or up to 6 months imprisonment',
   'সর্বোচ্চ ৫০,০০০ টাকা জরিমানা অথবা ৬ মাস পর্যন্ত কারাদণ্ড',
   'Valid registration certificate (Blue Book/Digital Card) and retro-reflective BRTA number plates are mandatory on public roads.',
   'সড়কে চলাচলের জন্য বৈধ রেজিস্ট্রেশন সনদ ও বিআরটিএ প্রদত্ত ডিজিটাল রেট্রো-রিফ্লেক্টিভ নম্বর প্লেট থাকা আবশ্যক।'),

  ('sb-car-seatbelt-sec92', 'car', 'seatbelt_safety', 'সিটবেল্ট ও নিরাপত্তা', 'Seatbelt & Cabin Safety', 'Section 92',
   'Driving private car without fastened front seatbelts',
   'সিটবেল্ট না বেঁধে প্রাইভেট কার চালানো',
   10000, 'Up to BDT 10,000 fine + demerit point deduction',
   'সর্বোচ্চ ১০,০০০ টাকা জরিমানা + পয়েন্ট কর্তন',
   'Driver and front-seat passenger must fasten seatbelts at all times inside private cars.',
   'প্রাইভেট কার চলন্ত অবস্থায় চালক ও সামনের সিটের যাত্রীর সিটবেল্ট বাঁধা থাকা বাধ্যতামূলক।'),

  ('sb-car-fitness-sec75', 'car', 'fitness_tax', 'ফিটনেস ও ট্যাক্স টোকেন', 'Fitness & Tax Token', 'Section 75 / Sec 76',
   'Driving private car without valid Fitness Certificate or updated Tax Token',
   'মেয়াদোত্তীর্ণ ফিটনেস বা ট্যাক্স টোকেন ছাড়া প্রাইভেট কার চালানো',
   25000, 'Up to BDT 25,000 fine (Sec 75 Fitness) / BDT 10,000 (Sec 76 Tax Token)',
   'ফিটনেস ছাড়া সর্বোচ্চ ২৫,০০০ টাকা ও ট্যাক্স টোকেন ছাড়া ১০,০০০ টাকা জরিমানা',
   'Private cars require periodic BRTA Fitness inspection and up-to-date annual Road Tax Token verification.',
   'প্রাইভেট কারের জন্য বিআরটিএ ফিটনেস সনদ ও বার্ষিক ট্যাক্স টোকেন হালনাগাদ রাখা আইনত বাধ্যতামূলক।'),

  ('sb-car-speed-sec87', 'car', 'speed_expressway', 'গতিসীমা ও এক্সপ্রেসওয়ে', 'Car Speed & Expressway Rules', 'Section 87 / Sec 44',
   'Exceeding BRTA Car Speed Limit (40 km/h City / 80 km/h Highway)',
   'বিআরটিএ নির্ধারিত কার গতিসীমা লঙ্ঘন (সিটি ৪০ / হাইওয়ে ৮০ কিমি/ঘণ্টা)',
   10000, 'Up to BDT 10,000 fine and/or 3 months imprisonment',
   'সর্বোচ্চ ১০,০০০ টাকা জরিমানা ও কারাদণ্ড',
   'Under BRTA 2024 speed limit rules, private cars must stay within 40 km/h in cities and 80 km/h on expressways/highways.',
   'বিআরটিএ ২০২৪ নির্দেশিকা অনুসারে শহরে প্রাইভেট কারের সর্বোচ্চ গতি ৪০ এবং এক্সপ্রেসওয়েতে ৮০ কিমি/ঘণ্টা নির্ধারিত।'),

  ('sb-lic-no-dl-sec66', 'license', 'driving_license', 'ড্রাইভিং লাইসেন্স', 'Driving License Compliance', 'Section 66',
   'Driving a motor vehicle without a valid BRTA Driving License',
   'বৈধ ড্রাইভিং লাইসেন্স ছাড়া মোটরযান চালানো',
   25000, 'Up to BDT 25,000 fine and/or up to 6 months imprisonment',
   'সর্বোচ্চ ২৫,০০০ টাকা জরিমানা এবং/অথবা ৬ মাস পর্যন্ত কারাদণ্ড',
   'Drivers must carry a physical Smart Card DL or verified BRTA e-DL (BSP QR) matching the vehicle class (Motorcycle vs Light Car).',
   'চালকের কাছে যানবাহনের শ্রেণি অনুযায়ী বৈধ স্মার্ট কার্ড লাইসেন্স বা বিআরটিএ ই-ড্রাইভিং লাইসেন্স থাকা বাধ্যতামূলক।'),

  ('sb-lic-learner-rtr2022', 'license', 'learner_permit', 'লার্নার ও বয়সসীমা', 'Learner Permit & Age Eligibility', 'Rule 10–14 (RTR 2022)',
   'Misusing Learner Permit without "L" plate or accompanied licensed driver',
   '"L" চিহ্ন বা প্রশিক্ষিত চালক ছাড়া লার্নার লাইসেন্সে যান চালানো',
   5000, 'Up to BDT 5,000 fine + learner permit cancellation risk',
   'সর্বোচ্চ ৫,০০০ টাকা জরিমানা ও লার্নার বাতিলের ঝুঁকি',
   'Learner permits are valid for 6 months (age 18+ non-pro, 21+ pro) solely for practice with clear "L" signage and zero passengers.',
   'শিক্ষানবিশ লাইসেন্সের মেয়াদ ৬ মাস; গাড়ির সামনে ও পেছনে লাল "L" চিহ্ন প্রদর্শন এবং যাত্রী বহন না করার শর্ত প্রযোজ্য।'),

  ('sb-lic-demerit-sec68', 'license', 'demerit_system', '১২-পয়েন্ট ডিমেরিট বিধি', '12-Point License Demerit System', 'Section 68 / RTR 2022',
   'Accumulating 12 demerit point deductions from repeat traffic violations',
   'একাধিক ট্রাফিক অপরাধে লাইসেন্সের ১২ পয়েন্ট কর্তন ও স্থগিতাদেশ',
   10000, 'Point deductions per offense; 0 remaining points suspends/revokes DL',
   'অপরাধভেদে ১–২ পয়েন্ট কর্তন; ১২ পয়েন্ট শেষ হলে লাইসেন্স স্থগিত বা বাতিল',
   'Every Bangladesh driving license carries 12 credit points. Repeated speeding, signal jumping, or wrong-way driving triggers suspension.',
   'প্রতিটি লাইসেন্সে ১২টি ক্রেডিট পয়েন্ট থাকে। বারবার আইন ভঙ্গে সব পয়েন্ট শেষ হলে বিআরটিএ লাইসেন্স স্থগিত করে।')
ON CONFLICT (id) DO NOTHING;

-- Legal Updates (Latest BRTA & RTHD Feed)
INSERT INTO public.legal_updates
  (id, title, title_bn, badge, badge_bn, summary, summary_bn, full_details, full_details_bn, category, rule_nature, publication_date, effective_date, verification_status, source_name, source_url)
VALUES
  ('sb-upd-speed-2024',
   'Motor Vehicle Speed Limit Guidelines, 2024 Issued',
   'মোটরযানের গতিসীমা নির্দেশিকা, ২০২৪ জারি',
   'Regulations', 'নতুন ট্রাফিক বিধিমালা',
   'Caps expressway speed at 80 km/h (cars) and 60 km/h (motorcycles); city limits 40 km/h (cars) and 30 km/h (motorcycles).',
   'এক্সপ্রেসওয়েতে প্রাইভেট কার ৮০ ও মোটরসাইকেল ৬০ কিমি/ঘণ্টা এবং শহরে কার ৪০ ও বাইক ৩০ কিমি/ঘণ্টা।',
   'Issued under Section 44 of RTA 2018 and Rule 125(4) of RTR 2022 establishing road-specific speed limits nationwide.',
   'সড়ক পরিবহন আইন, ২০১৮ ধারা ৪৪ এবং বিধিমালা ২০২২ বিধি ১২৫(৪) অনুযায়ী সড়কভেদে নির্ধারিত সর্বোচ্চ গতিসীমা কার্যকর হয়েছে।',
   'traffic_regulation', 'published_rules', '2024-05-08', '2024-05-08', 'verified',
   'Bangladesh Road Transport Authority (BRTA)', 'https://brta.gov.bd/'),

  ('sb-upd-edl-2026',
   'Verified BRTA e-DL QR & Digital Paper Inspection Active',
   'বিআরটিএ ই-ড্রাইভিং লাইসেন্স ও ডিজিটাল কাগজ যাচাই চালু',
   'How-To Guide', 'ডিজিটাল গাইড',
   'Traffic police accept official BSP Portal QR e-Driving License and digital tax token verification during roadside checks.',
   'সড়কে চেকপোস্টে বিএসপি পোর্টালের কিউআর-যুক্ত ই-লাইসেন্স ও ডিজিটাল ট্যাক্স টোকেন গ্রহণযোগ্য।',
   'Riders who completed biometrics on bsp.brta.gov.bd can present their verified PDF e-DL alongside Smart Card status.',
   'বিএসপি পোর্টালে বায়োমেট্রিক সম্পন্ন চালকেরা স্মার্ট কার্ড হাতে পাওয়ার আগ পর্যন্ত কিউআর-যুক্ত ই-ড্রাইভিং লাইসেন্স ব্যবহার করতে পারেন।',
   'driving_license', 'published_rules', '2026-12-01', '2026-12-01', 'verified',
   'BRTA Service Portal (BSP)', 'https://bsp.brta.gov.bd/'),

  ('sb-upd-helmet-rta',
   'Zero-Tolerance Helmet & Side-Mirror Drive Across Dhaka',
   'ঢাকায় হেলমেট ও লুকিং গ্লাস সংক্রান্ত বিশেষ অভিযান',
   'Rules & Safety', 'আইন ও নিরাপত্তা',
   'DMP Traffic strictly enforces BSTI helmets for both rider & pillion and working side mirrors on all motorcycles.',
   'চালক ও সহযাত্রী উভয়ের জন্য বিএসটিআই হেলমেট ও দুটি সাইড-মিরর না থাকলে ধারা ৯২-এ ব্যবস্থা নেওয়া হচ্ছে।',
   'Joint BRTA & DMP Traffic mobile courts inspect motorcycle helmets, registration plates, and valid driving licenses across Dhaka.',
   'ঢাকা মেট্রোপলিটন পুলিশ ও বিআরটিএ-এর ভ্রাম্যমাণ আদালত হেলমেট, ডিজিটাল প্লেট ও লাইসেন্স নিয়মিত যাচাই করছে।',
   'road_safety', 'safety_advice', '2026-11-25', '2026-11-25', 'verified',
   'BRTA / Dhaka Metropolitan Traffic', 'https://brta.gov.bd/')
ON CONFLICT (id) DO NOTHING;

-- Map Alerts (Dhaka Community Checkpost & Traffic Jam Pins)
INSERT INTO public.map_alerts (alert_type, latitude, longitude)
SELECT 'Traffic Jam', 23.7561, 90.3872
WHERE NOT EXISTS (SELECT 1 FROM public.map_alerts WHERE alert_type = 'Traffic Jam');

INSERT INTO public.map_alerts (alert_type, latitude, longitude)
SELECT 'Police Checkpost', 23.7654, 90.3895
WHERE NOT EXISTS (SELECT 1 FROM public.map_alerts WHERE alert_type = 'Police Checkpost');

-- ----------------------------------------------------------------------------
-- 5. UNICHAT MESSAGES TABLE (Community Group Chat + Photo Sharing)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.unichat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL DEFAULT 'PathSathi Rider',
  sender_city TEXT NOT NULL DEFAULT 'Dhaka',
  sender_avatar TEXT DEFAULT '',
  message TEXT DEFAULT '',
  image_data TEXT DEFAULT '',
  reply_to_id TEXT DEFAULT '',
  reply_to_sender TEXT DEFAULT '',
  reply_to_text TEXT DEFAULT '',
  reactions JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.unichat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read unichat_messages" ON public.unichat_messages;
CREATE POLICY "Public read unichat_messages"
  ON public.unichat_messages FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public insert unichat_messages" ON public.unichat_messages;
CREATE POLICY "Public insert unichat_messages"
  ON public.unichat_messages FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public update unichat_messages" ON public.unichat_messages;
CREATE POLICY "Public update unichat_messages"
  ON public.unichat_messages FOR UPDATE
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete unichat_messages" ON public.unichat_messages;
CREATE POLICY "Public delete unichat_messages"
  ON public.unichat_messages FOR DELETE
  USING (true);

INSERT INTO public.unichat_messages (sender_name, sender_city, message)
SELECT 'তানভীর আহমেদ', 'Dhaka', 'আসসালামু আলাইকুম! মিরপুর ১০ থেকে ফার্মগেট রোডে আজ কোনো ট্রাফিক বা কাগজপত্র চেকপোস্ট আপডেট আছে কি?'
WHERE NOT EXISTS (SELECT 1 FROM public.unichat_messages);

INSERT INTO public.unichat_messages (sender_name, sender_city, message)
SELECT 'সাকিব হাসান', 'Dhaka', 'বিজয় সরণি সিগন্যালে হেলমেট ও কাগজপত্র চেক চলছে—সবাই ডাবল হেলমেট ও ডিজিটাল প্লেট সাথে রাখবেন।'
WHERE (SELECT COUNT(*) FROM public.unichat_messages) < 2;
