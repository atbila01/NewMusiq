# Deployment change log

## 2026-10-29 — Vercel production branch

- Created and verified `backups/NewMusiq-before-vercel-switch-2026-10-29.bundle`, containing the complete local Git history and all local refs, including `main`, `Makayla`, and `jackson`.
- User confirmed the intended production source is the existing `Makayla` branch in `atbila01/NewMusiq`.
- Changed Vercel project `new-music/newmusiq` Production environment branch tracking from `main` to `Makayla`.
- Verified Vercel's confirmation: “Branch tracking saved; redeploy a deployment from ‘Makayla’ to this environment”.
- No new deployment was triggered. The existing live deployment was not replaced during this change.
- To reverse the setting, restore Production environment branch tracking to `main`.

## 2026-10-29 — Makayla deployed to production

- User requested deploying Makayla to the live site.
- Created production deployment CjbC19FpYhZa4WfQCcBTcscrEB2N from Makayla commit 862e4d67d8e9d3e89bc0ea40e331dd0ec7602139.
- Vercel verified Ready, Production, Current, with newmusiq-gamma.vercel.app assigned. Build completed in 9 seconds, with four build warnings.


## 2026-10-30 — Emergent interface integration in progress

- Prepared codex/emergent-integration using current NewMusiq accounts/billing and Emergent interface.
- Applied additive Supabase migration 20261030034010; access-policy checks passed.
- Frontend production build and seven tests passed; revolving night-Earth map visually checked locally.
- Live production remains Makayla. Authenticated flows and AI feature parity remain unverified/incomplete.
- Production deployment of experience-admin was rejected by automatic approval review; explicit approval is required for deletion, subscription cancellation and role-management capabilities.
- See emergent-integration.md for current scope and evidence.

## 2026-10-30 — Automatic update workflow

- User chose direct live updates after passing checks (supersedes preview-first).
- Created active 15-minute Codex heartbeat sync-newmusiq-site-updates for this chat.
- Monitoring both atbila01/NewMusiq and MaknCheese04/NewMusiqMLM Emergent sources.
- Build now runs account/discovery tests before Vite, including on Vercel.
- Reviewed current new source commits: audio fixture pointer and archived Figma deletions only; no additional app behavior to port.
- Existing account-management deployment rejection remains in force.

### Initial automatic live release verified

- Promoted reviewed integration to origin/Makayla at 58c3033b874de75b816957632ad929664e410b57 without force-pushing.
- Vercel Production Overview confirmed Makayla and this exact commit as Ready.
- https://newmusiq-gamma.vercel.app/ returned HTTP 200 with /assets/index-gRXG9t4d.js, matching the verified build.
- Automation sync-newmusiq-site-updates is ACTIVE every 15 minutes. Computer/app availability is required; this is not instant webhook delivery.
- The separate experience-admin production deployment remains unapproved and undeployed.

## 2026-10-30 — Exclusive complimentary administrators

- User approved complimentary access for aliyahbilal236@gmail.com and murphmaklane@gmail.com, with these as the only site administrators and an Admin button in Settings.
- Applied migration 20261030123016 to the existing Supabase project: private grants bound to existing verified identities, current-session validation, authoritative role/membership RPC, and complimentary comment/audio access while retaining artist verification.
- Replaced metadata-based frontend role checks, disabled role promotion, and removed subscription purchase prompts for complimentary accounts. Existing paid subscriptions were not canceled or modified.
- Eight account/discovery tests and production build passed. Live database verification passed for both approved identities, an ordinary account and no-account requests; private grants are unreadable by clients and anonymous RPC execution is revoked.
- Promoted 586ef79926ff29b70162426b157ff561aa8ec096 to Makayla without force-pushing. Vercel production D9vgaYDuABkGT3YQwNhiiV5MPFMe verified Ready at that exact revision; public HTTP 200 serves /assets/index-BWgcpHrO.js, matching the tested build.
- A transaction under the authenticated database role confirmed {role: admin, complimentary: true} and successful comment insertion, then rolled back all test data.
- The separate experience-admin function remains undeployed; its source now also refuses role changes. This change does not enable account deletion, subscription cancellation, People management or unfinished AI services.
- Live browser verification used the already signed-in ordinary account: Settings loaded and correctly omitted Admin. No credentials were requested or used to sign into the two privileged accounts; their positive authorization was verified under the authenticated database role, not by a visual login session.

