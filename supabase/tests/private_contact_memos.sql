-- Development only. Requires one active ordinary member and one administrator.
-- No messages, storage objects or permanent records.
begin;
do $$
declare
  member_id uuid;
  admin_id uuid;
  entry uuid;
  second_entry uuid;
  revision timestamptz;
  before_failed_edit timestamptz;
begin
  select id into strict admin_id from public.profiles where status='ACTIVE' and app_role='ADMIN'
    and not must_change_password and onboarding_status='ACTIVE' limit 1;
  select id into strict member_id from public.profiles where status='ACTIVE' and app_role<>'ADMIN'
    and not must_change_password and onboarding_status='ACTIVE' limit 1;
  perform set_config('request.jwt.claim.sub', member_id::text, true);
  set local role authenticated;

  insert into public.contacts(id,contact_type,first_name,last_name,owner_user_id)
    overriding system value values
    (-910110,'INDIVIDUAL','First','Fixture',auth.uid()),
    (-910111,'INDIVIDUAL','Second','Fixture',auth.uid());
  insert into public.packets(id,label,packet_type,owner_user_id)
    overriding system value values (-910112,'Memo fixture','custom',auth.uid());

  entry := public.save_contact_memo(null,null,array[-910110,-910111,-910110]::bigint[],
    -910112,'2026-01-05','Showing','Test visit',true);
  select update_date into strict revision from public.contact_memos
    where id=entry and author_id=member_id and follow_up_needed and packet_id=-910112
    and event_date='2026-01-05';
  if (select count(*) from public.contact_memo_contacts where memo_id=entry) <> 2 then
    raise exception 'Missing shared links';
  end if;

  -- Contact flags count people, even when one has multiple open follow-ups.
  second_entry := public.save_contact_memo(null,null,array[-910110]::bigint[],null,
    current_date,'General note','Independent follow-up',true);
  if (select count(distinct l.contact_id) from public.contact_memo_contacts l
    join public.contact_memos m on m.id=l.memo_id
    where m.status='ACTIVE' and m.follow_up_needed and m.id in (entry,second_entry)) <> 2 then
    raise exception 'Both contacts should be flagged';
  end if;

  -- Administrator has actual access to the same Contact and Packet.
  perform set_config('request.jwt.claim.sub',admin_id::text,true);
  if not exists (select from public.contacts where id=-910110)
    or not exists (select from public.packets where id=-910112) then
    raise exception 'Test administrator lacks access to fixture';
  end if;
  if exists (select from public.contact_memos where id=entry)
    or exists (select from public.contact_memo_contacts where memo_id=entry) then
    raise exception 'Another user saw private content or links';
  end if;
  if exists (select from public.contact_memo_contacts l join public.contact_memos m on m.id=l.memo_id
    where m.status='ACTIVE' and m.follow_up_needed and m.id in (entry,second_entry)) then
    raise exception 'Administrator saw private flags';
  end if;
  update public.contact_memos set status='DELETED' where id=entry;
  if found then raise exception 'Another user edited a memo'; end if;
  delete from public.contact_memo_contacts where memo_id=entry;
  if found then raise exception 'Another user detached contacts'; end if;
  begin
    perform public.save_contact_memo(entry,revision,array[-910110]::bigint[],null,
      current_date,'Other','Unauthorized edit',false);
    raise exception 'Unauthorized RPC succeeded';
  exception when raise_exception then
    if sqlerrm not like 'This memo changed%' then raise; end if;
  end;

  perform set_config('request.jwt.claim.sub',member_id::text,true);
  perform public.save_contact_memo(entry,revision,array[-910111]::bigint[],null,
    '2026-01-06','Phone call','Spoke again',false);
  if (select array_agg(distinct l.contact_id) from public.contact_memo_contacts l
    join public.contact_memos m on m.id=l.memo_id
    where m.status='ACTIVE' and m.follow_up_needed and m.id in (entry,second_entry))
    is distinct from array[-910110]::bigint[] then
    raise exception 'Only the independent follow-up should remain';
  end if;
  update public.contact_memos set status='DELETED' where id=second_entry;
  if exists (select from public.contact_memo_contacts l join public.contact_memos m on m.id=l.memo_id
    where m.status='ACTIVE' and m.follow_up_needed and m.id in (entry,second_entry)) then
    raise exception 'Cleared or deleted memo still flags a contact';
  end if;
  select update_date into strict before_failed_edit from public.contact_memos
    where id=entry and not follow_up_needed and packet_id is null and body='Spoke again';
  if (select count(*) from public.contact_memo_contacts where memo_id=entry) <> 1 then
    raise exception 'Relinking failed';
  end if;
  begin
    perform public.save_contact_memo(entry,revision,array[-910110]::bigint[],null,
      current_date,'Other','Outdated edit',true);
    raise exception 'Stale edit accepted';
  exception when raise_exception then
    if sqlerrm not like 'This memo changed%' then raise; end if;
  end;
  begin
    perform public.save_contact_memo(entry,before_failed_edit,array[-910115]::bigint[],null,
      current_date,'Other','Bad link',true);
    raise exception 'Invalid contact accepted';
  exception when insufficient_privilege or foreign_key_violation then null;
  end;
  if not exists (select from public.contact_memo_contacts where memo_id=entry and contact_id=-910111)
    or not exists (select from public.contact_memos where id=entry and body='Spoke again') then
    raise exception 'Failed edit changed existing records';
  end if;
  update public.contact_memos set follow_up_needed=true where id=entry returning update_date into strict revision;
  update public.contact_memos set follow_up_needed=false where id=entry and update_date=revision;
  if not found then raise exception 'Could not clear follow-up'; end if;
  update public.contact_memos set status='DELETED' where id=entry returning id into strict entry;
  if exists (select from public.contact_memos where id=entry and status='ACTIVE') then
    raise exception 'Soft-deleted memo still active';
  end if;
end;
$$;
select 'Shared timeline, privacy, atomic edits, stale saves and follow-ups passed' as result;
rollback;
