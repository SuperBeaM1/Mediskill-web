-- 20261124000000 revoked these RLS helpers from public/anon but never granted them back to
-- authenticated, so every policy that calls them failed with
-- "permission denied for function is_admin" (42501): signed-in users could not read their
-- profile or children, or add a learner. anon stays blocked.
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_my_child(uuid) to authenticated;
