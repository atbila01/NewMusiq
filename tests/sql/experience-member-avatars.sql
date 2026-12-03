begin;
insert into auth.users(id,email,raw_user_meta_data) values
('a2000000-0000-0000-0000-000000000001','avatar-test-a@example.invalid','{"name":"AvatarTestA"}'),
('a2000000-0000-0000-0000-000000000002','avatar-test-b@example.invalid','{"name":"AvatarTestB","newmusiq_profile":{"photo_path":"a2000000-0000-0000-0000-000000000002/avatar/release-test"}}');
insert into auth.sessions(id,user_id) values ('b2000000-0000-0000-0000-000000000001','a2000000-0000-0000-0000-000000000001');
insert into public.billing_accounts(user_id,plan,status) values ('a2000000-0000-0000-0000-000000000001','listener','active') on conflict(user_id) do update set plan='listener',status='active';
insert into storage.objects(bucket_id,name) values ('experience-media','a2000000-0000-0000-0000-000000000002/avatar/release-test'),('experience-media','a2000000-0000-0000-0000-000000000002/audio/private-test');
select set_config('request.jwt.claims','{"sub":"a2000000-0000-0000-0000-000000000001","session_id":"b2000000-0000-0000-0000-000000000001","role":"authenticated"}',true);
set local role authenticated;
do $$ declare r jsonb; begin
 if has_function_privilege('anon','public.experience_member_photo(text)','execute') then raise exception 'Anonymous avatar RPC exposed'; end if;
 r:=public.experience_member_photo('AvatarTestB');
 if r->>'path'<>'a2000000-0000-0000-0000-000000000002/avatar/release-test' then raise exception 'Avatar path unavailable'; end if;
 r:=public.experience_messaging('users','','','AvatarTestB');
 if jsonb_array_length(r)<>1 or not (r->0->>'has_photo')::boolean then raise exception 'Search avatar flag missing'; end if;
 perform public.experience_messaging('send','AvatarTestB','Rollback-only photo fixture');
 r:=public.experience_messaging('threads');
 if not (r->0->>'has_photo')::boolean then raise exception 'Thread avatar flag missing'; end if;
 r:=public.experience_messaging('conversation','AvatarTestB');
 if not (r->>'has_photo')::boolean then raise exception 'Conversation avatar flag missing'; end if;
 if (select count(*) from storage.objects where bucket_id='experience-media' and name='a2000000-0000-0000-0000-000000000002/avatar/release-test')<>1 then raise exception 'Chosen avatar not readable'; end if;
 if exists(select 1 from storage.objects where bucket_id='experience-media' and name='a2000000-0000-0000-0000-000000000002/audio/private-test') then raise exception 'Private file exposed'; end if;
end $$;
reset role;
update auth.users set raw_user_meta_data=jsonb_set(raw_user_meta_data,'{newmusiq_profile,photo_path}','"a2000000-0000-0000-0000-000000000002/audio/private-test"') where id='a2000000-0000-0000-0000-000000000002';
set local role authenticated;
do $$ begin
 if public.experience_member_photo('AvatarTestB')->>'path'<>'' then raise exception 'Non-avatar path accepted'; end if;
 if exists(select 1 from storage.objects where bucket_id='experience-media' and name='a2000000-0000-0000-0000-000000000002/audio/private-test') then raise exception 'Forged photo exposed private file'; end if;
end $$;
reset role;
update public.billing_accounts set status='canceled' where user_id='a2000000-0000-0000-0000-000000000001';
set local role authenticated;
do $$ begin
 if public.experience_member_photo('AvatarTestB')->>'path'<>'' then raise exception 'Inactive member gained avatar access'; end if;
end $$;
reset role;
rollback;
select 'PASS: chosen avatars accessible to members; private audio and forged paths blocked; directory/thread/conversation photo flags correct; anonymous and inactive access blocked; fixtures rolled back' as result;
