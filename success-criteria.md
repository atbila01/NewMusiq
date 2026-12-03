# A1 · Global Music Research & Catalog Editor — proposed success criteria

Status: Draft for CEO review, updated December 3, 2026. These are design targets, not measured results. Numerical thresholds below are proposed and need approval before pilot acceptance. No agent or schedule is activated.

## Confirmed purpose and rules

- Support New Musiq's information-first discovery launch through sourced music information organized by continent, country, city and artist hometown/place of origin.
- Research selected places weekly and on demand. Check daily for first releases by new artists and new releases by established artists.
- Prepare place summaries, origin-based artist lists, artist pages, new-artist pages, albums, songs, genres, source links and available official sample/listening links.
- Research and draft independently; require human approval of each exact batch revision before publication. Escalate disputed origins, new paid sources and budget increases.
- Recommendations use only that listener's discovery, likes and exploration history on New Musiq. Public factual rankings require cited metrics; editorial or popularity-based recommendations cannot substitute for personal discovery and preference history.
- Recommendations may come from any location; rank primarily by genre and sound similarity to the user's own on-site discoveries and likes. Offer a separate related-place recommendation tied to those liked/discovered songs. Geography must not exclude a stronger similarity match merely because it is elsewhere.
- Refresh local listening charts daily and with weekly place reports. Before place selection, offer Daily top 5 and Weekly top 10 tabs for each category: artists, genres, albums and songs; include sources and available samples. Preserve the separate explicit place confirmation.
- Public charts measure listening in a place, distinct from an artist's hometown/origin. Sources, counting rules, category aggregation and day/week boundaries still need approval.
- After explicit place selection, retain the same Daily/Weekly chart tabs and offer deeper artists, genres, albums and songs sections, explaining trends and who/what originates in the place.
- Add a New artists tab with day/week/month/year filters restricted to artists originating in that place. The qualifying new-artist event and period boundaries remain to be defined.
- Provide an origin-based artist directory with pictures and links to personal pages, and relevant pictures/artwork in each section. Track coverage, image sources and reuse permissions; do not claim an exhaustive directory from a partial catalog.
- Each artist's song pages should include lyrics. Retrieve the correct song/version from an authorized source, with attribution and display permission; explicitly mark lyrics unavailable when coverage or rights are missing. Do not generate substitute lyrics. Catalog-wide lyrics coverage is a goal, not an established capability.
- New artists tabs are origin-based: only qualifying new artists from the selected place appear there. A local new artist trending elsewhere can display those separately sourced trending locations and appear in other places' general charts, without becoming an artist originating there.
- Initial coverage: North America, South America, South Korea, North Korea and the United Kingdom. Interpret “south north america” as South America and North America; define continent country/territory membership and rollout order before scheduling.
- Expand beyond the initial scope only after the initial site works as intended and the CEO explicitly requests those additional countries.
- The Search tab finds artists by song, album, location, region, genre and lyrics, linking to artist pages and relevant music/place records. This factual lookup is distinct from personalized recommendations.
- The employee is named A1.
- The preview's actual place name and a bottom-right button labeled "take me here" both explicitly select the previewed place and open its full area page. Switching chart periods alone does not select it.
- Add the supplied Music History Globetrotting Project timeline and Institute for Composer Diversity as candidate research references; verify access, claim-level evidence and permitted use before connecting them.
- Review all records in the initial 10-artist batch.

## November 29 confirmed decisions — supersede conflicting earlier wording

