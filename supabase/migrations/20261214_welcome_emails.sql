-- Welcome email series. Only accounts created after it shipped are enrolled (welcome_enrolled_at set at signup).
alter table profiles add column if not exists welcome_enrolled_at timestamptz;
alter table profiles add column if not exists welcome_step integer not null default 0;
alter table profiles add column if not exists welcome_last_at timestamptz;
alter table profiles add column if not exists welcome_unsub_at timestamptz;
