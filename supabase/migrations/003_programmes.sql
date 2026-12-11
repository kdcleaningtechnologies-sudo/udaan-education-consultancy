-- Allow fee-structure programmes on databases that already applied the vocational category check.
alter table public.courses drop constraint if exists courses_category_check;
alter table public.courses add constraint courses_category_check
  check (category in ('undergraduate', 'postgraduate', 'online', 'distance', 'vocational', 'programmes'));
