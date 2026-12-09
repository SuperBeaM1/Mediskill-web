-- Teachers can read the game rounds of learners in their own classes
-- (plan: Tue 8 Dec 2026, person 5 — the teacher's learner 6-I report at /teacher/learners/[id]).
--
-- Until now only the parent and admins could read game_sessions, so a teacher's 6-I
-- report showed "–" for IQ, EF, AQ and MQ (the game-based areas).
-- teaches_child() is true only while the learner has a non-cancelled enrollment in a
-- class this teacher is assigned to, so access ends when the enrollment is cancelled
-- or the class moves to another teacher. Read only: teachers still cannot add rounds.
--
-- One SELECT policy per table, like 20261201000300_advisor_fixes.sql
-- (avoids the "multiple_permissive_policies" advisor warning).
--
-- PDPA: teachers now see a learner's game scores. Check the privacy page text with the
-- team before running this on production.

drop policy "game_sessions: read own" on public.game_sessions;
create policy "game_sessions: read" on public.game_sessions for select to authenticated
  using (
    (select public.is_my_child(child_id))
    or (select public.is_admin())
    or (select public.teaches_child(child_id))
  );
