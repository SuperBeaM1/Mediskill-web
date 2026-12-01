-- Accounts created before the on_auth_user_created trigger existed have no profiles row.
-- children.parent_id references profiles, so adding a learner failed for them (FK violation)
-- and the app greeted them with a blank name. Create the missing rows with the same defaults
-- handle_new_user uses.
insert into public.profiles (id, full_name, phone, pdpa_consent_at)
select
  u.id,
  left(coalesce(nullif(u.raw_user_meta_data->>'full_name', ''), nullif(split_part(u.email, '@', 1), ''), 'user'), 120),
  case when u.raw_user_meta_data->>'phone' ~ '^0[0-9]{9}$' then u.raw_user_meta_data->>'phone' end,
  case when (u.raw_user_meta_data->>'pdpa_consent') = 'true' then now() end
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id);
