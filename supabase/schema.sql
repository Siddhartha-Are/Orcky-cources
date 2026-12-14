begin;

create table if not exists public.orcky_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false
);

create table if not exists public.orcky_courses (
  id text primary key,
  lesson_count integer not null check (lesson_count > 0)
);

insert into public.orcky_courses (id, lesson_count)
values ('python', 39), ('git', 5)
on conflict (id) do update set lesson_count = excluded.lesson_count;

create table if not exists public.orcky_completion (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.orcky_courses(id),
  lesson_index integer not null check (lesson_index >= 0),
  completed_at timestamptz not null default now(),
  primary key (user_id, course_id, lesson_index)
);

alter table public.orcky_members enable row level security;
alter table public.orcky_courses enable row level security;
alter table public.orcky_completion enable row level security;
revoke all on public.orcky_members, public.orcky_courses, public.orcky_completion from public, anon, authenticated;

create or replace function public.orcky_account()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'email', u.email,
    'user_id', u.id,
    'is_admin', m.is_admin,
    'completed', coalesce((
      select jsonb_agg(p.course_id || '/' || p.lesson_index order by p.course_id, p.lesson_index)
      from public.orcky_completion p
      join public.orcky_courses c on c.id = p.course_id and p.lesson_index < c.lesson_count
      where p.user_id = m.user_id
    ), '[]'::jsonb)
  )
  from public.orcky_members m
  join auth.users u on u.id = m.user_id
  where m.user_id = auth.uid();
$$;

create or replace function public.orcky_set_completion(
  p_course text, p_lesson integer, p_complete boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner uuid := auth.uid();
begin
  if not exists (select 1 from public.orcky_members where user_id = learner) then
    raise exception 'Course access required' using errcode = '42501';
  end if;
  if p_complete is null or not exists (
    select 1 from public.orcky_courses c
    where c.id = p_course and p_lesson >= 0 and p_lesson < c.lesson_count
  ) then
    raise exception 'Invalid course or lesson' using errcode = '22023';
  end if;

  if p_complete then
    insert into public.orcky_completion (user_id, course_id, lesson_index)
    values (learner, p_course, p_lesson)
    on conflict do nothing;
  else
    delete from public.orcky_completion
    where user_id = learner and course_id = p_course and lesson_index = p_lesson;
  end if;
end;
$$;

create or replace function public.orcky_progress_report()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  if not exists (
    select 1 from public.orcky_members
    where user_id = auth.uid() and is_admin
  ) then
    raise exception 'Admin access required' using errcode = '42501';
  end if;

  with totals as (
    select u.email, c.id as course_id, count(p.lesson_index) as completed,
           c.lesson_count as total, max(p.completed_at) as last_completed_at
    from public.orcky_members m
    join auth.users u on u.id = m.user_id
    cross join public.orcky_courses c
    left join public.orcky_completion p
      on p.user_id = m.user_id and p.course_id = c.id and p.lesson_index < c.lesson_count
    group by u.id, u.email, c.id, c.lesson_count
  ), people as (
    select email, jsonb_object_agg(course_id, jsonb_build_object(
      'completed', completed,
      'total', total,
      'percentage', round(completed * 100.0 / total, 2),
      'last_completed_at', last_completed_at
    )) as courses
    from totals
    group by email
  )
  select jsonb_build_object(
    'updated_at', now(),
    'users', coalesce(jsonb_object_agg(email, courses), '{}'::jsonb)
  ) into result
  from people;
  return result;
end;
$$;

revoke all on function public.orcky_account() from public, anon, authenticated;
revoke all on function public.orcky_set_completion(text, integer, boolean) from public, anon, authenticated;
revoke all on function public.orcky_progress_report() from public, anon, authenticated;
grant execute on function public.orcky_account() to authenticated;
grant execute on function public.orcky_set_completion(text, integer, boolean) to authenticated;
grant execute on function public.orcky_progress_report() to authenticated;

commit;
