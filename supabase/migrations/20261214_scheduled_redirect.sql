alter table documents add column if not exists scheduled_at timestamptz;
alter table documents add column if not exists redirect_url text;
create index if not exists documents_scheduled_idx on documents (scheduled_at) where status = 'scheduled';
