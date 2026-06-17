create table if not exists service_requests (
  id uuid primary key,
  number integer not null unique,
  created_at timestamptz not null,
  request_date date not null,
  request_time text,
  requester text,
  accepted_by text,
  channel text not null,
  description text not null,
  building integer,
  entrance integer,
  apartment integer,
  work_type text,
  assignee text,
  priority text not null,
  status text not null,
  comment text,
  equipment_contractor text,
  material text,
  closed_date date,
  closed_time text,
  closed_by text,
  costs numeric,
  sla_due_at timestamptz not null,
  photos jsonb not null default '[]'::jsonb
);

create index if not exists idx_service_requests_status
  on service_requests (status);

create index if not exists idx_service_requests_sla_due_at
  on service_requests (sla_due_at);
