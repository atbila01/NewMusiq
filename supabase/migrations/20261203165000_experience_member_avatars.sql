-- Private member profile images; existing profile-upload ownership stays authoritative.
create function private.experience_member_photo_path(target_name text) returns text
language plpgsql stable security definer set search_path='' as $$
declare matches integer; photo text;
begin
 if not private.experience_message_member() then return ''; end if;
 select count(*),min(case when starts_with(photo_path,id::text||'/avatar/') then photo_path else '' end)
 into matches,photo from (
  select id,coalesce(nullif(raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(raw_user_meta_data->>'name','')) username,
   coalesce(raw_user_meta_data->'newmusiq_profile'->>'photo_path','') photo_path
  from auth.users where deleted_at is null
 ) people where lower(username)=lower(ltrim(trim(target_name),'@'));
 if matches<>1 then return ''; end if;
 return coalesce(photo,'');
end; $$;
revoke all on function private.experience_member_photo_path(text) from public,anon,authenticated;
create function private.experience_visible_avatar(object_name text) returns boolean
language sql stable security definer set search_path='' as $$
 select private.experience_message_member() and exists(select 1 from auth.users u where u.deleted_at is null
  and u.raw_user_meta_data->'newmusiq_profile'->>'photo_path'=object_name and starts_with(object_name,u.id::text||'/avatar/'));
$$;
revoke all on function private.experience_visible_avatar(text) from public,anon;
grant execute on function private.experience_visible_avatar(text) to authenticated;
create function public.experience_member_photo(target_name text) returns jsonb
language sql stable security definer set search_path='' as $$
 select jsonb_build_object('path',private.experience_member_photo_path(target_name));
$$;
revoke all on function public.experience_member_photo(text) from public,anon;
grant execute on function public.experience_member_photo(text) to authenticated;
create policy "Members read chosen profile avatars" on storage.objects for select to authenticated using (
 bucket_id='experience-media' and (select private.experience_visible_avatar(name))
);

create or replace function public.experience_messaging(action text, target_name text default '', message_text text default '', search_query text default '') returns jsonb
language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid(); other_id uuid; other_name text; matches integer; result jsonb; m public.experience_messages;
begin
 if not private.experience_message_member() then
  if action='unread' then return jsonb_build_object('count',0); end if;
  raise exception 'An active NewMusiq membership and current session are required';
 end if;
 if action='unread' then
  return jsonb_build_object('count',(select count(*) from public.experience_messages where to_id=me and read_at is null));
 elsif action='users' then
  if length(trim(search_query))<1 or length(search_query)>80 then return '[]'::jsonb; end if;
  select coalesce(jsonb_agg(jsonb_build_object('username',username,'has_photo',private.experience_member_photo_path(username)<>'')),'[]'::jsonb) into result from (
   select username from (select coalesce(nullif(u.raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(u.raw_user_meta_data->>'name','')) username, u.id
    from auth.users u where u.deleted_at is null) names where username is not null
   group by username having count(*)=1 and bool_and(id<>me)
   and starts_with(lower(username),lower(ltrim(trim(search_query),'@'))) order by username limit 8
  ) x;
  return result;
 elsif action='threads' then
  select coalesce(jsonb_agg(row_data order by last_at desc),'[]'::jsonb) into result from (
   select jsonb_build_object('username',coalesce(nullif(u.raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(u.raw_user_meta_data->>'name',''),'Listener'),
    'has_photo',private.experience_member_photo_path(coalesce(nullif(u.raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(u.raw_user_meta_data->>'name','')))<>'','last',jsonb_build_object('id',last.id,'text',last.text,'created_at',last.created_at,'mine',last.from_id=me),
    'unread',(select count(*) from public.experience_messages unread where unread.from_id=last.other_id and unread.to_id=me and unread.read_at is null)) row_data,last.created_at last_at
   from (select distinct on (case when from_id=me then to_id else from_id end) *,case when from_id=me then to_id else from_id end other_id
    from public.experience_messages where from_id=me or to_id=me
    order by (case when from_id=me then to_id else from_id end),created_at desc,id desc) last
   join auth.users u on u.id=last.other_id order by last.created_at desc limit 50
  ) rows;
  return result;
 elsif action='replies' then
  select coalesce(jsonb_agg(row_data order by created_at desc),'[]'::jsonb) into result from (
   select jsonb_build_object('id',r.id,'display_name',r.payload->>'display_name','message',r.payload->>'message','created_at',r.created_at,
    'parent_id',p.id,'your_comment',p.payload->>'message') row_data,r.created_at
   from public.experience_records r join public.experience_records p on p.id::text=r.payload->>'parent_id'
   where r.kind='comment' and r.status='approved' and p.kind='comment' and p.user_id=me order by r.created_at desc limit 50
  ) rows;
  return result;
 end if;
 if action not in ('conversation','send') then raise exception 'Unknown message action'; end if;
 select count(*),min(id::text)::uuid,min(username) into matches,other_id,other_name from (
  select u.id,coalesce(nullif(u.raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(u.raw_user_meta_data->>'name','')) username
  from auth.users u where u.deleted_at is null
 ) names where lower(username)=lower(ltrim(trim(target_name),'@'));
 if matches<>1 then raise exception 'Choose a listener with a unique display name'; end if;
 if other_id=me then raise exception 'You cannot message yourself'; end if;
 if action='send' then
  if message_text is null or length(trim(message_text)) not between 1 and 1000 then raise exception 'Messages must be 1-1000 characters'; end if;
  -- Serialize a sender's rate check to prevent concurrent requests bypassing it.
  perform pg_advisory_xact_lock(hashtextextended(me::text,0));
  if (select count(*) from public.experience_messages where from_id=me and created_at>now()-interval '1 minute')>=30 then raise exception 'Please wait a moment before sending more messages'; end if;
  insert into public.experience_messages(from_id,to_id,text) values(me,other_id,trim(message_text)) returning * into m;
  return jsonb_build_object('id',m.id,'text',m.text,'created_at',m.created_at,'mine',true);
 end if;
 update public.experience_messages set read_at=now() where from_id=other_id and to_id=me and read_at is null;
 select coalesce(jsonb_agg(jsonb_build_object('id',id,'text',text,'created_at',created_at,'mine',from_id=me) order by created_at,id),'[]'::jsonb)
 into result from (select * from public.experience_messages where (from_id=me and to_id=other_id) or (from_id=other_id and to_id=me) order by created_at desc,id desc limit 200) rows;
 return jsonb_build_object('username',other_name,'has_photo',private.experience_member_photo_path(other_name)<>'','messages',result);
end;
$$;