## 2026-10-30 — Artist verification review and publication

- Added Settings > Admin > Artists for the two approved administrators: evidence links, identity status, review notes, explicit decision confirmation, approval/publication and rejection.
- Applied migration 20261030124641: admin/session-authorized private review implementation, narrow client RPCs, reviewer/time audit, no self review, no unverified approval, locked pending-claim transitions, duplicate artist-name protection and restricted evidence visibility. Older reviewer metadata and service-role review calls no longer authorize reviews.
- Approval creates the public artist catalog record when needed; catalog artists now appear in site search and /artists/:artistId pages. Music releases remain separate.
- Eight account/discovery tests and production build passed. Nine transactional database checks passed under the authenticated role: both administrators can review; ordinary member denied; unverified identity blocked; self review blocked; verified artist published with audit; repeated approval blocked; rejection does not publish; invalid session blocked. Every fixture and decision was rolled back.
- Production verified on the 13:01 UTC monitor run: Vercel C8DqRfxDh9AS8GvqNqhxC8a6pi3V is Ready on Makayla at ffd4690048d4ad21c58c97f664613289b748f152. Public HTTP 200 serves /assets/index-WFan1HDb.js, matching the tested build. This resolves the prior browser-verification interruption. Positive privileged actions were tested transactionally in the database; no real artist was approved during verification.
- Existing NewMusiq accounts, complimentary access, billing, night-Earth texture and place confirmation preserved. The rejected experience-admin function was not deployed.

## 2026-10-30 — Daily update monitoring

- User changed sync-newmusiq-site-updates from every 15 minutes to once a day.
- Saved a seven-day rolling average trigger: above three unique source commits per day, ask the user for a new frequency and keep daily checks until they reply.
- Shared commits, merges and automated documentation/bookkeeping do not inflate the activity count. Quiet notification behavior and existing release restrictions are preserved.
- Scheduling/documentation change only; no application release is needed.

## 2026-11-02 — Hourly monitoring and Emergent frontend sync

- Updated existing heartbeat sync-newmusiq-site-updates to ACTIVE every hour;
  preserved its original chat and quiet notification policy. Supersedes daily cadence.
- Reviewed fork Emergent bdb7fb60d180f54ef5ff99569e09dffff5e814d2 against fdb0d28.
  Adapted Fraunces wordmark and desktop/mobile account-form spacing into src/experience.
- Weekly AI duplicate-filter change remains pending because its backend is not connected.
  Archived Figma/generated artifacts do not replace the current application.
- npm test: eight passed. npm run build: passed (existing chunk-size warning).
  Local Windows dependency repair was needed; dependency files are excluded from release.
- Publication and exact production verification pending below.

### Live verification

- Published reviewed commit 09ca07c70095d5e9cdf0ef0b3bb204c806dffbce to origin/Makayla.
- Vercel production DXC5hMJXCCERcERPTGYXe6Sz7anP confirmed Ready at that exact SHA.
- Public HTTP 200 serves index-Qo27fcD4.js and index-tZmEaZuA.css, matching local build.
- Live /sign-in and /sign-up render; computed wordmark is Fraunces weight 850,
  with form margin 30px. No account was created and authenticated flows were not retested.
- Existing backend gaps remain explicit; experience-admin was not deployed.

## 2026-11-02 — Temporary weekly music service prepared

- User requested activating Emergent-style weekly recommendations until a
  replacement AI agent is ready. Prepared an OpenAI Responses/web-search adapter
  behind the existing authenticated discovery API, private weekly cache migration,
  serialized generation and request ceilings, linked sources, unreviewed labels,
  and dated stale/heritage fallback. No canonical music records are published.
- Corrected MAX_SHARED interpretation: each new list may retain at most one song
  already used elsewhere; this does not guarantee globally exclusive songs.
- Fifteen tests and production build passed locally; existing chunk-size warning.
- Live Vercel configuration inspection found no project environment variables;
  unauthenticated discovery currently returns HTTP 503 setup incomplete. Local
  environment files contain no available AI provider key. Provider selection
  was requested from the user; no secrets were requested in chat.