- Measure evaluation outcomes before human approval. Measurement is not approval; threshold values remain proposed until agreed.
- Check three times daily at 03:00, 12:00 and 20:00 America/New_York, including daylight-saving changes. These are proposed implementation schedules, not activated jobs. Weekly report assembly timing remains to be chosen.
- Publish separate Most listened and Fastest growing charts, mainly using external listening data. Show metric, source, place, reporting period, freshness and coverage. Use samples only where access permits; the information-only interpretation is an external preview/listening link.
- New artists belong to their evidenced origin place and geographic parents (city, state, country, continent). Include local-origin music charts, distinct from where audiences listen; a local artist can trend elsewhere without changing origin.
- No in-app listening. Show song information, lyrics and links to places to listen. Earlier playback-based personalization assumptions are superseded; clicking out is not proof of listening.
- Catalog discovery may cover any song an artist has created on any platform. Track missing releases/versions and source limits; do not claim completeness without evidence.
- Language entry supports typing and searching/selecting from a language list, with every language worldwide as the coverage goal. Actual lyrics availability and authorized display are checked separately; automatic translation is not implied.
- Add countries beyond the agreed initial scope only at an explicit CEO request; successful tests alone do not expand scope.
- Personalization uses recent likes, discoveries and areas explored on New Musiq, and past liked/found songs chosen by the user. Let users choose their recommendation route/algorithm controls. Present connections in sections, ordering the strongest genre/sound similarities first. No external listening history is assumed.

## Evaluation plan — proposed

Start with one selected place and a target of 10 artists; return fewer with a coverage explanation rather than inventing records. Then evaluate two additional places, including one with non-English names. This small pilot establishes scoped quality, not worldwide completeness.

Maintain a manually checked evaluation set separate from generation examples, including aliases, duplicate names, disputed origins, bands formed in a different place from members' birthplaces, reissues, uncertain first releases, missing samples, empty histories and cross-account access attempts. Verify against sources at evaluation time and save the evidence and review date.

