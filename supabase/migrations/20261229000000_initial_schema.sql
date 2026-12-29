-- Purple Eduhive International Institute
-- Initial Production Schema for Supabase (PostgreSQL)
-- Security Notes:
--   1. RLS is enabled on every table in the public schema.
--   2. Admin access checks auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'.
--      NEVER store roles in user_metadata (which users can edit).
--   3. Uses explicit TO anon / TO authenticated clauses (never deprecated auth.role()).
--   4. Public visitors can ONLY INSERT enquiries (no SELECT/UPDATE/DELETE of personal data).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Helper: Updated-at trigger function (SECURITY INVOKER)
-- ---------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- 1. Courses & Programmes
-- ---------------------------------------------------------------------------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text,
  title text not null,
  category text not null default 'child-psychology',
  short_description text not null,
  full_description text not null,
  duration text,
  classes_count integer,
  fee_inr integer,
  installments_available boolean not null default false,
  fee_note text,
  image_url text,
  learning_objectives jsonb not null default '[]'::jsonb,
  who_can_join jsonb not null default '[]'::jsonb,
  curriculum jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_courses_published_sort
  on public.courses (is_published, sort_order);

create trigger trg_courses_updated_at
  before update on public.courses
  for each row execute function public.handle_updated_at();

alter table public.courses enable row level security;

