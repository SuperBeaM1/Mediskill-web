-- Pattern Next (หาภาพถัดไป) joins the in-app game hub, so scores need a games row to point at.
insert into public.games (code, name, skill, min_age) values
  ('pattern_next', 'Pattern Next', 'IQ', 8)
on conflict (code) do nothing;