| Check | Proposed threshold / gate | How to measure |
| --- | --- | --- |
| Evidence coverage | 100% of material published claims have a linked source supporting that claim | Reviewer checks identity, origin, release, genre and ranking fields against cited passages; a URL appearing in search alone does not pass |
| Critical correctness | Zero known identity, origin or release-date errors in an approved batch | Review every pilot record; unresolved critical conflicts block the affected record |
| Candidate quality | At least 90% of submitted records need no material correction | Count first-submission records accepted without identity/origin/release/source correction divided by all submitted records; also report unsupported fields and rejected records |
| Structured completeness | 100% of submitted records have required fields or explicit unknown/unavailable states | Validate schema, stable IDs, place scope, source dates and unknown flags; unknowns do not count as researched coverage |
| Duplicates | Zero unresolved duplicate identities or releases in approved batches | Check source IDs, aliases and existing catalog matches; ambiguous matches require review |
| Samples | 100% of supplied sample/listening links open the intended artist/track in the pilot | Test links before review; distinguish listening page from playable preview; mark absent/blocked samples unavailable rather than filling them in |
| Daily freshness | At least 95% of eligible releases found within 24 hours after they appear in monitored approved sources, across a 14-day pilot | Compare with a manually checked source inventory; define eligible places/source update frequency first; report misses and source outages; do not use this to claim all worldwide releases |
| Approval enforcement | All negative tests pass: drafts, rejected batches and stale/edited approvals cannot publish | Test server-side authorization and exact revision/hash binding, repeat requests and concurrent edits |
| Discovery-history recommendations | Every returned recommendation has a reason traceable to that account's recorded on-site discoveries, likes and places explored; all isolation tests pass | Use controlled histories; block external profiles, other listeners' events and popularity fallbacks; empty history returns no automatic personalized list; an explicitly chosen song can seed a request |
| Place preview tabs | All place/period/category combinations in the pilot display the correct approved snapshot | Daily shows up to 5 and Weekly up to 10 per category, retains place on switching, precedes explicit place selection, and shows sources/samples or unavailable states; do not fabricate entries to meet counts |
| Place entry actions | Both the place-name link and bottom-right "take me here" button open the full page for the same previewed place | Check mouse/keyboard navigation, place IDs and selected period; preview tab changes must not enter the place automatically |
| Supplemental source honesty | Every imported claim retains its specific supporting source; unavailable integrations remain labeled | Verify timeline access and both sites' terms/coverage before ingestion; do not substitute historical/composer references for measured charts, release feeds or lyrics rights |
| Selected-place continuity | All tested selected-place Daily/Weekly views use the same approved place/period snapshots as the preview | Verify place confirmation, period/category state and snapshot identity; deeper details must preserve source/geography/period meaning |
| New-artist periods | Every listed artist has supported local origin and a qualifying event date within the selected day/week/month/year window | Test boundary dates, timezone, aliases/reissues, missing dates, wrong origins and empty periods; event definition requires CEO approval |
| Artist directory and pictures | All pilot origin-verified catalog artists appear once in the directory; every displayed image has approved source/reuse metadata or a labeled placeholder | Test pagination/search for omissions/duplicates, link to correct artist page, render missing/broken-image fallbacks, and display catalog coverage limits; do not score partial coverage as globally exhaustive |
| Deeper trends | Every displayed movement/change claim is reproducible from comparable sourced snapshots | Compare metric, provider, geography, period lengths and category identity; missing or incomparable history must show unavailable |
| Lyrics correctness and permissions | Every displayed lyric is matched to the correct song/version and has an authorized source/attribution record | Check pilot song pages for title/artist/version/language matches and permitted display; missing coverage shows unavailable. Report lyrics coverage separately so unavailable lyrics are not counted as complete |
| Origin versus cross-place trends | All tested New artists tabs enforce local origin; every cross-place trend link has independent chart evidence | Test an artist from A trending in B: appears in A's New artists, may appear in B's general chart, does not enter B's New artists solely because of popularity; geographic parent views may include documented child origins |
| Launch coverage | Every pilot job targets the confirmed launch scope and every public place/feature shows accurate availability | Maintain a matrix for origin, charts, releases, images, samples, lyrics and search; verify sources per place, including North Korea; requested coverage never counts as verified coverage |
| Search paths | Proposed: at least 90% of manually labeled queries return the correct artist in the first 5 results, evaluated separately for each of the six search paths | Include song, album, location, region, genre and permitted lyric-fragment queries; international scripts, aliases, ambiguous names, empty results and out-of-coverage queries. Do not average away a failed path; verify lyrics indexing permissions and protected-text handling |
| Expansion gate | All approved initial-release gates pass before new geographic scope is enabled; CEO explicitly approves expansion | Record functional/search, source-quality, history privacy, approval, schedule and cost results; failures or unmeasured gates block an automatic expansion claim |
| Three daily checks | All scheduled 03:00, 12:00 and 20:00 America/New_York jobs have observable outcomes in the pilot | Test timezone/DST transitions, missed-run recovery, source delays and idempotent retries; schedule checks do not guarantee new chart publication every run |
| Information-only experience | No discovery flow requires or presents in-app song playback; external destinations are identified | Verify song/artist/chart pages and link destinations, and explicitly label unavailable samples; do not infer listening from link clicks |
| Recommendation routes | All tested user-selected seeds/routes and automatic sections trace to the correct user's history and approved catalog | Test recent likes, past found songs, discovered music and explored places; verify closest similarity ordering per section, explanations, empty-history seed choice and cross-account isolation |
| Language discovery | Typed language search and searchable language list preserve names/scripts and distinguish missing lyrics | Test representative scripts, aliases, unknown languages, no-result cases and version attribution; report tested/available language coverage without claiming every language has lyrics |
| Chart integrity | 100% of displayed chart entries match the approved source snapshot and aggregation rule | Verify rank, category, listening geography, metric, period/timezone and timestamp; keep artist origin separate; no silent stale-period substitution |
| Chart freshness | Proposed: daily and weekly ingestion occurs within 24 hours of the approved source publishing that period's chart | Measure source-published time against ingestion and approval/publication times separately; show pending review instead of bypassing approval; exact refresh SLA needs source selection |
| Similarity and location relevance | Proposed: at least 8 of 10 pilot suggestions judged relevant by the listener, with every explanation traceable to their on-site history | Evaluate global genre/sound matches separately from related-place suggestions; record listener judgments, no-history behavior and cross-location matches; sound-feature source and weights remain pending |
| Schedule reliability | Every scheduled pilot job has a final success, partial or failed status; repeat execution creates no duplicate records | Simulate retries, provider failure, queue interruption and reruns with the same job ID; a failed job cannot silently advance its coverage cursor |
| Review efficiency | Median review time at most 20 minutes per 10-artist batch | Time full human review; report quality and time together; retain full review if the target is missed |
| Cost control | Every run records usage/cost or labels cost unknown; no new run starts after the approved hard budget is exhausted | CEO must set per-run and monthly caps; enforce reservations/concurrency limits and bounded retries; unknown cost cannot count as a passed budget check |