create policy "Public can read published courses"
  on public.courses for select
  to anon, authenticated
  using (is_published = true or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can insert courses"
  on public.courses for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update courses"
  on public.courses for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete courses"
  on public.courses for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 2. Admission & Contact Enquiries
-- ---------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  mobile_number text not null,
  email text,
  course_interested_in text not null,
  preferred_learning_mode text not null default 'Not Sure',
  message text,
  source text not null default 'website',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'enrolled', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status_created
  on public.enquiries (status, created_at desc);

create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.handle_updated_at();

alter table public.enquiries enable row level security;

-- Public form submission goes through server API route (/api/enquiries) with
-- validation, rate limiting, and honeypot spam protection. Direct anon insert
-- is also safely allowed only with constrained non-empty fields; SELECT is strictly admin-only.
create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (
    length(trim(full_name)) >= 2
    and length(trim(mobile_number)) >= 8
    and status = 'new'
  );

create policy "Admins can read enquiries"
  on public.enquiries for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 3. Gallery Items
-- ---------------------------------------------------------------------------
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Learning Materials',
  caption text,
  image_url text not null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_gallery_published_sort
  on public.gallery_items (is_published, sort_order);

create trigger trg_gallery_updated_at
  before update on public.gallery_items
  for each row execute function public.handle_updated_at();

alter table public.gallery_items enable row level security;

create policy "Public can read published gallery"
  on public.gallery_items for select
  to anon, authenticated
  using (is_published = true or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can manage gallery insert"
  on public.gallery_items for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can manage gallery update"
  on public.gallery_items for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can manage gallery delete"
  on public.gallery_items for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 4. Testimonials
-- ---------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text not null,
  programme text,
  quote text not null,
  is_verified boolean not null default false,
  is_sample boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.handle_updated_at();

alter table public.testimonials enable row level security;

create policy "Public can read published testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (is_published = true or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can insert testimonials"
  on public.testimonials for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update testimonials"
  on public.testimonials for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete testimonials"
  on public.testimonials for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 5. FAQs
-- ---------------------------------------------------------------------------
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'General',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_faqs_updated_at
  before update on public.faqs
  for each row execute function public.handle_updated_at();

alter table public.faqs enable row level security;

create policy "Public can read published faqs"
  on public.faqs for select
  to anon, authenticated
  using (is_published = true or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can insert faqs"
  on public.faqs for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update faqs"
  on public.faqs for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete faqs"
  on public.faqs for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 6. Site Settings & Editable Homepage Content (singleton row keyed by 'default')
-- ---------------------------------------------------------------------------
create table if not exists public.site_settings (
  id text primary key default 'default',
  institute_name text not null default 'Purple Eduhive International Institute',
  tagline text not null default 'Practice | Progress | Power',
  supporting_tagline text not null default 'Empowering Educators. Understanding Children. Transforming Learning.',
  hero_headline text not null default 'Empowering Educators. Nurturing Young Minds.',
  hero_subtext text not null default 'Discover professional Montessori teacher training, child psychology, child development and specialised learning programmes designed to empower educators, parents and caregivers.',
  about_headline text not null default 'Education That Inspires. Training That Empowers.',
  about_body text not null,
  final_cta_headline text not null default 'Your Journey Towards Meaningful Education Starts Here.',
  final_cta_subtext text not null default 'Take the next step towards becoming a confident educator and supporting the development of young minds.',
  address text not null default 'Capgemini, 1st Floor, Sundaram Arcade, Opp. Williams Road, Near Central Bus Stand, Cantonment, Tiruchirappalli, Tamil Nadu 620001, India',
  phone text not null default '+91 93633 46212',
  whatsapp_number text not null default '919363346212',
  whatsapp_prefill text not null default 'Hello Purple Eduhive Team, I am interested in learning more about your courses and admission details. Please share the information.',
  email text not null default '',
  social_instagram text not null default '',
  social_facebook text not null default '',
  social_youtube text not null default '',
  social_linkedin text not null default '',
  google_maps_embed_url text not null default '',
  partner_logo_url text not null default '',
  partner_name text not null default 'Mind Harbour Mental Health Studio',
  partner_lead text not null default 'Fazila Fathima',
  montessori_mentor text not null default 'Shahanaz Aslam',
  office_hours text not null default '',
  updated_at timestamptz not null default now()
);

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

create policy "Admins can insert site settings"
  on public.site_settings for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update site settings"
  on public.site_settings for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 7. Explicit Grants for Supabase Data API
-- ---------------------------------------------------------------------------
grant select on public.courses, public.gallery_items, public.testimonials, public.faqs, public.site_settings to anon, authenticated;
grant insert on public.enquiries to anon, authenticated;
grant insert, update, delete on public.courses, public.gallery_items, public.testimonials, public.faqs, public.site_settings to authenticated;
grant select, update, delete on public.enquiries to authenticated;

-- ---------------------------------------------------------------------------
-- 8. Supabase Storage Bucket for Course Images, Gallery & Partner Logo
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('institute-media', 'institute-media', true)
on conflict (id) do nothing;

create policy "Public can view institute media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'institute-media');

-- Storage upsert requires INSERT + SELECT + UPDATE
create policy "Admins can upload institute media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'institute-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can update institute media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'institute-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'institute-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

create policy "Admins can delete institute media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'institute-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

-- ---------------------------------------------------------------------------
-- 9. Initial Seed Data (Verified brief content only; no invented claims)
-- ---------------------------------------------------------------------------
insert into public.site_settings (id, about_body)
values (
  'default',
  'Purple Eduhive International Institute is an educational training institution in Tiruchirappalli dedicated to empowering educators, parents and caregivers through thoughtful, practical learning. Our work spans Montessori education, early childhood development, teacher training, child psychology education, and respectful Autism and ADHD awareness and coaching.'
)
on conflict (id) do nothing;

insert into public.courses (
  slug, code, title, category, short_description, full_description,
  duration, classes_count, fee_inr, installments_available, fee_note,
  image_url, learning_objectives, who_can_join, curriculum, faqs,
  is_featured, is_published, sort_order
)
values
(
  'certificate-in-child-psychology',
  'COURSE 01',
  'Certificate Course in Child Psychology',
  'child-psychology',
  'A focused foundational programme introducing core principles of child behaviour, emotional expression, and supportive adult responses.',
  'Offered in collaboration with Mind Harbour Mental Health Studio, this foundational 1-month course equips educators, parents and caregivers with practical insight into how children think, feel and respond across early developmental stages. Learners explore positive behaviour support, classroom applications and when appropriate professional referrals should be considered.',
  '1 Month',
  8,
  5999,
  false,
  'Fee editable in admin dashboard. Please confirm the latest approved fee with admissions.',
  '/images/course-child-psych.png',
  '["Understand foundational stages of child emotional and social development", "Recognise everyday behavioural patterns with empathy and objectivity", "Apply positive communication strategies in classrooms and at home", "Identify concerns early and understand appropriate professional referral pathways"]'::jsonb,
  '["Aspiring and practising preschool or primary teachers", "Parents and caregivers seeking practical child development insight", "Montessori educators strengthening classroom observation skills", "Beginners interested in child psychology foundations"]'::jsonb,
  '[{"module":"Foundations","title":"Understanding Child Growth & Behaviour","topics":["Overview of early childhood stages","Individual temperament and pace","Observation without judgement"]},{"module":"Emotional Life","title":"Emotional & Social Development","topics":["Emotional regulation in young learners","Building secure adult-child trust","Peer interaction and empathy"]},{"module":"Everyday Practice","title":"Positive Behaviour Support & Communication","topics":["Calm redirection techniques","Parent-teacher partnership","Classroom routines that support safety"]},{"module":"Support Pathways","title":"Developmental Differences & Referrals","topics":["Noticing persistent learning or behavioural concerns","Ethical boundaries of educators","Making respectful professional referrals"]}]'::jsonb,
  '[{"question":"Do I need prior psychology qualifications to enrol?","answer":"No prior psychology qualification is specified for this foundational course. Please contact our admissions team to discuss your background and suitability."},{"question":"How is the course delivered?","answer":"Learning mode schedules (online or offline in Tiruchirappalli) are shared per batch. Enquire with our team for the upcoming timetable."}]'::jsonb,
  true,
  true,
  1
),
(
  'advanced-certificate-in-child-psychology',
  'COURSE 02',
  'Advanced Certificate Course in Child Psychology',
  'child-psychology',
  'An in-depth 3-month collaborative programme exploring developmental differences, positive guidance, and Montessori classroom integration.',
  'Building upon core child psychology principles, this 3-month advanced certificate deepens your understanding of emotional, social and cognitive development across early and middle childhood. Delivered collaboratively with Mind Harbour Mental Health Studio, it bridges reflective psychology concepts with day-to-day Montessori and early years educational practice.',
  '3 Months',
  24,
  14999,
  true,
  'Installments available. Please confirm current installment terms and final approved fee with admissions.',
  '/images/course-advanced-psych.png',
  '["Deepen understanding of cognitive, emotional and social milestones", "Observe and document child behaviour meaningfully across learning settings", "Design supportive, predictable classroom environments", "Recognise neurodevelopmental differences and communicate respectfully with families", "Apply Montessori-aligned guidance principles to everyday challenges"]'::jsonb,
  '["Educators who completed foundational child psychology learning", "Montessori teachers and early childhood coordinators", "Parents wanting structured, deeper guidance", "Education professionals preparing for specialised support roles"]'::jsonb,
  '[{"module":"Module 1","title":"Developmental Foundations in Depth","topics":["Attachment and emotional security","Early cognitive and language growth","Sensory and motor influences on learning"]},{"module":"Module 2","title":"Understanding Behaviour & Emotional Needs","topics":["Behaviour as communication","Supporting big feelings and transitions","Co-regulation strategies for educators"]},{"module":"Module 3","title":"Developmental Differences & Inclusion","topics":["Awareness of Autism and ADHD profiles","Individualised classroom accommodations","Respectful, non-stigmatising language"]},{"module":"Module 4","title":"Montessori & Family Collaboration","topics":["Observation-led lesson adaptation","Constructive parent-teacher conferences","Scope of educational support vs clinical referrals"]}]'::jsonb,
  '[{"question":"Are installment options available for this course?","answer":"Yes, installment options are available. Contact our admissions team for the current payment schedule."},{"question":"Does this course include clinical diagnosis training?","answer":"No. This is an educational training programme designed to build understanding, positive classroom support and awareness of appropriate clinical referrals."}]'::jsonb,
  true,
  true,
  2
),
(
  'diploma-in-child-psychology-and-development',
  'COURSE 03',
  'Diploma in Child Psychology & Development',
  'child-psychology',
  'Our comprehensive 6-month programme integrating child psychology, developmental theory, inclusive educational practice and family guidance.',
  'Designed for committed educators and learners seeking thorough, practice-oriented grounding across 48 guided sessions, the Diploma in Child Psychology & Development integrates reflective study with real-world educational application. Developed in collaboration with Mind Harbour Mental Health Studio, the programme covers emotional and social development, behaviour support, developmental differences, parent-teacher partnerships and ethical referral practice.',
  '6 Months',
  48,
  34999,
  true,
  'Installments available. Please confirm current installment terms and final approved fee with admissions.',
  '/images/course-diploma-psych.png',
  '["Develop comprehensive knowledge of child psychology and developmental progression", "Conduct thoughtful educational observations to inform responsive teaching", "Create inclusive, calm and supportive environments for diverse learners", "Facilitate constructive parent-educator communication and family guidance", "Integrate psychological awareness seamlessly with Montessori principles", "Maintain clear ethical boundaries and coordinate appropriate professional referrals"]'::jsonb,
  '["Dedicated teachers and early childhood educators advancing their practice", "Aspiring Montessori mentors and learning support coordinators", "Parents and caregivers seeking comprehensive developmental education", "Graduates interested in child-centred educational training"]'::jsonb,
  '[{"module":"Phase 1","title":"Core Child Development & Observation","topics":["Holistic developmental frameworks","Structured classroom observation","Emotional security and attachment"]},{"module":"Phase 2","title":"Social, Emotional & Behavioural Guidance","topics":["Positive behaviour support systems","Social skill nurturing in peer groups","Supporting emotional resilience"]},{"module":"Phase 3","title":"Understanding Developmental Differences","topics":["Autism awareness and sensory-considerate spaces","ADHD awareness and executive function support","Inclusive classroom adaptations"]},{"module":"Phase 4","title":"Montessori Application & Family Partnerships","topics":["Aligning psychology with Montessori environments","Communicating observations with sensitivity","Collaborative home-school planning"]},{"module":"Phase 5","title":"Reflective Practice & Referral Ethics","topics":["Case discussion and reflective journaling","Distinguishing educational coaching from clinical care","Appropriate referral pathways"]}]'::jsonb,
  '[{"question":"Can I pay the diploma fee in installments?","answer":"Yes, installment options are available. Please speak with our admissions desk for exact installment plans."},{"question":"Where can I verify assessment and completion details?","answer":"Assessment criteria and batch guidelines are provided directly by the institute upon enquiry."}]'::jsonb,
  true,
  true,
  3
),
(
  'montessori-teacher-training',
  'PROGRAMME',
  'Montessori Teacher Training',
  'montessori',
  'Build your career in Montessori education with practical teaching skills, child-centred methods and learning material preparation.',
  'Develop the knowledge, confidence and practical skills needed to create meaningful learning experiences for young children. Guided with an emphasis on hands-on Montessori principles, classroom preparation and respectful observation, this training prepares educators to foster independence and curiosity in early childhood environments. Programme duration, batch fees and completion details are updated directly by our admissions team.',
  null,
  null,
  null,
  false,
  'Duration, batch schedule and fees are updated in the admin dashboard. Enquire for current cohort details.',
  '/images/montessori-training.png',
  '["Understand core Montessori teaching principles and philosophy", "Design calm, prepared child-centred learning environments", "Apply practical teaching methods across early childhood areas", "Guide classroom routines with patience and effective management", "Prepare and present hands-on Montessori learning materials", "Support individual early childhood development with respectful observation"]'::jsonb,
  '["Aspiring Montessori and early childhood educators", "School teachers wishing to adopt child-centred methods", "Parents interested in Montessori principles at home", "Career-changers passionate about early years education"]'::jsonb,
  '[{"module":"Pillar 1","title":"Montessori Teaching Principles","topics":["Philosophy of child-led discovery","The role of the observant educator","Respecting each child''s natural pace"]},{"module":"Pillar 2","title":"Early Childhood Development","topics":["Sensitive periods and developmental readiness","Nurturing independence and confidence","Holistic growth in the early years"]},{"module":"Pillar 3","title":"Classroom Management & Prepared Environment","topics":["Order, accessibility and calm transitions","Grace, courtesy and community care","Creating inviting learning corners"]},{"module":"Pillar 4","title":"Practical Teaching & Material Preparation","topics":["Practical life and sensorial foundations","Preparing and maintaining hands-on materials","Presenting lessons clearly and calmly"]}]'::jsonb,
  '[{"question":"What is the duration and fee for Montessori Teacher Training?","answer":"Current batch duration, schedule and fee structure are shared directly on enquiry so you receive accurate, up-to-date information."},{"question":"Can beginners join the Montessori programme?","answer":"Please contact our team to discuss your educational background and learning goals for the upcoming batch."}]'::jsonb,
  false,
  true,
  4
)
on conflict (slug) do nothing;

insert into public.gallery_items (title, category, caption, image_url, sort_order)
values
  ('Sunlit Montessori Classroom', 'Classroom Environment', 'Calm natural wood shelving, classic Montessori materials and warm morning light.', '/images/hero-montessori.png', 1),
  ('Handcrafted Learning Materials', 'Learning Materials', 'Tactile wooden grading towers, bamboo tongs and natural woven baskets prepared for exploration.', '/images/gallery-materials.png', 2),
  ('Educator Seminar & Workshop Space', 'Teacher Training', 'Thoughtfully arranged seminar table prepared for collaborative educator workshops.', '/images/gallery-workshop.png', 3),
  ('Montessori Preparation Shelf', 'Learning Materials', 'Cylinder blocks, golden bead materials and quiet order inspired by Montessori principles.', '/images/montessori-training.png', 4),
  ('Inclusive Sensory-Friendly Corner', 'Inclusive Support', 'A calm, welcoming environment supporting diverse sensory and learning needs.', '/images/inclusive-coaching.png', 5),
  ('Collaborative Guidance Lounge', 'Programmes & Guidance', 'A warm setting for parent-educator conversations and programme consultations.', '/images/gallery-collaboration.png', 6)
on conflict do nothing;

insert into public.testimonials (author_name, author_role, programme, quote, is_verified, is_sample, is_published, sort_order)
values
  ('Nuha Shanawaz', 'Verified Google Review', 'Montessori Training', 'A great place to learn and explore new skills! This centre offers a variety of courses, including Montessori training. I had a wonderful learning experience here. The classes are interesting, well-organized and easy to understand. The trainers are friendly, supportive and guide us throughout the course. Truly happy to have been a part of this learning journey!', true, false, true, 1),
  ('Finola Joylyne Angel J', 'Verified Google Review', 'Montessori Training', 'I learned a montessori course in this institution. It was a great learning experience. I gained more knowledge, confidence and practical skills through this institute. Thank you mam for your support and guidance.', true, false, true, 2),
  ('Baby Salini', 'Verified Google Review', 'Montessori Training', 'I had wonderful experience learning in Montessori training.. The trainer is dedicated, responsible and caring. She puts in good effort to teach the method of Montessori. Keep up the good work!', true, false, true, 3),
  ('Gracy Jemimal', 'Verified Google Review', 'Montessori Training', 'I got a very good Montessori mentor with great teaching abilities. The materials include theory plus add-on courses. It''s a great opportunity for anyone who wants to become a successful entrepreneur.', true, false, true, 4),
  ('Rithika Murugesan', 'Verified Google Review', 'Diploma in Montessori', 'Completing my Diploma in Montessori at this institute laid a great foundation for my teaching career. The concepts are taught clearly, simply and Mam patiently explains every topic until we understand it completely. The end-of-session activities made every class enjoyable and practical. A truly useful training experience.', true, false, true, 5)
on conflict do nothing;

insert into public.faqs (question, answer, category, sort_order)
values
  ('What courses does Purple Eduhive offer?', 'Purple Eduhive International Institute offers Montessori Teacher Training, collaborative Child Psychology & Development programmes (Certificate, Advanced Certificate, and Diploma), and Autism & ADHD awareness and educational coaching support.', 'Programmes', 1),
  ('Who can join the courses?', 'Our programmes are thoughtfully designed for aspiring and practising educators, Montessori teachers, early childhood professionals, parents and caregivers interested in understanding and supporting young learners.', 'Admissions', 2),
  ('Can beginners enrol?', 'Yes, foundational options are available for learners new to child psychology and early childhood education. Our admissions team can help you identify the right starting point for your goals.', 'Admissions', 3),
  ('Are online or offline classes available?', 'Class format and batch timings vary by programme. Please reach out to our admissions team via the enquiry form or WhatsApp to confirm online and offline availability for your chosen course.', 'Classes', 4),
  ('What is the duration of each course?', 'Child Psychology programmes are offered in 1-month (8 classes), 3-month (24 classes) and 6-month (48 classes) formats. Montessori Teacher Training duration and schedule are confirmed upon enquiry.', 'Programmes', 5),
  ('Are instalment options available?', 'Installment options are listed as available for the Advanced Certificate (3 Months) and Diploma (6 Months) in Child Psychology. Please confirm current payment terms directly with admissions.', 'Fees', 6),
  ('How can I enquire about admissions?', 'You can submit the enquiry form on this website, call us at +91 93633 46212, or message us directly on WhatsApp using the Enquire buttons for a pre-filled message.', 'Admissions', 7),
  ('Where is the institute located?', 'Purple Eduhive International Institute is located at Capgemini, 1st Floor, Sundaram Arcade, Opp. Williams Road, Near Central Bus Stand, Cantonment, Tiruchirappalli, Tamil Nadu 620001, India.', 'Location', 8)
on conflict do nothing;
