-- Development only. Synthetic rows, no uploads, no persistent changes.
begin;
select set_config('request.jwt.claim.sub', (
  select owner_user_id::text from public.packets where status = 'ACTIVE'
    and owner_user_id is not null group by owner_user_id order by count(*) desc limit 1
), true) is not null as has_fixture_owner;
set local role authenticated;
do $$
begin
  insert into public.packets(id, label, packet_type, owner_user_id)
    overriding system value values
    (-812301,'Restore test A','custom',auth.uid()),
    (-812302,'Restore test B','custom',auth.uid());
  insert into public.packet_forms(id,packet_id,document_name,origin,status,owner_user_id)
    overriding system value values
    (-812311,-812301,'Keep','external_upload','ACTIVE',auth.uid()),
    (-812312,-812301,'Removed','external_upload','DELETED',auth.uid()),
    (-812313,-812301,'Inactive','external_upload','INACTIVE',auth.uid()),
    (-812314,-812302,'Other packet','external_upload','DELETED',auth.uid());

  perform public.set_packet_deleted(-812301,true);
  if not exists (select from public.packets where id=-812301 and status='DELETED'
      and deleted_packet_form_ids=array[-812311]::bigint[]) then
    raise exception 'Unexpected snapshot';
  end if;
  begin
    perform public.set_packet_deleted(-812301,true);
    raise exception 'Duplicate delete succeeded';
  exception when raise_exception then
    if sqlerrm not like 'Packet status changed%' then raise; end if;
  end;
  perform public.set_packet_deleted(-812301,false);
  if not exists (select from public.packet_forms where id=-812311 and status='ACTIVE')
    or not exists (select from public.packet_forms where id=-812312 and status='DELETED')
    or not exists (select from public.packet_forms where id=-812313 and status='INACTIVE') then
    raise exception 'Incorrect form restoration';
  end if;

  perform public.set_packet_deleted(-812302,true);
  perform public.set_packet_deleted(-812302,false);
  if not exists (select from public.packet_forms where id=-812314 and status='DELETED') then
    raise exception 'Empty snapshot reactivated a form';
  end if;
  -- Simulate a pre-migration deletion.
  update public.packet_forms set status='DELETED' where id=-812311;
  update public.packets set status='DELETED' where id=-812301;
  begin
    perform public.set_packet_deleted(-812301,false);
    raise exception 'Implicit legacy restore succeeded';
  exception when raise_exception then
    if sqlerrm not like 'Review the deleted forms%' then raise; end if;
  end;
  begin
    perform public.set_packet_deleted(-812301,false,array[-812311,-812314]::bigint[]);
    raise exception 'Cross-packet selection succeeded';
  exception when raise_exception then
    if sqlerrm not like 'The forms could not all%' then raise; end if;
  end;
  if exists (select from public.packet_forms where id in (-812311,-812314) and status='ACTIVE') then
    raise exception 'Partial write survived';
  end if;
  perform public.set_packet_deleted(-812301,false,array[-812311]::bigint[]);
  if not exists (select from public.packet_forms where id=-812311 and status='ACTIVE')
    or not exists (select from public.packet_forms where id=-812312 and status='DELETED') then
    raise exception 'Incorrect legacy selection';
  end if;
end;
$$;
select 'Packet restoration checks passed' as result;
rollback;
