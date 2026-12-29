begin;

-- One private entry can appear on several Contacts and one optional Packet.
-- The flag is independent of the event date. No messages are sent.
create table public.contact_memos (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  packet_id bigint references public.packets(id) on delete set null,
  event_date date not null check (isfinite(event_date)),
  category text not null check (category in (
    'General note', 'Phone call', 'Text message', 'Email', 'Meeting',
    'Showing', 'Offer submitted', 'Contract executed', 'Closing', 'Other'
  )),
  body text not null check (body ~ '[^[:space:]]' and char_length(body) <= 10000),
  follow_up_needed boolean not null default false,
  status text not null default 'ACTIVE' check (status in ('ACTIVE','DELETED')),
  create_date timestamptz not null default now(),
  update_date timestamptz not null default now()
);

create table public.contact_memo_contacts (
  memo_id uuid not null references public.contact_memos(id) on delete cascade,
  contact_id bigint not null references public.contacts(id) on delete cascade,
  primary key (memo_id, contact_id)
);

create index contact_memo_contacts_by_contact on public.contact_memo_contacts(contact_id, memo_id);
create index contact_memos_by_author on public.contact_memos(author_id, event_date desc, create_date desc);
create index contact_memos_by_packet on public.contact_memos(packet_id) where packet_id is not null;
create index contact_memos_follow_up on public.contact_memos(author_id, event_date desc)
  where follow_up_needed and status = 'ACTIVE';

alter table public.contact_memos enable row level security;
alter table public.contact_memo_contacts enable row level security;

-- Never inherit administrative visibility from a linked Contact or Packet.
revoke all on public.contact_memos, public.contact_memo_contacts from public, anon, authenticated;
grant select, insert (packet_id, event_date, category, body, follow_up_needed),
  update (packet_id, event_date, category, body, follow_up_needed, status)
  on public.contact_memos to authenticated;
grant select, insert, delete on public.contact_memo_contacts to authenticated;
grant all on public.contact_memos, public.contact_memo_contacts to service_role;

create policy memo_author_read on public.contact_memos for select to authenticated
  using (author_id = (select auth.uid()) and (select public.has_application_access()));
create policy memo_author_insert on public.contact_memos for insert to authenticated
  with check (author_id = (select auth.uid()) and (select public.has_application_access()));
create policy memo_author_update on public.contact_memos for update to authenticated
  using (author_id = (select auth.uid()) and status = 'ACTIVE' and (select public.has_application_access()))
  with check (author_id = (select auth.uid()) and (select public.has_application_access()));

-- The parent query is itself filtered by the author's RLS policy.
create policy memo_links_read on public.contact_memo_contacts for select to authenticated
  using (exists (select from public.contact_memos m where m.id = memo_id));
create policy memo_links_insert on public.contact_memo_contacts for insert to authenticated
  with check (
    exists (select from public.contact_memos m where m.id = memo_id and m.status = 'ACTIVE')
    and exists (select from public.contacts c where c.id = contact_id and c.status = 'ACTIVE')
  );
create policy memo_links_remove on public.contact_memo_contacts for delete to authenticated
  using (exists (select from public.contact_memos m where m.id = memo_id and m.status = 'ACTIVE'));

create function public.check_contact_memo() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if new.packet_id is not null and (tg_op = 'INSERT' or new.packet_id is distinct from old.packet_id)
     and not exists (select from public.packets where id = new.packet_id and status = 'ACTIVE') then
    raise exception 'Select an active packet you can access.';
  end if;
  new.update_date := clock_timestamp();
  return new;
end;
$$;
revoke all on function public.check_contact_memo() from public, anon, authenticated;
create trigger check_contact_memo before insert or update on public.contact_memos
  for each row execute function public.check_contact_memo();

-- Transactionally update the memo and its links. The author and timestamps
-- cannot be supplied by the client. Preserve existing links to archived contacts.
create function public.save_contact_memo(
  p_id uuid, p_expected_update timestamptz, p_contacts bigint[], p_packet bigint,
  p_event_date date, p_category text, p_body text, p_follow_up boolean
) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  saved_id uuid;
begin
  if coalesce(cardinality(p_contacts), 0) = 0 or array_position(p_contacts, null) is not null then
    raise exception 'Select at least one contact.';
  end if;

  if p_id is null then
    insert into public.contact_memos (packet_id, event_date, category, body, follow_up_needed)
      values (p_packet, p_event_date, p_category, btrim(p_body), p_follow_up)
      returning id into saved_id;
  else
    update public.contact_memos set packet_id = p_packet, event_date = p_event_date,
      category = p_category, body = btrim(p_body), follow_up_needed = p_follow_up
      where id = p_id and author_id = auth.uid() and status = 'ACTIVE'
        and update_date = p_expected_update returning id into saved_id;
    if not found then
      raise exception 'This memo changed or is no longer available. Reload before editing.';
    end if;
    delete from public.contact_memo_contacts where memo_id = saved_id
      and not (contact_id = any(p_contacts));
  end if;

  insert into public.contact_memo_contacts (memo_id, contact_id)
    select distinct saved_id, requested.id from unnest(p_contacts) requested(id)
    where not exists (select from public.contact_memo_contacts l
      where l.memo_id = saved_id and l.contact_id = requested.id);
  return saved_id;
end;
$$;
revoke all on function public.save_contact_memo(uuid,timestamptz,bigint[],bigint,date,text,text,boolean)
  from public, anon;
grant execute on function public.save_contact_memo(uuid,timestamptz,bigint[],bigint,date,text,text,boolean)
  to authenticated;

commit;
