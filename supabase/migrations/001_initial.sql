-- Udaan Education Consultancy
-- Run this file in the Supabase SQL editor, or with the Supabase CLI.
-- The frontend uses only the anon key. Do not put the service-role key in the website.

create extension if not exists pgcrypto;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'student' check (role in ('admin', 'counsellor', 'viewer', 'student')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.website_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  full_name text not null,
  category text not null check (category in ('undergraduate', 'postgraduate', 'online', 'distance', 'vocational', 'programmes')),
  short_description text not null,
  overview text not null,
  duration text not null default 'As prescribed by the admitting university',
  eligibility text not null,
  learning_mode text not null,
  admission_process text not null default 'Shortlist a programme, confirm eligibility with a counsellor, prepare the university documents, submit through the authorised channel, and track the decision.',
  documents_required text not null default 'Each university publishes its own document list. Students are commonly asked for a photograph, identity proof and academic records.',
  disclaimer text not null default 'Udaan Education Consultancy provides counselling and application support. We do not grant degrees. Admission is decided by the university and only when the published eligibility rules are met.',
  seo_title text not null default '',
  seo_description text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.universities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  logo_url text not null default '',
  website_url text not null,
  learning_modes text[] not null default '{}',
  overview text not null,
  partnership_status text not null default 'pending' check (partnership_status in ('pending', 'verified', 'suspended')),
  verification_notes text not null default '',
  verified_at timestamptz,
  disclaimer text not null,
  seo_title text not null default '',
  seo_description text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint university_publish_check check (not is_published or partnership_status = 'verified')
);

create table if not exists public.programmes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  university_id uuid not null references public.universities (id) on delete cascade,
  learning_mode text not null,
  eligibility_notes text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.counsellors (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id) on delete set null,
  full_name text not null,
  email text not null default '',
  phone text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users (id) on delete set null,
  full_name text not null,
  mobile text not null unique,
  email text not null,
  qualification text not null default '',
  state text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  lead_id text not null unique,
  full_name text not null,
  mobile text not null,
  email text not null,
  qualification text not null,
  course_interest text not null,
  course_id uuid references public.courses (id) on delete set null,
  university_preference text not null default '',
  university_id uuid references public.universities (id) on delete set null,
  state text not null,
  learning_mode text not null,
  message text not null default '',
  consent boolean not null default false check (consent),
  status text not null default 'new' check (status in (
    'new', 'contacted', 'counselling_completed', 'application_started',
    'documents_pending', 'submitted_to_university', 'admission_confirmed', 'closed'
  )),
  assigned_counsellor_id uuid references public.counsellors (id) on delete set null,
  source text not null default 'website',
  email_notified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  enquiry_id uuid references public.enquiries (id) on delete set null,
  student_id uuid references public.students (id) on delete set null,
  full_name text not null,
  mobile text not null,
  email text not null,
  qualification text not null,
  course_interest text not null,
  course_id uuid references public.courses (id) on delete set null,
  university_preference text not null default '',
  university_id uuid references public.universities (id) on delete set null,
  state text not null,
  learning_mode text not null,
  status text not null default 'application_started' check (status in (
    'new', 'contacted', 'counselling_completed', 'application_started',
    'documents_pending', 'submitted_to_university', 'admission_confirmed', 'closed'
  )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.application_documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete cascade,
  document_type text not null,
  storage_path text not null,
  file_name text not null,
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.follow_up_notes (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null,
  author_name text not null default 'Staff',
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  programme_label text not null default '',
  quote text not null,
  is_sample boolean not null default false,
  is_verified boolean not null default false,
  consent_note text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint testimonial_publish_check check (not is_published or (is_verified and not is_sample)),
  constraint testimonial_verify_check check (not is_verified or char_length(consent_note) >= 8)
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'general',
  course_id uuid references public.courses (id) on delete set null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_notifications (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries (id) on delete cascade,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists courses_category_idx on public.courses (category, is_published, sort_order);
create index if not exists universities_status_idx on public.universities (partnership_status, is_published);
create index if not exists programmes_course_idx on public.programmes (course_id);
create index if not exists programmes_university_idx on public.programmes (university_id);
create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
create index if not exists enquiries_mobile_idx on public.enquiries (mobile, created_at desc);
create index if not exists applications_mobile_idx on public.applications (mobile);
create index if not exists faqs_course_idx on public.faqs (course_id, is_published, sort_order);
create index if not exists notes_enquiry_idx on public.follow_up_notes (enquiry_id, created_at desc);

drop trigger if exists courses_touch on public.courses;
create trigger courses_touch before update on public.courses for each row execute function public.touch_updated_at();
drop trigger if exists universities_touch on public.universities;
create trigger universities_touch before update on public.universities for each row execute function public.touch_updated_at();
drop trigger if exists programmes_touch on public.programmes;
create trigger programmes_touch before update on public.programmes for each row execute function public.touch_updated_at();
drop trigger if exists counsellors_touch on public.counsellors;
create trigger counsellors_touch before update on public.counsellors for each row execute function public.touch_updated_at();
drop trigger if exists students_touch on public.students;
create trigger students_touch before update on public.students for each row execute function public.touch_updated_at();
drop trigger if exists enquiries_touch on public.enquiries;
create trigger enquiries_touch before update on public.enquiries for each row execute function public.touch_updated_at();
drop trigger if exists applications_touch on public.applications;
create trigger applications_touch before update on public.applications for each row execute function public.touch_updated_at();
drop trigger if exists testimonials_touch on public.testimonials;
create trigger testimonials_touch before update on public.testimonials for each row execute function public.touch_updated_at();
drop trigger if exists faqs_touch on public.faqs;
create trigger faqs_touch before update on public.faqs for each row execute function public.touch_updated_at();
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
drop trigger if exists settings_touch on public.website_settings;
create trigger settings_touch before update on public.website_settings for each row execute function public.touch_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active and role = 'admin'
  );
$$;

create or replace function public.is_editor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active and role in ('admin', 'counsellor')
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active and role in ('admin', 'counsellor', 'viewer')
  );
$$;

create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'Only an admin can change roles';
  end if;
  if new.is_active is distinct from old.is_active and not public.is_admin() then
    raise exception 'Only an admin can change account access';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role
before update on public.profiles
for each row execute function public.protect_profile_role();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  assigned_role text := 'student';
begin
  if (select count(*) from public.profiles) = 0 then
    assigned_role := 'admin';
  end if;
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, ''),
    assigned_role
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.notify_admin_on_enquiry()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.admin_notifications (enquiry_id, title, body)
  values (
    new.id,
    'New enquiry ' || new.lead_id,
    new.full_name || ' enquired about ' || new.course_interest || '.'
  );
  return new;