- Activation blocked on provider/server configuration and database application.
  Supabase MCP calls are not usable in this chat. Migration/SQL permission tests,
  funded-provider research and authenticated live flow have NOT been verified.
- Saved on the separate codex/temporary-weekly-music branch, outside hourly-sync
  monitored branches. Production remains the verified 09ca07c frontend release.
  Exact configuration and activation checks: weekly-music-service.md.

## 2026-11-03 — Weekly service activation setup

- User selected OpenAI and saved Production secret OpenAI_API_Key. Adapter accepts
  that name without revealing, renaming or re-entering the user’s secret.
- Imported existing public VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY into
  Vercel Production/Preview; this resolves the previously missing server config
  after redeployment.
- Applied and registered 20261102200000 after transactional checks passed and
  test fixtures rolled back. Private cache RLS and service-only RPC grants verified.
- With explicit user approval, saved existing Supabase server key directly as
  Production SUPABASE_SERVICE_ROLE_KEY and WEEKLY_MUSIC_ENABLED=true. No keys in Git.
- Advisor review: zero errors; seven warnings concern older catalog policies and
  password protection, none the new cache/functions. Authenticated live tests and
  exact production revision verification pending below.

### Production rollout verified; provider flow pending

- Makayla 4139bd6cb877d79b56c43e59577677618f0cd988 is Ready on Vercel production
  BEbun21DyeDt9H9Xi6Qb8VbtCSR2. Public HTTP 200 serves index-C6LsVhX-.js and
  index-tZmEaZuA.css, matching the tested build.
- Signed-out discovery returns HTTP 401, replacing the prior setup-incomplete 503.
- Weekly feature flag and provider/cache credentials are configured. Real AI
  generation and repeated-request cache verification remain pending because
  the in-app NewMusiq session still shows sign-in. No working-provider claim yet.

### Provider blocker confirmed in the signed-in live flow

- Published ccb0cfe91d32aaebfa80cda5873241df49ba1265 (safe diagnostics); all sixteen
  tests and production build passed. Vercel production 5aSRiNi7spjgqs6X6DsSYqRAsDCc
  is Ready at that exact Makayla commit.
- Signed-in Texas and California requests reached the weekly cache and returned
  the explicitly labeled heritage fallback. California runtime log:
  provider_http_401 / invalid_api_key. No generated weekly list was saved.
- Supabase/database and deployment setup completed. AI activation remains blocked
  on replacing the rejected OpenAI_API_Key Production secret with a valid API key,
  followed by redeployment and generation/cache-hit checks. No successful-AI claim.

## 2026-11-12 — Shared Google Tag Manager snippet

- Added the user-supplied GTM-TPH39XLP script and dataLayer/gtag initialization
  to the shared index.html head. Existing and future application routes inherit
  it through the common entry point; documented separate-entry-point handling.
- All 18 tests and the Vite production build passed using direct Node commands
  equivalent to the package scripts (npm is unavailable on this machine).
  Built HTML contains the snippet once. Existing large-chunk warning remains.
- Production deployment verification pending after publishing this commit.
  Container tag configuration and analytics event delivery are not verified.

### Google Tag Manager production verification

- Source revision 6beaa9fd4cfb63e59c1675c0a960140ebc5432f3 received Vercel
  success / Deployment has completed for new-music/newmusiq deployment
  GdqbPbfAFzWypHF3Lsbt5Hc5mzy4.
- Public /, /search and /library each returned HTTP 200 and exactly one
  GTM-TPH39XLP snippet. Analytics event delivery was not tested.

## December 3 collaborator release

Adapted MaknCheese04/NewMusiqMLM:Emergent 2e7ddce16788e759b3fc701a20d38f9448e2767b: brand theme, location sidebar, worldwide heritage overview, combined place/music search, navigation, private messages/unread counts, and moderated comment replies. Existing NewMusiq Supabase identities, billing/prices, canonical artists, night-Earth rendering and explicit place confirmation remain authoritative. The raw Clerk/MongoDB server and replacement flat globe were intentionally not imported. Existing weekly cache/lease/source-validation and failure fallback are preserved instead of in-process Python background tasks, which cannot be copied into Vercel's serverless lifecycle. Rocketeers uses an installed font if present and otherwise the existing fallback; no font file was supplied upstream. Other members use initials in messages; their private profile-photo storage is not made public.

