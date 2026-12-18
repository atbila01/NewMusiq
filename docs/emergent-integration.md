# Emergent interface integration

## Confirmed decision (2026-10-30)

Use Emergent's interface and revolving globe, with the Earth-at-night texture from
the current NewMusiq site. Keep existing NewMusiq Supabase accounts and the existing
NewMusiq payment backend. This supersedes the earlier plan to preserve the flat
Leaflet map interface unchanged.

Branch: `codex/emergent-integration`, based on Makayla.
Source interface: Emergent `6d2aecb`.
Emergent production reference: https://plug-fax-clone.emergent.host.
Supabase project: `dcoivxvmgoggevpqurcc`.

## Implemented locally

- Emergent account, explore, search, library, studio, upload, preferences, support,
  and moderation screens, routed through the existing NewMusiq AuthProvider.
- Existing Supabase sign-in, registration, recovery and current-account profile
  updates; no Clerk credentials or sessions are substituted for NewMusiq users.
- Existing NewMusiq billing function and billing_accounts determine checkout and
  entitlement. Prices and trials come from the existing shared billing plans.
- Revolving globe uses the existing NASA night-Earth image, rather than the gold
  generated land texture. Map selection requires confirmation; reduced-motion
  preferences disable automatic rotation.
- New account-owned likes, playlists, place history, feedback, comments, release
  metadata and private media use Supabase. Existing database playlists and songs
  remain readable in the combined library. Existing artist verification remains
  available from Studio.
- Uploaded playback and existing Supabase song playback use actual stored audio;
  the imported simulated demo player is no longer shown as a real recording.
- Authenticated discovery API provides video search, regional heritage panels and
  geographic lookup. Account access tokens are not forwarded to Emergent.
- AI lyric identification has an explicit configuration check; it requires the
  server's OPENAI_API_KEY. Voice identification, automatic lyric alignment and
  weekly AI rankings are not implemented in the replacement backend yet. Regional
  heritage selections are labeled as heritage, not live or AI-generated charts.

## Applied to Supabase

Migration `20261030034010_emergent_experience` was applied through the signed-in
SQL editor, then registered in schema_migrations. It adds experience_records and
experience-media, private aggregation functions and explicit grants/RLS.

Verification:
- An authenticated member could insert and edit their own transactional test
  playlist; changing moderation status was rejected. The test was rolled back.
- Final introspection: RLS enabled=true; anon table SELECT=false; authenticated
  INSERT status=false; authenticated UPDATE kind=false.
- Admin decisions check the current stored app role and active session, not
  user-editable metadata or a deleted account's surviving access token.
- Existing account and billing tables were not migrated or replaced.

## Verification

- Production frontend build passed with code splitting.
- Seven account-entitlement and discovery tests passed.
- Local visual preview confirmed the night-Earth globe renders and rotates;
  searching Texas displayed the explicit confirmation dialog.
- Authenticated end-to-end account, checkout, uploads and moderation have not been
  live-verified. No payment was initiated.

## Deployment approval required

The exact source for the proposed experience-admin function is
`supabase/functions/experience-admin/index.ts`. It implements server-verified
administrator user listing/role updates, and user-confirmed self-deletion with
subscription cancellation and private-media removal.

Automatic approval review rejected deploying this production Edge Function
because permanent deletion, subscription cancellation and admin-role management
require explicit approval for that specific deployment. Its prepared source is
loaded in the Supabase editor, but the function has NOT been deployed. Do not
bypass that rejection through another deployment method.

The core interface was deployed through Makayla at 58c3033 on 2026-10-30 and
verified Ready with a public HTTP 200. The full feature migration remains incomplete:
provider integrations, the sensitive account function and authenticated end-to-end
verification still need completion. See deployment-change-log.md for evidence.

## MCP setup

The project's Supabase MCP URL is registered in Codex. Two login attempts failed
with OAuth metadata-discovery response-decoding errors; configuration does not
prove authenticated tool availability. The SQL editor was used as the authorized
fallback.

## Complimentary administrators (2026-10-30)

The user explicitly approved complimentary membership and exclusive site administrator
access for aliyahbilal236@gmail.com and murphmaklane@gmail.com. Both existing email
identities were confirmed in Supabase before applying migration 20261030123016.
A private allowlist binds the grants to those existing user IDs and verified email
addresses. Every privileged check requires a current database session. Client
metadata, stale JWT roles and profile fields cannot grant this access.

