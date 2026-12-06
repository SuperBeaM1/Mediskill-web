-- PDPA right of access / data copy (plan: Wed 2 Dec 2026, person 1).
--
-- export_my_data() returns everything stored about the signed-in account and its
-- learners as one JSON document. The app (person 2) offers it as a file:
--   const { data } = await supabase.rpc("export_my_data")
--   return new Response(JSON.stringify(data, null, 2), { headers: {
--     "content-type": "application/json",
--     "content-disposition": 'attachment; filename="meditskill-my-data.json"' } })
--
-- Security definer so it can also read the time of a booked trial slot (slots are
-- admin-only under RLS). Every query below is filtered to auth.uid(), so a teacher or
-- admin gets only their own account, never other people's.
-- Left out on purpose: password and learner PIN hashes, internal ids of other people.

create or replace function public.export_my_data()
returns jsonb language sql stable security definer set search_path = '' as $$
  with me as (select (select auth.uid()) as uid)
  select jsonb_build_object(
    'exported_at', now(),
    'account', (
      select jsonb_build_object(
        'email', (select u.email from auth.users u where u.id = p.id),
        'full_name', p.full_name,
        'phone', p.phone,
        'role', p.role,
        'pdpa_consent_at', p.pdpa_consent_at,
        'created_at', p.created_at)
      from public.profiles p, me where p.id = me.uid),
    'learners', coalesce((
      select jsonb_agg(jsonb_build_object(
        'nickname', c.nickname,
        'birth_year', c.birth_year,
        'age_group', c.age_group,
        'daily_limit_min', c.daily_limit_min,
        'created_at', c.created_at,
        'enrollments', coalesce((
          select jsonb_agg(jsonb_build_object(
            'course', co.name, 'class', cl.title, 'status', e.status, 'bundle', e.is_bundle, 'created_at', e.created_at)
            order by e.created_at)
          from public.enrollments e
          join public.classes cl on cl.id = e.class_id
          join public.courses co on co.id = cl.course_id
          where e.child_id = c.id), '[]'::jsonb),
        'attendance', coalesce((
          select jsonb_agg(jsonb_build_object(
            'session', s.topic, 'starts_at', s.starts_at, 'present', a.present,
            'focus_score', a.focus_score, 'teacher_note', a.behavior_note)
            order by s.starts_at)
          from public.attendance a join public.class_sessions s on s.id = a.session_id
          where a.child_id = c.id), '[]'::jsonb),
        'leave_requests', coalesce((
          select jsonb_agg(jsonb_build_object('session', s.topic, 'starts_at', s.starts_at, 'requested_at', l.created_at)
            order by s.starts_at)
          from public.leave_requests l join public.class_sessions s on s.id = l.session_id
          where l.child_id = c.id), '[]'::jsonb),
        'assessments', coalesce((
          select jsonb_agg(jsonb_build_object(
            'month', x.month, 'iq', x.iq, 'ef', x.ef, 'eq', x.eq, 'aq', x.aq, 'mq', x.mq, 'sq', x.sq,
            'teacher_note', x.teacher_note)
            order by x.month)
          from public.assessments x where x.child_id = c.id), '[]'::jsonb),
        'game_rounds', coalesce((
          select jsonb_agg(jsonb_build_object(
            'game', g.name, 'level', gs.level, 'score', gs.score, 'accuracy', gs.accuracy,
            'reaction_ms', gs.reaction_ms, 'duration_s', gs.duration_s, 'played_at', gs.created_at)
            order by gs.created_at)
          from public.game_sessions gs join public.games g on g.id = gs.game_id
          where gs.child_id = c.id), '[]'::jsonb),
        'missions', coalesce((
          select jsonb_agg(jsonb_build_object('day', m.day, 'mission', m.code) order by m.day, m.code)
          from public.mission_checks m where m.child_id = c.id), '[]'::jsonb)
      ) order by c.created_at)
      from public.children c, me where c.parent_id = me.uid), '[]'::jsonb),
    'payments', coalesce((
      select jsonb_agg(jsonb_build_object(
        'amount_thb', pa.amount, 'description', pa.description, 'status', pa.status,
        'due_date', pa.due_date, 'paid_at', pa.paid_at, 'created_at', pa.created_at,
        'slip_uploaded', pa.slip_path is not null)
        order by pa.created_at)
      from public.payments pa, me where pa.parent_id = me.uid), '[]'::jsonb),
    'trial_bookings', coalesce((
      select jsonb_agg(jsonb_build_object(
        'starts_at', ts.starts_at, 'full_name', b.full_name, 'phone', b.phone,
        'learner_nickname', b.learner_nickname, 'learner_age', b.learner_age,
        'note', b.note, 'status', b.status, 'created_at', b.created_at)
        order by b.created_at)
      from public.trial_bookings b
      join public.trial_slots ts on ts.id = b.slot_id
      cross join me
      where b.user_id = me.uid), '[]'::jsonb)
  );
$$;

revoke execute on function public.export_my_data() from public, anon;
grant execute on function public.export_my_data() to authenticated;
