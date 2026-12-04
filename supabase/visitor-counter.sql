-- Visitor counter for the website footer.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.site_visits (
  day date primary key,
  visitors integer not null default 0
);

-- No policies: visitors cannot read or change the table directly.
alter table public.site_visits enable row level security;
revoke all on public.site_visits from anon, authenticated;

-- Adds one visitor when asked, then answers today's and this month's totals (Malaysian time).
create or replace function public.record_visit(count_me boolean default false)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  today_date date := (now() at time zone 'Asia/Kuala_Lumpur')::date;
begin
  if count_me then
    insert into public.site_visits as v (day, visitors)
    values (today_date, 1)
    on conflict (day) do update set visitors = v.visitors + 1;
  end if;

  return (
    select json_build_object(
      'today', coalesce(sum(visitors) filter (where day = today_date), 0),
      'month', coalesce(sum(visitors), 0)
    )
    from public.site_visits
    where day >= date_trunc('month', today_date)::date and day <= today_date
  );
end;
$$;

revoke all on function public.record_visit(boolean) from public;
grant execute on function public.record_visit(boolean) to anon, authenticated;
