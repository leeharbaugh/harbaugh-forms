-- NULL means no snapshot (including older deletions). An empty array is
-- a real snapshot of a packet with no active forms. Never infer from dates.
begin;

alter table public.packets add column deleted_packet_form_ids bigint[];

create function public.set_packet_deleted(
  p_packet_id bigint,
  p_deleted boolean,
  p_legacy_form_ids bigint[] default null
) returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  current_status text;
  form_ids bigint[];
  changed integer;
begin
  -- Serialize operations on a packet. Existing ownership, account and
  -- administrator RLS policies apply to the parent and its children.
  select status, deleted_packet_form_ids into current_status, form_ids
    from public.packets where id = p_packet_id for update;
  if not found then
    raise exception 'Packet not found or access denied.';
  end if;
  if p_deleted is null or current_status <> (case when p_deleted then 'ACTIVE' else 'DELETED' end) then
    raise exception 'Packet status changed. Refresh the packet list and try again.';
  end if;

  perform id from public.packet_forms
   where packet_id = p_packet_id order by id for update;

  if p_deleted then
    select array(select id from public.packet_forms
      where packet_id = p_packet_id and status = 'ACTIVE' order by id)
      into form_ids;
  elsif form_ids is null then
    if p_legacy_form_ids is null and exists (
      select 1 from public.packet_forms where packet_id = p_packet_id and status = 'DELETED'
    ) then
      raise exception 'Review the deleted forms before restoring this older packet.';
    end if;
    form_ids := coalesce(p_legacy_form_ids, '{}'::bigint[]);
  elsif p_legacy_form_ids is not null then
    raise exception 'This packet now has a saved form list. Refresh and try again.';
  end if;

  update public.packet_forms
     set status = case when p_deleted then 'DELETED' else 'ACTIVE' end
   where packet_id = p_packet_id and id = any(form_ids)
     and status = case when p_deleted then 'ACTIVE' else 'DELETED' end;
  get diagnostics changed = row_count;
  if changed <> cardinality(form_ids) then
    raise exception 'The forms could not all be updated. No changes were saved.';
  end if;

  update public.packets
     set status = case when p_deleted then 'DELETED' else 'ACTIVE' end,
         deleted_packet_form_ids = case when p_deleted then form_ids else null end
   where id = p_packet_id and status = current_status;
  if not found then
    raise exception 'The packet could not be updated. No changes were saved.';
  end if;
end;
$$;

revoke all on function public.set_packet_deleted(bigint, boolean, bigint[]) from public, anon;
grant execute on function public.set_packet_deleted(bigint, boolean, bigint[]) to authenticated;

commit;
