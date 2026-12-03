-- Cookieless, anonymous funnel events: no IP address, no cookie, no user id, no free text
create table public.analytics_events (
  id bigint generated always as identity primary key,
  name text not null check (name in ('stage_selected', 'brochure_viewed', 'brochure_submitted', 'how_it_works_viewed', 'account_created', 'intake_started', 'intake_completed')),
  path text check (char_length(path) <= 100),
  source text check (char_length(source) <= 100),
  stage text check (stage in ('idea', 'started', 'running', 'stuck', 'scale')),
  created_at timestamptz not null default now()
);
create index analytics_events_name_time on public.analytics_events (name, created_at);
alter table public.analytics_events enable row level security;

-- Visitors' browsers may record only these three events. The rest are recorded by the database itself.
create policy "Record a visit event" on public.analytics_events for insert to anon, authenticated
  with check (name in ('stage_selected', 'brochure_viewed', 'how_it_works_viewed'));
create policy "Team reads analytics" on public.analytics_events for select to authenticated using (public.is_team());

create or replace function public.log_event() returns trigger
language plpgsql security definer set search_path = '' as $$
declare s text := null;
begin
  if tg_table_name = 'leads' then s := new.stage; end if;
  insert into public.analytics_events (name, stage) values (tg_argv[0], s);
  return new;
end $$;

create trigger leads_brochure_submitted after insert on public.leads
  for each row execute function public.log_event('brochure_submitted');
create trigger profiles_account_created after insert on public.profiles
  for each row execute function public.log_event('account_created');
create trigger intake_started after insert on public.intake_responses
  for each row execute function public.log_event('intake_started');
create trigger intake_completed after update of status on public.intake_responses
  for each row when (old.status = 'draft' and new.status = 'submitted')
  execute function public.log_event('intake_completed');