The 24-hour freshness target applies only to monitored sources after publication to those sources, not the original global release time. If a source updates too slowly, revise the monitored-source target explicitly before acceptance.

## Human acceptance and launch gates

1. CEO approves initial places, source permissions, top-list definitions, new-artist definition, successful-listen definition, review roles, schedules and budget caps.
2. Run the pilot with all records reviewed. Report proposed-threshold results as pass/fail/not measured; never infer a pass from missing data.
3. Correct or exclude failing records and rerun affected checks. Keep first-submission quality scores so corrections do not hide initial error rates.
4. Require server-side publication and privacy gates to pass, independently of average quality scores. Human approval does not waive these gates.
5. CEO approves the exact batch revision; only that revision may publish. Later edits return to review. Any reduced review policy requires a separate decision.
6. Geographic expansion requires an explicit CEO request for additional countries, plus passing relevant checks.
7. Replace the interim regional recommendation service only after the replacement is connected, live-verified and follows the history-only rule. This design does not authorize changing the running service.

## Still to decide

- Weekly report assembly time and chart reporting periods; checks are confirmed at 03:00, 12:00 and 20:00 America/New_York.
- Provider connections, external chart methodology and fastest-growth baseline/formula, source permissions and spending caps.
- Qualifying new-artist event date; evidenced city/state/country/continent origin membership is confirmed.
- Recommendation event definitions, data retention, sound descriptors, route labels and weights; no playback history requirement.
- Language registry, aliases and actual authorized lyrics coverage; all-language support is a goal, not a verified outcome.
- Numerical acceptance thresholds, measured before approval; original pilot targets remain proposed.

## Evidence and present limits

The interview in this chat establishes the purpose, triggers, outputs, approval boundaries and recommendation rule. Existing architecture and reuse opportunities are documented in diagram.html and docs/weekly-music-service.md. Database and Drive connector probes returned unavailable during the design audit. No proposed evaluation has been run, and no operating employee has been built by this design task.

## Design revision

Draft 3 adds worldwide genre/sound similarity, related-place recommendations, daily local listening charts, weekly charts and the pre-selection Daily top 5 / Weekly top 10 category tabs. These are confirmed product requirements; numerical quality/freshness targets remain proposals. The architecture diagram remains a design artifact, not a live feature.

Draft 4 adds the selected-place deep dive, retained chart tabs, New artists day/week/month/year filters, and an illustrated origin directory. Images, first-release qualification and trend comparisons require evidence; their sources and definitions remain open.

Draft 5 adds per-song lyrics as a product requirement, with authorized-source and coverage gates, and explicitly separates local new-artist membership from trending appearances in other places. No lyrics provider connection or complete lyrics coverage is claimed.

Draft 6 confirms initial geographic scope and phased expansion, and adds the six Search entry points. Complete source coverage, including North Korean charts and releases, is unverified. Search evaluation thresholds remain proposed.

Draft 7 (November 19) names the employee A1 and adds the two explicit place-entry actions. Composer Diversity homepage/search/FAQ were reachable during review; no automated integration or reuse permission was verified. The supplied Knight Lab timeline returned HTTP 403, so its entries were not inspected. Both remain candidate integrations.