The experience_access RPC supplies membership and role to the UI. Settings offers
Admin only to these administrators; paid membership prompts are removed for their
accounts. Comment/audio policies honor complimentary access. Publishing still
requires verified artist ownership. Billing records and paid subscriptions are
unchanged; existing subscribers must cancel separately if desired.

General role changes are disabled. The prepared experience-admin function also
rejects role changes and uses the authoritative role RPC, but remains UNDEPLOYED
under its existing approval restriction. Account deletion, cancellation and People
management are not enabled by this change. Existing AI limitations still apply.

## Administrator artist review and publication (2026-10-30)

Settings > Admin > Artists now has an ownership-evidence review queue for the two
approved administrators. Identity must already be verified by the existing ID
provider. Approval grants artist-page ownership and creates the public catalog
artist when needed; existing artists retain their catalog identity. Rejection
publishes nothing. Each decision records reviewer ID, time and note. An admin's
own claim requires review by the other admin. Repeated reviews and duplicate new
artist names are rejected rather than creating duplicate pages.

The narrow database review API replaces the older artist_reviewer flag and
service-role review path. Evidence is restricted to the applicant and the two
current administrators. Artist search results and /artists/:artistId pages show
published catalog artists. This does not automatically publish their music or
bypass identity/ownership requirements. It does not deploy experience-admin or
change billing, accounts, map texture or place confirmation.

Transactional database checks are saved in tests/sql/artist-review.sql. Run in the
SQL editor; they roll back every fixture and decision. Release verification is
recorded in deployment-change-log.md.

## Emergent source review (2026-11-02)

Reviewed MaknCheese04/NewMusiqMLM:Emergent bdb7fb60d180f54ef5ff99569e09dffff5e814d2
against the previous reviewed tree fdb0d28, including its rewritten history.
Ported Fraunces wordmark styling/font import and closer account-form spacing for
sign-in and registration. The weekly AI backend MAX_SHARED=1 change remains
pending because that provider/backend is not connected to the current site.
Archived Figma assets and generated metadata do not replace the current app.
The sync heartbeat is now hourly, superseding daily monitoring.

## Temporary weekly service requested (2026-11-02)

The user requested connecting weekly recommendations until a replacement AI
agent is ready. An OpenAI-backed adapter, private Supabase weekly cache, source
links, unreviewed AI labels and failure fallback are prepared locally. This
supersedes the earlier decision to leave implementation out of scope, but does
not establish live availability. Provider credentials and server configuration
are missing; the migration has not been applied. See weekly-music-service.md
for exact connection fields, limits and release checks. Existing canonical
artist/song records, billing and the experience-admin restriction are unchanged.

### Weekly activation setup (2026-11-03)

Applied and registered migration 20261102200000 after a rollback-only dry run and
cache/security checks passed. Configured existing public Supabase settings,
user-supplied OpenAI secret, explicitly approved Supabase server secret and weekly
activation flag in Vercel. Sixteen tests and production build passed. Production
deployment and authenticated generation/cache verification remain pending;
configuration alone does not establish a working live provider.

### Temporary weekly service follow-up (2026-11-04)

The server connection and private cache are deployed, with source citations and
unreviewed AI labels. Ready Production 3b52bfa withholds early unsuitable trial
lists and improves regional research. The corrected API key works, but OpenAI
now returns credit_balance_exhausted. Revised-model live generation and cache-hit
verification remain pending funding. Heritage fallback remains available.

### Funded weekly verification passed (2026-11-05)

The funding blocker above is superseded. Production 6eda41f was Ready/Current.
Signed-in New York (eight picks) and Louisiana (ten picks) generated sourced,
explicitly unreviewed weekly selections. A full reload and repeat New York visit
reused the same saved timestamp without increasing its generation attempt count.
This verifies the temporary generation/cache path, not canonical chart accuracy.
The temporary service stays enabled pending a connected, verified replacement.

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

### December 18 panel update

Adapted collaborator cddd091 into Makayla with account, payment, admin review, member photos, globe and weekly service adapters preserved. Settings contains the role-gated admin panel. The song view uses private song_ratings, song-specific comment payloads and external music searches. Artist lists use current selections, heritage and available releases. No imported MongoDB service, aggregate ratings, voice identification or new preview and artwork providers. Fonts and branding returned HTTP 200. All 19 Node tests and Vite build passed using direct equivalents because npm was unavailable. Rating roundtrip checked with a mock database only. Live verification pending.
