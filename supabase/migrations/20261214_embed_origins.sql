alter table profiles add column if not exists embed_origins jsonb not null default '[]'::jsonb;
