-- Supabase Advisors clean-up (plan: Mon 30 Nov 2026, person 1).
--
-- Performance Advisor: "multiple_permissive_policies"
--   children, enrollments, attendance and leave_requests each had two SELECT policies
--   for `authenticated` (owner/admin + teacher). Postgres runs every permissive policy
--   on every row, so merge each pair into one policy. Who can read what is unchanged.
--
-- Security: children.age_group must always come from birth_year. The old trigger only
--   ran on "update of birth_year", so a direct UPDATE of age_group skipped it.

-- ---------- children ----------
drop policy "children: read own" on public.children;
drop policy "children: teacher reads own learners" on public.children;
create policy "children: read" on public.children for select to authenticated
  using (
    parent_id = (select auth.uid())
    or (select public.is_admin())
    or (select public.teaches_child(id))
  );

-- ---------- enrollments ----------
drop policy "enrollments: read own" on public.enrollments;
drop policy "enrollments: teacher reads own classes" on public.enrollments;
create policy "enrollments: read" on public.enrollments for select to authenticated
  using (
    (select public.is_my_child(child_id))
    or (select public.is_admin())
    or (select public.is_class_teacher(class_id))
  );

-- ---------- attendance ----------
drop policy "attendance: read own" on public.attendance;
drop policy "attendance: teacher reads own sessions" on public.attendance;
create policy "attendance: read" on public.attendance for select to authenticated
  using (
    (select public.is_my_child(child_id))
    or (select public.is_admin())
    or (select public.is_session_teacher(session_id))
  );

-- ---------- leave_requests ----------
drop policy "leave: read own" on public.leave_requests;
drop policy "leave: teacher reads own sessions" on public.leave_requests;
create policy "leave: read" on public.leave_requests for select to authenticated
  using (
    (select public.is_my_child(child_id))
    or (select public.is_admin())
    or (select public.is_session_teacher(session_id))
  );

-- ---------- children.age_group always derived ----------
drop trigger children_age_group on public.children;
create trigger children_age_group before insert or update on public.children
  for each row execute function public.set_age_group();