Draft 8 (November 29) records the CEO's open-question answers: evaluate before approval; three daily New York-time checks; external most-listened and fastest-growing charts; local-origin geography; information-only song discovery; worldwide language/catalog goals; explicit expansion requests; user-controlled, sectioned discovery/likes/place-based recommendations. These supersede prior requirements for in-app playback history. No scheduler, provider or feature was activated.

## A2 — Sound & Song Identifier (Draft 9, December 3)

### Confirmed product direction

- A2 identifies recorded music, singing and environmental sounds from the user's surroundings.
- Offer tap-to-identify and an explicitly started continuous listening option with visible state and stop/pause controls. Background/locked-device support is not yet verified.
- Document all sound events/identification attempts in private history, including unknown and uncertain results. Store song references in a private Identified library, where users can choose keep/remove. Recognition is not proof of a complete listen or an explicit like.
- A2 links recognized music to A1's sourced artist/song/lyrics/external listening pages. Candidate matches remain uncertain until confirmed; A2 does not publish catalog records.
- The CEO requests research retention even after library removal. This is a requested policy, not implemented consent or a defined retention period. Separate library removal, history removal and underlying research-data deletion, with honest user-facing descriptions.
- Do not assume a saved song reference includes a copy of the copyrighted song or the entire raw microphone capture. The CEO now requests retention of raw recordings plus melody/rhythm features. The requested duration is indefinite: users may keep files as long as they want, and research copies remain after library removal. Research consent, withdrawal, account deletion and actual erasure workflows remain undecided.

### Proposed gates — measure before approval

| Check | Proposed gate | Measurement |
| --- | --- | --- |
| Capture controls | All permission, start, pause, stop and interruption scenarios pass | No capture before authorization; stop prevents new capture and dispatch, with in-flight work handled and disclosed; indicator reflects actual session state |
| Recognition quality | Accuracy/false-positive, latency and cost targets set after a measured benchmark | Evaluate recorded songs, singing, environmental events, unknowns, silence, noise and overlaps separately; retain unknown state rather than force a match |
| Private history/library | All account-isolation and keep/remove tests pass | Every sound event has provenance/status; duplicate segments do not flood history; candidate song records never masquerade as confirmed matches |
| Research retention | No rollout until retained data types, purpose, consent, duration, access and deletion meanings are defined | Confirm library removal messaging accurately describes retained research records; test lifecycle actions and expiry against the chosen policy |
| A1 handoff | All tested recognition links reference the correct song/version or an explicit unavailable/candidate state | Verify artist/song/source IDs; no automatic catalog publication; ambient detections do not silently become explicit preferences |
| Platform truthfulness | Continuous/background operation advertised only on tested supported platforms | Test tab/background/lock, microphone interruption, battery/network bounds and session termination; show unsupported conditions explicitly |

### Decisions pending

1. Raw recordings plus melody/rhythm features are retained without automatic expiry as requested; define research consent/withdrawal and the separately handled account-deletion/erasure workflow.
2. Is research participation optional, and what happens on history deletion or account deletion?
3. Supported platforms, continuous-session duration and limits; selected recognition providers and budgets.
4. Measured benchmark thresholds and when an uncertain match needs user confirmation. Identification history may inform recommendations only under an explicit preference rule, distinct from likes.

Existing source evidence: SearchScreen.jsx has microphone/MediaRecorder capture; api/discovery.js returns 503 for /search/hum. A2 recognition, continuous capture, research storage and retention enforcement are not built or live-verified.

## A2 revision — Draft 10, December 3

- Users can browse their own history and choose any sound or song as a seed for exploring similar sounds and music. Similarity may use extracted melody/rhythm and available sound/genre features, with clear explanations and uncertain results labeled.
- Retain captured raw recordings plus extracted melodies/rhythms and identification metadata. Extraction quality and provider availability remain unverified. Define captured segment limits. Draft 11 below supersedes the previously pending retention duration; actual erasure and account-deletion semantics remain open.
- Other accounts' histories remain inaccessible without explicit permission from the history owner. Proposed grant controls: selected recipient/items, duration, raw-audio inclusion and revocation. Confirm details before implementation.
- Enforce account ownership or a valid owner-issued permission on history, raw audio, feature retrieval and similarity search. Private research data is never public search material.

