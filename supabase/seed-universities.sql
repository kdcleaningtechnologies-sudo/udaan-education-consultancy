-- University directory seed for Udaan Education Consultancy.
-- Safe to run more than once. Existing university rows get logo_url backfilled if empty.

insert into public.universities (
  slug, name, logo_url, website_url, learning_modes, overview,
  partnership_status, verification_notes, verified_at, disclaimer,
  seo_title, seo_description, is_published, sort_order
)
select
  slug,
  name,
  logo_url,
  website_url,
  learning_modes,
  overview,
  'verified',
  'Added to the Udaan university directory by the consultancy. Confirm current session intake, eligibility and statutory recognition on the official university website before applying.',
  now(),
  'Udaan Education Consultancy provides counselling and application support. We do not grant degrees. Admission, duration, fees and recognition are decided by the admitting university and apply only when you meet its published eligibility rules. We do not guarantee admission, and we do not offer retrospective degrees.',
  name || ' Admission Guidance | Udaan Education Consultancy',
  'Explore admission guidance, learning modes and eligibility requirements for ' || name || ' with Udaan Education Consultancy.',
  true,
  sort_order
from (
  values
    (
      'asian-international-university',
      'Asian International University',
      '/images/universities/aiu.png',
      'https://aiu.edu.in',
      array['Campus', 'Flexible / Blended (as published)'],
      'Asian International University is a multidisciplinary university based in Manipur. Udaan counsellors help students review published eligibility criteria, programme availability, document requirements and application steps for the current academic session.',
      1
    ),
    (
      'nalanda-open-university',
      'Nalanda Open University',
      '/images/universities/nou.png',
      'https://www.nou.ac.in',
      array['Distance'],
      'Nalanda Open University is a state open university in Bihar focused on open and distance learning programmes. Our counselling desk helps learners check programme eligibility, session schedules and official admission instructions.',
      2
    ),
    (
      'lovely-professional-university',
      'Lovely Professional University',
      '/images/universities/lpu.svg',
      'https://www.lpu.in',
      array['Campus', 'Online', 'Distance'],
      'Lovely Professional University offers undergraduate, postgraduate, online and distance learning pathways across management, computing, commerce, arts and sciences. Udaan helps applicants verify eligibility and learning-mode rules published for the current intake.',
      3
    ),
    (
      'amity-university',
      'Amity University',
      '/images/universities/amity.png',
      'https://www.amity.edu',
      array['Campus', 'Online'],
      'Amity University offers undergraduate and postgraduate programmes across campus and online learning formats. Our counsellors guide students and working professionals through official eligibility checks and documentation.',
      4
    ),
    (
      'chandigarh-university',
      'Chandigarh University',
      '/images/universities/cu.png',
      'https://www.cuchd.in',
      array['Campus', 'Online', 'Distance'],
      'Chandigarh University offers a broad range of campus, online and distance degree programmes. Udaan assists applicants in comparing study modes and confirming published admission requirements.',
      5
    ),
    (
      'jain-university',
      'Jain University',
      '/images/universities/jain.png',
      'https://www.jainuniversity.ac.in',
      array['Campus', 'Online'],
      'JAIN (Deemed-to-be University) offers undergraduate and postgraduate programmes in management, commerce, IT, humanities and sciences across campus and online formats. Udaan supports students with eligibility checks and guided application filing.',
      6
    ),
    (
      'manipal-university-jaipur',
      'Manipal University Jaipur',
      '/images/universities/muj.svg',
      'https://jaipur.manipal.edu',
      array['Campus', 'Online'],
      'Manipal University Jaipur offers campus and online degree programmes designed for fresh learners and working professionals. Our team helps applicants review published prerequisites, fee schedules and document checklists.',
      7
    ),
    (
      'sikkim-skill-university',
      'Sikkim Skill University',
      '/images/universities/ssu.png',
      'https://www.ssu.ac.in',
      array['Classroom', 'Blended', 'On-the-job training'],
      'Sikkim Skill University publishes vocational (Certificate, Diploma, Advanced Diploma, B.Voc, M.Voc) and degree programmes across multiple faculties. Udaan counsellors help students verify current-session eligibility, fees and admission instructions before applying.',
      8
    )
) as seed(slug, name, logo_url, website_url, learning_modes, overview, sort_order)
on conflict (slug) do update
set logo_url = case when coalesce(public.universities.logo_url, '') = '' then excluded.logo_url else public.universities.logo_url end;
