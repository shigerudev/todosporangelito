create table if not exists donations (
  id bigint primary key,
  name text not null,
  amount numeric(10,2) not null,
  created_at timestamptz default now()
);

create table if not exists documents (
  id bigint primary key,
  title text not null,
  description text default '',
  doc_type text not null,
  url text,
  created_at timestamptz default now()
);

create table if not exists campaign_config (
  id int primary key default 1,
  goal numeric(10,2) not null default 26250,
  constraint single_row check (id = 1)
);

insert into campaign_config (id, goal)
values (1, 26250)
on conflict (id) do nothing;