end;
$$;

drop trigger if exists enquiries_notify on public.enquiries;
create trigger enquiries_notify
after insert on public.enquiries
for each row execute function public.notify_admin_on_enquiry();

create or replace function public.clean_text(p_value text, p_max integer)
returns text
language sql
immutable
as $$
  select left(regexp_replace(trim(coalesce(p_value, '')), '<[^>]*>', '', 'g'), p_max);
$$;

create or replace function public.normalize_mobile(p_mobile text)
returns text
language plpgsql
immutable
as $$
declare
  digits text := regexp_replace(coalesce(p_mobile, ''), '\D', '', 'g');
begin
  if length(digits) = 10 then
    digits := '91' || digits;
  end if;
  return digits;
end;
$$;

create or replace function public.create_enquiry_internal(
  p_full_name text,
  p_mobile text,
  p_email text,
  p_qualification text,
  p_course_interest text,
  p_university_preference text,
  p_state text,
  p_learning_mode text,
  p_message text,
  p_consent boolean,
  p_honeypot text,
  p_source text,
  p_started_at timestamptz,
  p_status text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := public.clean_text(p_full_name, 80);
  v_email text := lower(public.clean_text(p_email, 120));
  v_mobile text := public.normalize_mobile(p_mobile);
  v_qualification text := public.clean_text(p_qualification, 120);
  v_course text := public.clean_text(p_course_interest, 120);
  v_university_name text := public.clean_text(p_university_preference, 160);
  v_state text := public.clean_text(p_state, 80);
  v_mode text := public.clean_text(p_learning_mode, 80);
  v_message text := public.clean_text(p_message, 1000);
  v_course_id uuid;
  v_university_id uuid;
  v_student_id uuid;
  v_lead text;
  v_enquiry_id uuid;
  v_attempt integer := 0;
begin
  if coalesce(trim(p_honeypot), '') <> '' then
    raise exception 'Unable to submit this enquiry.';
  end if;
  if p_consent is not true then
    raise exception 'Consent is required before we can contact you.';
  end if;
  if p_started_at is null or p_started_at > now() + interval '5 minutes' or p_started_at < now() - interval '1 day' then
    raise exception 'Please refresh the page and submit the form again.';
  end if;
  if char_length(v_name) < 2 or char_length(v_course) < 2 or char_length(v_qualification) < 2 then
    raise exception 'Please complete the required fields.';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Enter a valid email address.';
  end if;
  if char_length(v_mobile) < 10 or char_length(v_mobile) > 15 then
    raise exception 'Enter a valid mobile number.';
  end if;
  if (
    select count(*) from public.enquiries
    where mobile = v_mobile and created_at > now() - interval '1 hour'
  ) >= 5 then
    raise exception 'Too many enquiries from this mobile number. Please try again later.';
  end if;

  select id into v_course_id
  from public.courses
  where is_published and (lower(name) = lower(v_course) or lower(full_name) = lower(v_course))
  limit 1;

  select id into v_university_id
  from public.universities
  where is_published and partnership_status = 'verified' and lower(name) = lower(v_university_name)
  limit 1;

  insert into public.students (full_name, mobile, email, qualification, state)
  values (v_name, v_mobile, v_email, v_qualification, v_state)
  on conflict (mobile) do update
    set full_name = excluded.full_name,
        email = excluded.email,
        qualification = excluded.qualification,
        state = excluded.state,
        updated_at = now()
  returning id into v_student_id;

  while v_attempt < 5 loop
    v_attempt := v_attempt + 1;
    v_lead := 'UDN-E-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    begin
      insert into public.enquiries (
        lead_id, full_name, mobile, email, qualification, course_interest, course_id,
        university_preference, university_id, state, learning_mode, message, consent, status, source
      ) values (
        v_lead, v_name, v_mobile, v_email, v_qualification, v_course, v_course_id,
        v_university_name, v_university_id, v_state, v_mode, v_message, true, p_status, coalesce(nullif(public.clean_text(p_source, 40), ''), 'website')
      )
      returning id into v_enquiry_id;
      exit;
    exception when unique_violation then
      if v_attempt = 5 then raise; end if;
    end;
  end loop;

  return jsonb_build_object('lead_id', v_lead, 'enquiry_id', v_enquiry_id, 'student_id', v_student_id);
end;
$$;

create or replace function public.submit_enquiry(
  p_full_name text,
  p_mobile text,
  p_email text,
  p_qualification text,
  p_course_interest text,
  p_university_preference text,
  p_state text,
  p_learning_mode text,
  p_message text,
  p_consent boolean,
  p_honeypot text,
  p_source text,
  p_started_at timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  return public.create_enquiry_internal(
    p_full_name, p_mobile, p_email, p_qualification, p_course_interest, p_university_preference,
    p_state, p_learning_mode, p_message, p_consent, p_honeypot, p_source, p_started_at, 'new'
  );
end;
$$;

create or replace function public.submit_application(
  p_full_name text,
  p_mobile text,
  p_email text,
  p_qualification text,
  p_course_interest text,
  p_university_preference text,
  p_state text,
  p_learning_mode text,
  p_message text,
  p_consent boolean,
  p_honeypot text,
  p_source text,
  p_started_at timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  created jsonb;
  v_reference text;
  v_application_id uuid;
  v_attempt integer := 0;
begin
  created := public.create_enquiry_internal(
    p_full_name, p_mobile, p_email, p_qualification, p_course_interest, p_university_preference,
    p_state, p_learning_mode, p_message, p_consent, p_honeypot, p_source, p_started_at, 'application_started'
  );

  while v_attempt < 5 loop
    v_attempt := v_attempt + 1;
    v_reference := 'UDN-A-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    begin
      insert into public.applications (
        reference_code, enquiry_id, student_id, full_name, mobile, email, qualification,
        course_interest, course_id, university_preference, university_id, state, learning_mode, status
      )
      select
        v_reference,
        (created ->> 'enquiry_id')::uuid,
        (created ->> 'student_id')::uuid,
        e.full_name, e.mobile, e.email, e.qualification, e.course_interest, e.course_id,
        e.university_preference, e.university_id, e.state, e.learning_mode, 'application_started'
      from public.enquiries e
      where e.id = (created ->> 'enquiry_id')::uuid
      returning id into v_application_id;
      exit;
    exception when unique_violation then
      if v_attempt = 5 then raise; end if;
    end;
  end loop;

  return created || jsonb_build_object('reference_code', v_reference, 'application_id', v_application_id);
end;
$$;

create or replace function public.track_progress(p_reference text, p_mobile text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_mobile text := public.normalize_mobile(p_mobile);
  v_reference text := upper(trim(coalesce(p_reference, '')));
  result jsonb;
begin
  if char_length(v_mobile) < 10 or char_length(v_reference) < 6 then
    return jsonb_build_object('found', false);
  end if;

  select jsonb_build_object(
    'found', true,
    'kind', 'application',
    'reference', a.reference_code,
    'fullName', a.full_name,
    'courseInterest', a.course_interest,
    'universityPreference', a.university_preference,
    'learningMode', a.learning_mode,
    'status', a.status,
    'createdAt', a.created_at,
    'updatedAt', a.updated_at
  ) into result
  from public.applications a
  where upper(a.reference_code) = v_reference and a.mobile = v_mobile
  limit 1;

  if result is not null then
    return result;
  end if;

  select jsonb_build_object(
    'found', true,
    'kind', 'enquiry',
    'reference', e.lead_id,
    'fullName', e.full_name,
    'courseInterest', e.course_interest,
    'universityPreference', e.university_preference,
    'learningMode', e.learning_mode,
    'status', e.status,
    'createdAt', e.created_at,
    'updatedAt', e.updated_at
  ) into result
  from public.enquiries e
  where upper(e.lead_id) = v_reference and e.mobile = v_mobile
  limit 1;

  return coalesce(result, jsonb_build_object('found', false));
end;
$$;

revoke all on function public.create_enquiry_internal(text, text, text, text, text, text, text, text, text, boolean, text, text, timestamptz, text) from public, anon, authenticated;
revoke all on function public.submit_enquiry(text, text, text, text, text, text, text, text, text, boolean, text, text, timestamptz) from public;
revoke all on function public.submit_application(text, text, text, text, text, text, text, text, text, boolean, text, text, timestamptz) from public;
revoke all on function public.track_progress(text, text) from public;
grant execute on function public.submit_enquiry(text, text, text, text, text, text, text, text, text, boolean, text, text, timestamptz) to anon, authenticated;
grant execute on function public.submit_application(text, text, text, text, text, text, text, text, text, boolean, text, text, timestamptz) to anon, authenticated;
grant execute on function public.track_progress(text, text) to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.website_settings enable row level security;
alter table public.courses enable row level security;
alter table public.universities enable row level security;
alter table public.programmes enable row level security;
alter table public.counsellors enable row level security;
alter table public.students enable row level security;
alter table public.enquiries enable row level security;
alter table public.applications enable row level security;
alter table public.application_documents enable row level security;
alter table public.follow_up_notes enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.admin_notifications enable row level security;

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select using (id = auth.uid() or public.is_staff());
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

drop policy if exists settings_select on public.website_settings;
create policy settings_select on public.website_settings for select using (is_public or public.is_staff());
drop policy if exists settings_write on public.website_settings;
create policy settings_write on public.website_settings for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists courses_select on public.courses;
create policy courses_select on public.courses for select using (is_published or public.is_staff());
drop policy if exists courses_write on public.courses;
create policy courses_write on public.courses for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists universities_select on public.universities;
create policy universities_select on public.universities for select using ((is_published and partnership_status = 'verified') or public.is_staff());
drop policy if exists universities_write on public.universities;
create policy universities_write on public.universities for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists programmes_select on public.programmes;
create policy programmes_select on public.programmes for select using (
  public.is_staff()
  or (
    is_published and exists (
      select 1 from public.universities u
      where u.id = programmes.university_id and u.is_published and u.partnership_status = 'verified'
    )
  )
);
drop policy if exists programmes_write on public.programmes;
create policy programmes_write on public.programmes for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists faqs_select on public.faqs;
create policy faqs_select on public.faqs for select using (is_published or public.is_staff());
drop policy if exists faqs_write on public.faqs;
create policy faqs_write on public.faqs for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists testimonials_select on public.testimonials;
create policy testimonials_select on public.testimonials for select using (
  public.is_staff() or (is_published and is_verified and not is_sample)
);
drop policy if exists testimonials_write on public.testimonials;
create policy testimonials_write on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists counsellors_select on public.counsellors;
create policy counsellors_select on public.counsellors for select using (public.is_staff());
drop policy if exists counsellors_write on public.counsellors;
create policy counsellors_write on public.counsellors for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists students_select on public.students;
create policy students_select on public.students for select using (public.is_staff() or auth_user_id = auth.uid());
drop policy if exists students_update on public.students;
create policy students_update on public.students for update using (public.is_editor()) with check (public.is_editor());

drop policy if exists enquiries_select on public.enquiries;
create policy enquiries_select on public.enquiries for select using (public.is_staff());
drop policy if exists enquiries_update on public.enquiries;
create policy enquiries_update on public.enquiries for update using (public.is_editor()) with check (public.is_editor());

drop policy if exists applications_select on public.applications;
create policy applications_select on public.applications for select using (public.is_staff());
drop policy if exists applications_update on public.applications;
create policy applications_update on public.applications for update using (public.is_editor()) with check (public.is_editor());

drop policy if exists documents_select on public.application_documents;
create policy documents_select on public.application_documents for select using (public.is_staff());
drop policy if exists documents_write on public.application_documents;
create policy documents_write on public.application_documents for all using (public.is_editor()) with check (public.is_editor());

drop policy if exists notes_select on public.follow_up_notes;
create policy notes_select on public.follow_up_notes for select using (public.is_staff());
drop policy if exists notes_insert on public.follow_up_notes;
create policy notes_insert on public.follow_up_notes for insert with check (public.is_editor());

drop policy if exists notifications_select on public.admin_notifications;
create policy notifications_select on public.admin_notifications for select using (public.is_staff());
drop policy if exists notifications_update on public.admin_notifications;
create policy notifications_update on public.admin_notifications for update using (public.is_staff()) with check (public.is_staff());

revoke all on all tables in schema public from anon, authenticated;
grant select on public.courses, public.universities, public.programmes, public.faqs, public.testimonials, public.website_settings to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.students, public.enquiries, public.applications, public.application_documents, public.counsellors, public.follow_up_notes, public.admin_notifications to authenticated;
grant insert, update, delete on public.courses, public.universities, public.programmes, public.faqs, public.testimonials, public.website_settings, public.counsellors to authenticated;
grant update on public.students, public.enquiries, public.applications, public.admin_notifications to authenticated;
grant insert, update, delete on public.application_documents to authenticated;
grant insert on public.follow_up_notes to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('university-logos', 'university-logos', true, 2097152, array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('application-documents', 'application-documents', false, 10485760, array['application/pdf', 'image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "public read university logos" on storage.objects;
create policy "public read university logos" on storage.objects
for select using (bucket_id = 'university-logos');

drop policy if exists "admins upload university logos" on storage.objects;
create policy "admins upload university logos" on storage.objects
for insert with check (bucket_id = 'university-logos' and public.is_admin());

drop policy if exists "admins update university logos" on storage.objects;
create policy "admins update university logos" on storage.objects
for update using (bucket_id = 'university-logos' and public.is_admin());

drop policy if exists "staff read application documents" on storage.objects;
create policy "staff read application documents" on storage.objects
for select using (bucket_id = 'application-documents' and public.is_staff());

drop policy if exists "editors upload application documents" on storage.objects;
create policy "editors upload application documents" on storage.objects
for insert with check (bucket_id = 'application-documents' and public.is_editor());
