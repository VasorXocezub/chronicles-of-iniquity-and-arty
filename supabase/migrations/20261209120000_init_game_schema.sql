-- =====================================================================
-- The Chronicles of Iniquity & Arty — game persistence schema
-- Every row belongs to a Supabase auth user (anonymous guests included)
-- and is protected by Row Level Security: players only see their own data.
-- =====================================================================

-- ---------- Player profile (optional) ----------
create table if not exists public.profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  display_name    text check (char_length(display_name) <= 40),
  iniquity_class  text not null default 'Rogue'  check (iniquity_class in ('Bard','Rogue','Warlock','Ranger')),
  arty_class      text not null default 'Ranger' check (arty_class in ('Ranger','Sorcerer','Bard','Cleric')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ---------- Full game snapshot (source of truth for restoring a save) ----------
create table if not exists public.game_saves (
  user_id          uuid primary key references auth.users (id) on delete cascade,
  state            jsonb not null,
  current_chapter  smallint not null default 1 check (current_chapter between 1 and 6),
  quest_complete   boolean not null default false,
  ending           text check (ending in ('heartfelt','chaotic','barely')),
  chaos            integer not null default 0,
  heart            integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ---------- Normalised progress tables (handy for querying & stats) ----------
create table if not exists public.chapter_progress (
  user_id       uuid not null references auth.users (id) on delete cascade,
  chapter_id    text not null,
  current_node  text,
  completed_at  timestamptz,
  primary key (user_id, chapter_id)
);

create table if not exists public.inventory_items (
  user_id      uuid not null references auth.users (id) on delete cascade,
  item_id      text not null,
  used         boolean not null default false,
  acquired_at  timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table if not exists public.achievements_unlocked (
  user_id         uuid not null references auth.users (id) on delete cascade,
  achievement_id  text not null,
  unlocked_at     timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists public.story_choices (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  chapter_id  text not null,
  node_id     text not null,
  choice_id   text not null,
  made_at     timestamptz not null,
  unique (user_id, chapter_id, node_id, choice_id, made_at)
);
create index if not exists story_choices_user_idx on public.story_choices (user_id, made_at);

-- ---------- Row Level Security ----------
alter table public.profiles              enable row level security;
alter table public.game_saves            enable row level security;
alter table public.chapter_progress      enable row level security;
alter table public.inventory_items       enable row level security;
alter table public.achievements_unlocked enable row level security;
alter table public.story_choices         enable row level security;

do $$
declare t text;
begin
  foreach t in array array['game_saves','chapter_progress','inventory_items','achievements_unlocked','story_choices'] loop
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format(
      'create policy "own rows" on public.%I for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
  end loop;
end $$;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- ---------- Sync function ----------
-- Called by the browser with the whole game state. Runs as the calling user
-- (security invoker) so RLS still applies to every write.
create or replace function public.sync_game_state(p_state jsonb)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  chapters text[] := array['accidental-fellowship','tavern','forest','mountain','dragon','jinglevale'];
  completed_count int;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;
  if pg_column_size(p_state) > 512000 then
    raise exception 'save too large';
  end if;

  completed_count := coalesce(jsonb_array_length(p_state -> 'completedChapters'), 0);

  insert into game_saves (user_id, state, current_chapter, quest_complete, ending, chaos, heart, updated_at)
  values (
    uid,
    p_state,
    least(6, completed_count + 1),
    coalesce((p_state ->> 'questComplete')::boolean, false),
    nullif(p_state ->> 'ending', ''),
    coalesce((p_state -> 'stats' ->> 'chaos')::int, 0),
    coalesce((p_state -> 'stats' ->> 'heart')::int, 0),
    now()
  )
  on conflict (user_id) do update set
    state = excluded.state,
    current_chapter = excluded.current_chapter,
    quest_complete = excluded.quest_complete,
    ending = excluded.ending,
    chaos = excluded.chaos,
    heart = excluded.heart,
    updated_at = now();

  insert into profiles (id, display_name, iniquity_class, arty_class, updated_at)
  values (
    uid,
    left(coalesce(p_state ->> 'playerName', 'Iniquity'), 40),
    coalesce(p_state -> 'classes' ->> 'iniquity', 'Rogue'),
    coalesce(p_state -> 'classes' ->> 'arty', 'Ranger'),
    now()
  )
  on conflict (id) do update set
    display_name = excluded.display_name,
    iniquity_class = excluded.iniquity_class,
    arty_class = excluded.arty_class,
    updated_at = now();

  -- chapters
  delete from chapter_progress where user_id = uid;
  insert into chapter_progress (user_id, chapter_id, current_node, completed_at)
  select uid, c,
         p_state -> 'chapterNode' ->> c,
         case when (p_state -> 'completedChapters') ? c then now() end
  from unnest(chapters) as c
  where (p_state -> 'chapterNode') ? c or (p_state -> 'completedChapters') ? c;

  -- inventory (held + used)
  delete from inventory_items where user_id = uid;
  insert into inventory_items (user_id, item_id, used)
  select uid, v, false from jsonb_array_elements_text(coalesce(p_state -> 'inventory', '[]')) v
  union
  select uid, v, true from jsonb_array_elements_text(coalesce(p_state -> 'usedItems', '[]')) v
  on conflict do nothing;

  -- achievements
  insert into achievements_unlocked (user_id, achievement_id, unlocked_at)
  select uid, key, coalesce((value #>> '{}')::timestamptz, now())
  from jsonb_each(coalesce(p_state -> 'achievements', '{}'))
  on conflict do nothing;
  delete from achievements_unlocked a
  where a.user_id = uid and not ((p_state -> 'achievements') ? a.achievement_id);

  -- story choices (append-only log; reset when the player restarts)
  delete from story_choices where user_id = uid
    and made_at < coalesce((p_state ->> 'startedAt')::timestamptz, '-infinity');
  insert into story_choices (user_id, chapter_id, node_id, choice_id, made_at)
  select uid, c ->> 'chapter', c ->> 'node', c ->> 'choice', (c ->> 'at')::timestamptz
  from jsonb_array_elements(coalesce(p_state -> 'choices', '[]')) c
  on conflict do nothing;
end;
$$;

revoke all on function public.sync_game_state(jsonb) from public, anon;
grant execute on function public.sync_game_state(jsonb) to authenticated;