Applied additive migration 20261203160000_experience_messages. Only membership/session-checked RPCs access messages; no direct table privileges, email exposure, account deletion, role changes or billing changes. Reply relationships derive from approved parent records on the server, and replies remain pending until moderated. SQL transaction tests cover sender/recipient access, outsider isolation, membership rejection, unread/read changes and reply moderation/ownership; every fixture rolled back.

Validation: 19 account/discovery/weekly tests and Vite build pass using direct Node equivalents of npm scripts (npm unavailable). Local browser preview timed out despite a ready Vite server; this is not authenticated browser verification. Production revision/Ready state and public interface verification pending publication.

### December 3 production verification

- Source 90891f1b90a496dceffceb4a5c0023404d3379b4 is Ready / Production / Current in Vercel new-music/newmusiq deployment 4j7noE2H5oJgdUD7PVqsh4GMCpqT; GitHub Vercel status also reports Deployment has completed.
- Public https://newmusiq-gamma.vercel.app/ loaded with the existing signed-in complimentary account. Verified the new theme/sidebar, loaded worldwide heritage, original night-Earth image, place/music suggestion dropdown, explicit Texas confirmation and cancellation leaving Worldwide selected, Messages screen and loaded comment-replies empty state. No message was sent to another member.
- Sender/recipient message persistence, outsider isolation, unread/read transitions and moderated reply visibility were verified in rollback SQL transactions, not by sending real browser messages. All fixture accounts were removed by rollback; final check found zero fixtures, message RLS enabled, no authenticated direct table read and no anonymous RPC execution.
- Nineteen tests and production build passed. Full multi-account browser conversation and other-member photos remain unverified; messages deliberately use initials for those private photos. Rocketeers still needs its upstream font file; its fallback is active where not locally installed. Existing account/payment integrations and blocked experience-admin deployment remain unchanged.

## December 3: complete Makayla globe and remaining interface features

The user explicitly requested all Makayla features, including her globe changes. This supersedes the prior night-Earth/confirmation preference. Imported EarthGlobe and earthMaps from upstream 2e7ddce: continent palette, navy ocean, unlit flat shading, manual rotation, zoom-dependent boundaries, and removal of the decorative rim/orbits/caption. Globe clicks and place suggestions now select directly and update the location sidebar, matching upstream. The dedicated song-list overlay and depth-aware back navigation also match upstream, with NewMusiq's source links/unreviewed AI and heritage labels retained.

Member photos in private messages are connected to existing Supabase profile uploads through a membership/session-checked RPC and private storage read policy. No public bucket, email disclosure or admin-function deployment is added. Font-file absence remains an upstream asset dependency. Supabase accounts, canonical catalog, prices and billing remain authoritative; existing serverless weekly cache/lease/fallback behavior supplies the equivalent feature instead of importing the incompatible Python/MongoDB server. Validation and deployment pending.

Validation for the complete-globe follow-up: all 19 account/discovery/weekly tests and Vite production build pass via direct Node equivalents (npm unavailable). Applied 20261203165000_experience_member_avatars. Both rollback SQL suites pass, including message isolation/read state, reply moderation, member avatar flags, chosen-avatar reads, and rejection of private audio, forged paths, anonymous and canceled-member access. Browser and exact production revision verification pending publishing.

### Complete globe release verified live

Source 63c72639a25f7451d19548a37dc48add4de24e80 is Ready / Production / Current on Vercel deployment GC39DcpgjJ88hUyPKBZsGSjLnDds, also confirmed by its successful GitHub deployment status. Signed-in public https://newmusiq-gamma.vercel.app/ renders Makayla's multicolored land/navy-ocean globe with flat shading and no night-Earth/orbits/caption. Live checks covered manual drag rotation, zoom and fit controls, direct New York place selection updating the sidebar without confirmation, Back to worldwide, the separate Songs-only overlay, and closing the overlay. New York's weekly music request was still loading during this check; this does not add a new provider-generation success claim. Member avatars/private-file isolation and existing conversations/replies passed the rollback SQL suites; no real member message was sent. Nineteen automated tests and production build pass. No Rocketeers font file is present upstream, so its fallback remains.
