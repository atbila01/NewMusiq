begin;
insert into auth.users(id,email,raw_user_meta_data) values
('a1000000-0000-0000-0000-000000000001','test-a@example.invalid','{"name":"ReleaseTestA"}'),
('a1000000-0000-0000-0000-000000000002','test-b@example.invalid','{"name":"ReleaseTestB"}'),
('a1000000-0000-0000-0000-000000000003','test-c@example.invalid','{"name":"ReleaseTestC"}');
insert into auth.sessions(id,user_id) values
('b1000000-0000-0000-0000-000000000001','a1000000-0000-0000-0000-000000000001'),
('b1000000-0000-0000-0000-000000000002','a1000000-0000-0000-0000-000000000002'),
('b1000000-0000-0000-0000-000000000003','a1000000-0000-0000-0000-000000000003');
insert into public.billing_accounts(user_id,plan,status) values
('a1000000-0000-0000-0000-000000000001','listener','active'),
('a1000000-0000-0000-0000-000000000002','artist','active'),
('a1000000-0000-0000-0000-000000000003','listener','active')
on conflict(user_id) do update set plan=excluded.plan,status=excluded.status;
insert into public.experience_records(id,user_id,kind,payload,status) values
('c1000000-0000-0000-0000-000000000001','a1000000-0000-0000-0000-000000000002','comment','{"message":"Fixture parent","display_name":"ReleaseTestB"}','approved');
select set_config('request.jwt.claims','{"sub":"a1000000-0000-0000-0000-000000000001","session_id":"b1000000-0000-0000-0000-000000000001","role":"authenticated"}',true);
set local role authenticated;
do $$ declare r jsonb; begin
 if has_function_privilege('anon','public.experience_messaging(text,text,text,text)','execute') then raise exception 'Anonymous RPC exposed'; end if;
 if has_table_privilege('authenticated','public.experience_messages','select') then raise exception 'Raw table exposed'; end if;
 r:=public.experience_messaging('send','ReleaseTestB','Fixture private message');
 if not (r->>'mine')::boolean then raise exception 'Sender mismatch'; end if;
 r:=public.experience_messaging('threads');
 if jsonb_array_length(r)<>1 then raise exception 'Thread missing'; end if;
 r:=public.experience_messaging('conversation','ReleaseTestB');
 if jsonb_array_length(r->'messages')<>1 then raise exception 'Conversation missing'; end if;
 begin perform public.experience_messaging('send','ReleaseTestA','self'); raise exception 'Self-send allowed'; exception when raise_exception then if sqlerrm='Self-send allowed' then raise; end if; end;
 begin perform public.experience_messaging('send','ReleaseTestB','   '); raise exception 'Blank allowed'; exception when raise_exception then if sqlerrm='Blank allowed' then raise; end if; end;
end $$;
insert into public.experience_records(id,user_id,kind,payload) values
('c1000000-0000-0000-0000-000000000002','a1000000-0000-0000-0000-000000000001','comment','{"message":"Fixture reply","display_name":"ReleaseTestA","parent_id":"c1000000-0000-0000-0000-000000000001","parent_user_id":"forged","reply_to":"forged"}');
do $$ begin
 if not exists(select 1 from public.experience_records where id='c1000000-0000-0000-0000-000000000002' and payload->>'parent_user_id'='a1000000-0000-0000-0000-000000000002' and payload->>'reply_to'='ReleaseTestB' and status='pending') then raise exception 'Reply ownership or moderation incorrect'; end if;
end $$;
reset role;
select set_config('request.jwt.claims','{"sub":"a1000000-0000-0000-0000-000000000003","session_id":"b1000000-0000-0000-0000-000000000003","role":"authenticated"}',true);
set local role authenticated;
do $$ begin
 if jsonb_array_length(public.experience_messaging('threads'))<>0 then raise exception 'Outsider read threads'; end if;
 if jsonb_array_length(public.experience_messaging('conversation','ReleaseTestA')->'messages')<>0 then raise exception 'Outsider read messages'; end if;
end $$;
reset role;
select set_config('request.jwt.claims','{"sub":"a1000000-0000-0000-0000-000000000002","session_id":"b1000000-0000-0000-0000-000000000002","role":"authenticated"}',true);
set local role authenticated;
do $$ begin
 if (public.experience_messaging('unread')->>'count')::int<>1 then raise exception 'Unread missing'; end if;
 perform public.experience_messaging('conversation','ReleaseTestA');
 if (public.experience_messaging('unread')->>'count')::int<>0 then raise exception 'Read not recorded'; end if;
 if jsonb_array_length(public.experience_messaging('replies'))<>0 then raise exception 'Pending reply leaked'; end if;
end $$;
reset role;
insert into public.experience_records(user_id,kind,payload,status) select user_id,kind,payload,'approved' from public.experience_records where id='c1000000-0000-0000-0000-000000000002';
set local role authenticated;
do $$ begin
 if jsonb_array_length(public.experience_messaging('replies'))<>1 then raise exception 'Approved reply missing'; end if;
end $$;
reset role;
update public.billing_accounts set status='canceled' where user_id='a1000000-0000-0000-0000-000000000002';
set local role authenticated;
do $$ begin
 begin perform public.experience_messaging('threads'); raise exception 'Canceled member allowed'; exception when raise_exception then if sqlerrm='Canceled member allowed' then raise; end if; end;
end $$;
reset role;
rollback;
select 'PASS: private conversations, outsider isolation, unread/read, moderated replies, server-derived ownership, membership and anonymous access; fixtures rolled back' as result;
