-- Add private conversations without replacing NewMusiq accounts or billing.
create table public.experience_messages (
 id uuid primary key default gen_random_uuid(),
 from_id uuid not null references auth.users(id) on delete cascade,
 to_id uuid not null references auth.users(id) on delete cascade,
 text text not null check(length(trim(text)) between 1 and 1000),
 created_at timestamptz not null default now(), read_at timestamptz,
 check(from_id<>to_id)
);
create index experience_messages_inbox on public.experience_messages(to_id,created_at desc);
create index experience_messages_outbox on public.experience_messages(from_id,created_at desc);
alter table public.experience_messages enable row level security;
revoke all on public.experience_messages from public,anon,authenticated;
-- All reads/writes use the session and membership checked RPC below.
create function private.experience_message_member() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.sessions s where s.user_id=auth.uid()
   and s.id::text=auth.jwt()->>'session_id' and (s.not_after is null or s.not_after>now()))
 and (private.experience_admin() or exists(select 1 from public.billing_accounts b
   where b.user_id=auth.uid() and b.plan in ('listener','artist') and b.status in ('active','trialing')
   and (case when b.status='trialing' then coalesce(b.trial_end,b.period_end) else b.period_end end is null
     or case when b.status='trialing' then coalesce(b.trial_end,b.period_end) else b.period_end end>now())));
$$;
revoke all on function private.experience_message_member() from public,anon,authenticated;
create function public.experience_messaging(action text, target_name text default '', message_text text default '', search_query text default '') returns jsonb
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
  select coalesce(jsonb_agg(jsonb_build_object('username',username,'has_photo',false)),'[]'::jsonb) into result from (
   select username from (select coalesce(nullif(u.raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(u.raw_user_meta_data->>'name','')) username, u.id
    from auth.users u where u.deleted_at is null) names where username is not null
   group by username having count(*)=1 and bool_and(id<>me)
   and starts_with(lower(username),lower(ltrim(trim(search_query),'@'))) order by username limit 8
  ) x;
  return result;
 elsif action='threads' then
  select coalesce(jsonb_agg(row_data order by last_at desc),'[]'::jsonb) into result from (
   select jsonb_build_object('username',coalesce(nullif(u.raw_user_meta_data->'newmusiq_profile'->>'username',''),nullif(u.raw_user_meta_data->>'name',''),'Listener'),
    'has_photo',false,'last',jsonb_build_object('id',last.id,'text',last.text,'created_at',last.created_at,'mine',last.from_id=me),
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
 return jsonb_build_object('username',other_name,'has_photo',false,'messages',result);
end;
$$;
revoke all on function public.experience_messaging(text,text,text,text) from public,anon;
grant execute on function public.experience_messaging(text,text,text,text) to authenticated;
-- Derive reply relationships on the server, never from client-supplied owner IDs.
create function private.experience_comment_parent() returns trigger
language plpgsql security definer set search_path='' as $$
declare parent public.experience_records;
begin
 if new.kind<>'comment' then return new; end if;
 new.payload:=new.payload-'parent_user_id'-'reply_to';
 if coalesce(new.payload->>'parent_id','')<>'' then
  select * into parent from public.experience_records where id::text=new.payload->>'parent_id' and kind='comment' and status='approved';
  if parent.id is null then raise exception 'Reply to an approved comment'; end if;
  new.payload:=new.payload||jsonb_build_object('parent_user_id',parent.user_id,'reply_to',parent.payload->>'display_name');
 end if;
 return new;
end;
$$;
revoke all on function private.experience_comment_parent() from public,anon,authenticated;
create trigger experience_comment_parent before insert on public.experience_records for each row execute function private.experience_comment_parent();
