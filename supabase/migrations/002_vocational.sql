-- Allow the vocational course category on databases that already ran 001_initial.sql.
alter table public.courses drop constraint if exists courses_category_check;
alter table public.courses add constraint courses_category_check
  check (category in ('undergraduate', 'postgraduate', 'online', 'distance', 'vocational', 'programmes'));
