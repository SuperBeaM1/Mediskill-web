-- SQ (social) scores from group activities, recorded by the class teacher
-- (plan: Thu 3 Dec 2026, person 1). Agreed with person 5 (teacher form + 6-I report):
--   * one score per learner per class session (session_id), like attendance
--   * score 0-100, like attendance.focus_score
--   * table sq_group_scores: id, child_id, session_id, teacher_id, score, note, recorded_at
--
-- The app can upsert on (session_id, child_id), the same way it saves roll call:
--   supabase.from("sq_group_scores").upsert(rows, { onConflict: "session_id,child_id" })
-- teacher_id fills itself with the signed-in teacher; recorded_at updates on every edit.

create table public.sq_group_scores (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children (id) on delete cascade,
  session_id uuid not null references public.class_sessions (id) on delete cascade,
  teacher_id uuid default auth.uid() references public.profiles (id) on delete set null,
  score smallint not null check (score between 0 and 100),
  note text check (char_length(note) <= 500),
  recorded_at timestamptz not null default now(),
  unique (session_id, child_id)
);

create index on public.sq_group_scores (child_id);
create index on public.sq_group_scores (teacher_id);

create or replace function public.sq_group_scores_touch()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.recorded_at := now();
  return new;
end $$;

create trigger sq_group_scores_touch before update on public.sq_group_scores
  for each row execute function public.sq_group_scores_touch();

alter table public.sq_group_scores enable row level security;

-- Parent: own learners. Teacher: their sessions. Admin: all. (One policy per action.)
create policy "sq: read" on public.sq_group_scores for select to authenticated
  using (
    (select public.is_my_child(child_id))
    or (select public.is_session_teacher(session_id))
    or (select public.is_admin())
  );
-- Teacher of the session (or an admin) records, only for learners enrolled in their
-- classes; teacher_id is always the person writing.
create policy "sq: record" on public.sq_group_scores for insert to authenticated
  with check (
    teacher_id = (select auth.uid())
    and (
      (select public.is_admin())
      or ((select public.is_session_teacher(session_id)) and (select public.teaches_child(child_id)))
    )
  );
create policy "sq: edit" on public.sq_group_scores for update to authenticated
  using ((select public.is_session_teacher(session_id)) or (select public.is_admin()))
  with check (
    teacher_id = (select auth.uid())
    and (
      (select public.is_admin())
      or ((select public.is_session_teacher(session_id)) and (select public.teaches_child(child_id)))
    )
  );
create policy "sq: remove" on public.sq_group_scores for delete to authenticated
  using ((select public.is_session_teacher(session_id)) or (select public.is_admin()));

-- ---------- include SQ scores in the PDPA data export ----------
alter function public.export_my_data() rename to export_my_data_base;
revoke execute on function public.export_my_data_base() from public, anon, authenticated;

create or replace function public.export_my_data()
returns jsonb language sql stable security definer set search_path = '' as $$
  select public.export_my_data_base() || jsonb_build_object(
    'sq_group_scores', coalesce((
      select jsonb_agg(jsonb_build_object(
        'learner', c.nickname, 'session', s.topic, 'starts_at', s.starts_at,
        'score', q.score, 'teacher_note', q.note, 'recorded_at', q.recorded_at)
        order by s.starts_at, c.nickname)
      from public.sq_group_scores q
      join public.children c on c.id = q.child_id
      join public.class_sessions s on s.id = q.session_id
      where c.parent_id = (select auth.uid())), '[]'::jsonb)
  );
$$;

revoke execute on function public.export_my_data() from public, anon;
grant execute on function public.export_my_data() to authenticated;
