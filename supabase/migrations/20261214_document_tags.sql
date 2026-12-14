alter table documents add column if not exists tags jsonb not null default '[]'::jsonb;