### Additional proposed acceptance gates

| Check | Gate | Measurement |
| --- | --- | --- |
| History-seeded exploration | Every tested own-history item can initiate similarity discovery, with uncertainty/no-result states | Cover identified songs, singing, rhythms, environmental and unknown sounds; distinguish exact recognition from similarity and document feature availability |
| Melody/rhythm features | Every stored feature has recording provenance, extractor/version and availability status | Benchmark similarity/extraction separately for singing, percussion, mixed/noisy audio; do not invent usable melody for non-tonal sounds |
| Permission-based history sharing | All unauthorized, tampered, expired and revoked-access tests pass | Test API reads, audio URLs, feature retrieval, search results and cached results; owner permission must cover the requested item/data type |
| Retained raw recordings | Stored raw clips and derived features follow the chosen consent/retention policy and account isolation | Verify capture boundaries, research access audits, expiry and user-facing keep/remove/delete semantics; policy must be settled before deployment |

Raw recording storage, melody/rhythm extraction, permission-based sharing and history-similarity services remain proposed components, not activated features.

## A2 retention decision — Draft 11, December 3

Confirmed requested product policy:

- Users may keep their recordings for as long as they choose.
- Removing a recording from the user-facing library retains a research copy in database-backed storage, including raw audio and derived melody/rhythm features, with no automatic expiry requested.
- Ordinary library removal is not permanent erasure. Proposed label: "Remove from my library," with clear notice that research copies remain. Disclose this before capture and again at removal.
- Research copies remain private, access-controlled and excluded from other users' access, public retrieval and user-to-user sharing by default. Do not treat research retention as permission to expose a removed item to other users.

Additional acceptance gates: verify user-facing removal hides the library item while the restricted research copy remains; verify ordinary users cannot retrieve it through research paths; verify notice and action labels do not falsely promise erasure. Log the transition without exposing audio or private content in logs.

Remaining implementation decisions: research consent and withdrawal, history visibility after removal, account deletion, genuine data-erasure requests, storage budgets and research access roles. No blanket claim about permissible indefinite retention is made, and no live recordings or retention settings were changed.

## A2 music eligibility, consent and account deletion — Draft 12, December 3

This decision supersedes earlier blanket retention of all captured audio. Previous revisions remain historical context.

### Confirmed requirements

- Persist audio only if it is a song, singing, a musical sound, or a sound related to a song, melody or rhythm, including a sound with musical/sample potential. Define an evidence-based eligibility threshold before building; suitability is not a rights determination.
- Users consent to the microphone feature before capture or upload, and separately grant device permission. Explain continuous mode, eligible-audio storage, post-removal/account-deletion retention and proposed future uses before consent. Stop/pause remains available.
- Account deletion is offered in Account settings, with explicit confirmation. The requested product policy keeps eligible recorded sounds after account deletion for future sounds/samples. Confirmation must say this clearly rather than imply deletion of all retained data.
- A future app version may let people use collected sounds to create songs and samples. This is a future scope item, not an activated feature or permission to expose all research recordings.
- Keep retained raw recordings private. Obtain/verify the appropriate reuse permissions before any future sharing, sampling or publication. Microphone permission, storage consent, account deletion confirmation and user history-sharing grants are distinct from music-reuse permissions.

### Proposed enforcement and evaluation

