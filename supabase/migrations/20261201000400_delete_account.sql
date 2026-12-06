-- PDPA right to erasure (plan: Tue 1 Dec 2026, person 1).
--
-- delete_my_account() removes a parent account and every learner in it.
-- What is kept, as the privacy page promises ("except payment evidence required by
-- accounting and tax law"): payments that were submitted or approved, with their slip
-- files. Those rows lose their link to the person (parent_id -> null) and the learner's
-- nickname is cut from the description.
--
-- Slip FILES cannot be deleted from SQL (Supabase only allows it through the Storage API),
-- so the app deletes them first. Order for the server action (person 2):
--   1. const { data } = await supabase.storage.from("slips").list(user.id)
--      await supabase.storage.from("slips").remove(data.map((f) => `${user.id}/${f.name}`))
--      (the policy below silently keeps slips that are payment evidence)
--   2. await supabase.rpc("delete_my_account")
--   3. await supabase.auth.signOut() and redirect home

-- ---------- payments can outlive the account ----------
alter table public.payments alter column parent_id drop not null;
alter table public.payments drop constraint payments_parent_id_fkey;
alter table public.payments add constraint payments_parent_id_fkey
  foreign key (parent_id) references public.profiles (id) on delete set null;

-- ---------- users may delete their own slips that are not payment evidence ----------
create policy "slips: delete own non-evidence" on storage.objects for delete to authenticated
  using (
    bucket_id = 'slips'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and not exists (
      select 1 from public.payments p
      where p.slip_path = name and p.status in ('submitted', 'approved')
    )
  );

-- ---------- the function ----------
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := (select auth.uid());
  v_role public.user_role;
begin
  if v_uid is null then raise exception 'Not signed in'; end if;

  select role into v_role from public.profiles where id = v_uid;
  if not found then raise exception 'Profile not found'; end if;
  -- Staff accounts own classes and records of other people's learners; an admin
  -- changes them to parent first (admin_set_role), then they can delete.
  if v_role <> 'parent' then raise exception 'Staff accounts are removed by an admin'; end if;

  -- Money never received: nothing to keep.
  delete from public.payments where parent_id = v_uid and status in ('pending', 'rejected');

  -- Payment evidence: keep amount, dates and slip, drop the learner's nickname
  -- ("Level 1 · Mew" -> "Level 1"). parent_id becomes null when the profile goes.
  update public.payments
  set description = split_part(description, ' · ', 1)
  where parent_id = v_uid;

  -- Trial bookings hold a name and phone number.
  delete from public.trial_bookings where user_id = v_uid;

  -- auth.users -> profiles -> children -> enrollments, attendance, leave requests,
  -- assessments, game sessions, mission checks (all on delete cascade).
  delete from auth.users where id = v_uid;
end $$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