| Check | Gate | Measurement |
| --- | --- | --- |
| Music relevance before storage | All rejected/inconclusive segments remain unpersisted as raw audio | Benchmark songs, singing, percussion, tonal/rhythmic environmental sounds, arbitrary noise, silence and conversation; minimal history may show a skipped event without audio. Approve thresholds after measurement |
| Mic consent | Capture/upload never begins before feature consent and device permission | Test tap and continuous modes, denied/revoked permission, stop/pause and changed policy; do not silently restart capture |
| Account deletion | Account-section confirmation states eligible audio retention and revokes account access/sharing | Verify no misleading all-data-deleted claim; test stale sessions/grants and former-user access to retained records. Actual implementation remains subject to the existing deployment restriction on experience-admin |
| Future sample use | No retained recording enters creator tools or another user's access without a separate valid rights/permission decision | Include recognized commercial songs, singing, third-party voices and original rhythmic recordings; uncertain permission blocks reuse, even if musical relevance passes |

### Still unresolved

- Eligibility definitions and measured false-positive thresholds; whether/review how uncertain musically useful sounds qualify without retaining raw audio indefinitely for review.
- Research consent withdrawal and genuine data-erasure workflows; retained identity/metadata treatment after account deletion.
- Future sampling permissions, attribution, eligible creators and commercial-use rules. These are separate from indefinite storage requests.
- Storage budgets, capture segment bounds, provider coverage and security verification.

No microphone collection, account deletion function, retained-audio store or future sample-creation feature was deployed by this design revision.

## Playlists, ratings and samples — Draft 13, December 3

### Confirmed requirements and interpretation

- Users can create playlists of song references with metadata and external listening links, without in-app actual-song playback.
- Songs have 1–5 star ratings; ratings of 3 or higher qualify for automatic playlists. Confirmed: three separate 3-, 4- and 5-star playlists, using exact-rating membership. Songs rated 1–2 enter none of these automatic lists. Keep manually curated playlist membership independent of automatic rating lists.
- Eligible saved sound files may be downloaded and sent/shared with other users through item-specific permission. This does not grant access to an entire private history or promise downloading full songs from external platforms.
- A dedicated Samples page lets users explicitly share samples or list them for sale. Song/sample creation tools remain future scope; marketplace release phase, sample previews, pricing, licenses and payments remain to be defined.
- Requested policy: consent to retaining eligible audio also grants sampling permission. Record that grant explicitly and define whether it covers app use, other users, distribution and sale. Verify underlying source permissions for captured third-party material; do not assume a user can grant every right in a recorded song.
- Public listing is opt-in per item, with a source/permission check and moderation. The research archive remains private, including after library/account removal. A retained recording does not automatically become a public or sellable sample.

### Proposed acceptance gates

| Check | Gate | Measurement |
| --- | --- | --- |
| Ratings and automatic playlists | Each tested 3–5 rating produces correct nonduplicate membership under the approved grouping rule | Test 1–5, changed/removed ratings, repeated requests and manual playlists; no full-song playback control |
| Private file transfer | All download/share access requires ownership or an appropriate scoped grant | Test guessed IDs, cross-account access, expired/revoked links, raw research-store isolation and sender-selected items |
| Sample publication | Only explicitly submitted and permission-verified listings become visible | Test uncertain/third-party captured songs, missing consent versions, rejected listings, duplicates and moderation decisions |
| Sales integrity | No sale until price, permitted buyer use, payment flow and seller eligibility are defined and tested | Test purchase outcomes and access enforcement without assuming unlimited resale or ownership transfer |
| Sampling-consent honesty | Every reusable recording has an explicit grant with documented scope plus source-rights evidence | Separate app retention/sampling, peer sharing, public listing and sale; block actions beyond verified scope |

Draft 13 supersedes earlier blanket statements that retention cannot include a sampling grant: the CEO requests such a grant. It does not remove third-party source verification, item-specific publication choices or the need to define buyer permissions. No playlist, download, sharing or sample-sale features were deployed by this design update.

## Confirmed rating grouping — Draft 14, December 3

The CEO confirmed three separate automatic playlists: 3 stars, 4 stars and 5 stars. A rating change updates exact-rating membership without duplicates; a change below 3 removes automatic membership. Manually curated playlists remain independent. Verify transitions 3→4→5→2 and repeated submissions. This supersedes Draft 13's pending grouping question. No operating feature was activated.
