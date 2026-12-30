# Harbaugh Forms — Project Status

## December 30, 2026 — Contact memo shortcuts and follow-up flags released

Lee reported that Save appeared to require another person on a Contact. The released draft already included the originating ID, but the picker could remove it and prompted for another contact. The exact reported sequence is unconfirmed. The new editor names the current Contact immediately and keeps that person attached when other people are added or removed. Add memo on the Contacts list opens the same editor in a dialog and preserves the search. A tinted row and a labeled flag mark Contacts with open follow-ups.

With Lee’s approval, PR #95 merged at `fc850c81a523ac3811d38de75fb122325419accd`. All ten changed files matched the approved revision `0ebdcab`. Production now serves `dpl_BBnS17rupE6kuSWDhNXneXTar1Vo` on forms.harbaughrealestate.com and harbaugh-forms.vercel.app. The previous deployment was `dpl_FwqqXRaqpMocuo4TeVtijrU9Jifo`. No migration or production data changes were needed.

Signed-in Preview testing at `d717e6c` verified both entry points with memo text alone, optional participants, search retention, a 390 px layout and one badge per Contact. Overlapping follow-ups marked two Contacts, then one, then none as memos were cleared or deleted. Three disposable memos and their links were removed from development. A focused database rollback check confirmed the same counts. The extended SQL test did not return a result. The final one-line change clears an earlier save notice on returning to Contacts. TypeScript, targeted lint and all 166 tests passed again. Signed-in checks preceded that last change.

The production Supabase URL was verified. The isolated production build displayed login and password recovery. Both live domains redirected signed-out Contacts requests to login, as did Follow-ups on the custom domain. No browser errors or error/fatal runtime entries appeared at the release check.

## December 29, 2026 — Private contact memos (released, item 11)

Lee confirmed the Packet and editor release looks good in production. With Lee’s approval, PR #93 merged at `ce24612942ea96d9f140be29f6704f6b151b6144`. All 16 changed files matched the tested Preview commit `ceb4403`. After the production migration and isolated browser checks, Vercel promoted `dpl_FwqqXRaqpMocuo4TeVtijrU9Jifo` without a rebuild. Both forms.harbaughrealestate.com and harbaugh-forms.vercel.app resolved to that deployment. The previous live build was `dpl_2ogA4AciV4Jf1CU2awpbPbSdw6QX`.

Contacts → View opens the dated memo history. One entry may appear on several Contacts and one optional Packet. Select **Private memos for this packet** on Packet details to view or add entries. Contacts → Follow-ups shows the author's flagged entries, one per memo. Clearing the flag keeps the history. Existing Contact Notes are unchanged.

Development migration `20261229223347_private_contact_memos.sql` applied. The rollback script in `supabase/tests/private_contact_memos.sql` verified that another administrator with access to the same Contact and Packet could neither read nor edit the memo or its associations. It also checked atomic saves, stale updates, follow-up flags and soft deletion. No fixture memos or links remain. The development security advisor returned no memo-related findings.

Local TypeScript and targeted ESLint checks passed. All 163 targeted tests passed using the local TypeScript loader, including six memo tests and the updated Packet RPC test fixture. Signed-in Preview checks covered a shared showing edited from a second Contact, its Packet history, a standalone note, date ordering, flagging and clearing, cancellation, deletion and phone-width layout. Both disposable memos and their links were removed from development.

Production used the expected Supabase URL. The six row-level policies, column grants and function bodies matched development. The production security advisor reported no memo-related findings. The isolated build displayed login and password recovery. Both live domains redirected signed-out Follow-ups requests to login. Browser and runtime checks found no errors. Counts and full-row fingerprints were unchanged for 31 Contacts, 20 Packets and 64 Packet Forms. Signed-in memo testing was confined to Preview.

## December 29, 2026 — Packet restoration and editor controls released

With Lee's approval, PR #91 merged at `7f3e93c8d319730c587ee58ec4a9c3b3806b3c70`. All 20 changed files matched the tested Preview revision. Production Supabase recorded the Packet restoration migration before the app release. See decisions.md for migration versions. The existing Ready production build `dpl_2ogA4AciV4Jf1CU2awpbPbSdw6QX` was promoted without rebuilding. Both forms.harbaughrealestate.com and harbaugh-forms.vercel.app resolved to it. The previous deployment was `dpl_8gcTS15CovoME2J5poHwgiy95wbd`.

The production Supabase URL was checked. The isolated login and password recovery pages worked, and both live domains reached the login page without browser errors. No error or fatal runtime entries appeared at the post-release check. Production checks showed unchanged counts and status/timestamp fingerprints for 20 Packets and 64 Packet Forms, including nine older deleted Packets. Signed-in testing ran on Preview only. Refresh pre-release tabs before using Delete or Restore.

Preview verification included disposable Packet deletion and automatic restoration, explicit legacy selection, top and bottom saves, cancellation, required-field validation, independent profile resets, repeated Edit scrolling and phone-width checks. Test records were removed. A transient Property click during load opened a delete confirmation, which was dismissed without changes. Keyboard and subsequent pointer checks passed. Field and buyer representation editors were not individually browser-tested.

## December 28, 2026 — Development checks

Development only — applied `20261228171528_packet_restore_snapshot.sql`. Authenticated rollback checks in `supabase/tests/packet_restore_snapshot.sql` passed, including mixed statuses, empty snapshots, duplicate deletion, legacy selection and rollback on cross-packet input. Verified no fixture rows remained. TypeScript passed. ESLint reported one existing dependency warning in field-form.tsx. All 99 targeted tests passed (UI, packet-form, signing manager), using a local TypeScript loader because the sandbox could not start tsx.

**Production release verified — 2026-11-11 (Signing identity hotfix PR #89).** PR #89 merged into `main` as `a07be566097b6219f90bc424ca018ffc1b672796`. With Lee's explicit approval, the existing production-targeted Vercel deployment `dpl_8gcTS15CovoME2J5poHwgiy95wbd` (unique URL: https://harbaugh-forms-qp12m2gvf-lee-harbaugh-s-projects.vercel.app) was promoted without rebuilding. Vercel alias lookups confirmed both `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` point to this exact deployment. The Production `NEXT_PUBLIC_SUPABASE_URL` setting was manually checked against `eetonalyyyssvkyfdoxh` before promotion. Preview Draft UI and reopen testing verified full Agent Profile name/email; Lee subsequently confirmed the signing identity issue is fixed in production. Automated regression coverage: 372/372 relevant tests and browser QA passed before merge. No database migration or retroactive update to active/completed signings. Prior release: `dpl_HZZC7zD5R89p7VqLnzUjEbG25jps`. **Release follow-up:** independently reconfirm `Auto-assign Custom Production Domains` remains disabled following promotion; this setting was reported disabled before promotion but was not independently rechecked afterward. Earlier PR #89 entries below are historical snapshots, not the current release state.

**PR #89 Preview validation finding — 2026-11-10 (production unchanged).** The reported failed Draft `56e3e9af-d961-4478-a913-76e6c6d3de8e` was created in Preview `harbaugh-forms-aj41ul33c-lee-harbaugh-s-projects.vercel.app`, deployed from `main` commit `35f14458a31ee7627ddb487b2a83cad414a7fadb`, not PR #89 head `f4d3f65b8d3b46bd430a9e4e3db10a1ac72188ca`. Development Supabase `ewxsxwzezhkeawnjvigx` confirms its linked User participant persisted the login preferred name `Lee` and login email. The acting user's ACTIVE Agent Profile has complete legal name `Kenneth Lee Harbaugh` and a distinct configured email. The `main` insertion and Draft sync paths still read `profiles`/Auth; the PR path reads `user_agent_settings`. The UI calls the server include action and renders its returned name, so this was both an immediate display and persistence failure on the wrong build. The 372 server-focused tests did not exercise that deployed build or the actual browser include/Draft reopen path. The existing full-browser QA fixture was updated to use distinct login and Agent Profile identities and to assert immediate display, persisted participant, Draft reopen, login-profile independence, Agent Profile sync, and broker independence. A local production-mode build and the complete Prepare Documents browser QA passed, including the actual include-and-reopen workflow and disposable development-database assertions. The targeted suites passed 220/220 Draft prep, 55/55 Stage 4, 46/46 completion delivery, 30/30 Stage 6, and 21/21 agent identity; TypeScript, changed-file ESLint and diff check passed. A fresh PR-head Preview and manual check remain. Do not merge or promote until a fresh PR-head Preview is tested manually with the corrected identity. No production configuration or data was changed.

**Emergency Signing identity patch — 2026-11-10 (PR #89 Preview only; not merged or promoted).** "Include me as a signer" previously inserted the acting user's `profiles` display name and Auth email, and Draft identity sync read those same sources again before activation. This differed from the full legal name and email in that user's Agent Profile (`user_agent_settings`). The server now reads the acting user's own ACTIVE Agent Profile by authenticated user ID for insertion and later Draft sync. It uses the complete legal first, middle and last name and configured profile email; a missing or incomplete profile disables inclusion and blocks activation of an existing linked Draft participant with a clear Agent Profile error. Contact, broker and manual participants are unchanged. Activation still freezes the corrected participant name/email into the package revision; invitation, ceremony, completion delivery and audit consumers use participant or frozen revision values. No schema or RLS change, no historical rewrite. Files: `lib/signing/draft-participants.ts`, `draft-participant-sync.ts`, `activation.ts`, `draft-identity-sync.test.ts`. Checks: Draft prep 220/220, Stage 4 55/55, completion delivery 46/46, Stage 6 30/30, agent identity 21/21, `tsc --noEmit`, changed-file ESLint, `git diff --check`. Existing active signings retain their frozen identity; Draft signings with linked users will sync on next authorized Draft load and at activation. A unique-URL Vercel validation with two real agent accounts, invitation and completion should precede manual promotion; verify automatic production-domain assignment is disabled, including after any rollback and promotion. No production deployment or promotion was performed.

**Hotfix release preparation — 2026-11-10 (not merged or promoted).** Branch `codex/hotfix-signing-agent-profile` was created from current `origin/main`; commit `08664552b798b8354a7060b52ffc13aa754ec29b` contains exactly the four signing files above and this status file plus `decisions.md`. PR [#89](https://github.com/leeharbaugh/harbaugh-forms/pull/89) is open against `main`. GitHub reported Vercel status **success**, Vercel Preview Comments **success**, and a successful Preview deployment at [its unique URL](https://harbaugh-forms-km7l12f5b-lee-harbaugh-s-projects.vercel.app). The URL redirects to Vercel SSO for unauthenticated requests; no signing flow was exercised there. The documented Preview-scoped Supabase target is development `harbaugh-forms-dev` (`ewxsxwzezhkeawnjvigx`), but this deployment's effective variables could not be independently read: Vercel project inspection returned `403 forbidden`, “Not authorized: Trying to access resource under scope \"lee-harbaugh-s-projects\". You must re-authenticate to this scope or use a token with access to this scope.” No team access or deployment configuration was changed. Before manual validation, restore authorized Vercel team access and verify the Preview variables target development, then test two agents through invitation and completion. No production custom domain was connected; no merge or promotion was performed.

**Release update 2026-11-01 Chicago (2026-11-02 04:11 UTC):** The Help copy refresh from PR #87 (`167149e`) is LIVE on both domains as `dpl_HZZC7zD5R89p7VqLnzUjEbG25jps`. The guarded promotion dry run and execution passed; both aliases and the production target point to that deployment. Signed-out `/help` redirects to `/auth/login` (307), and the login page answers 200 on each domain. Local `test:help` passed 12/12 and `build:validate` passed before release. Previous deployment `dpl_71GDkxSnQfgfNZK1w2TsoHSXsyYs` is the rollback target. This was a copy-only release; no functional or data change.

**Update 2026-11-01 (development only):** Help & Getting Started copy was rewritten from three production screenshots for a warmer, clearer walkthrough. The nine-step structure, optional Forms and Collections paths, packet-type differences, agent versus brokerage profile ownership, Signing feature gate, UI labels, navigation links, and support contacts remain intact. No workflow or production deployment changed. `test:help` passed 12/12; `build:validate` passed.

**As of:** 2026-10-31, 22:10 Chicago (03:10 UTC on 2026-11-01). **Native Signing remains LIVE. Help & Getting Started (backlog item 3) is LIVE in production on `dpl_71GDkxSnQfgfNZK1w2TsoHSXsyYs` (`01f2c61`).**
- **Promotion:** the guarded script's dry run passed, then the same deployment was promoted at 02:59:32–02:59:38 UTC. No new build was created. The earlier overflowing candidate `dpl_27dficHMYKj95tCZLeMXKweRshqd` was not promoted. The previous production deployment `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` remains the rollback target and was not needed.
- **Domains:** `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` both serve `dpl_71GDkxSnQfgfNZK1w2TsoHSXsyYs` over HTTPS. Each login page embeds that deployment id. Signed-out `/help` returns 307 to `/auth/login` on both. Automatic domain assignment remains off.
- **Help:** on both domains, a signed-in agent opens Help from the fixed right-hand menu. The seven core steps and Signing steps 8 and 9 are present. My Agent Profile is personal and the Brokerage Profile is shared. Forms and Collections are described as optional. The walkthrough links open their pages, and the packet-type chooser shows Buyer Rep, Listing, Contract Offer, and Custom Packet. Phone is `tel:817-881-4768`. Email is `mailto:lee@harbaughbrothers.com`. Native Signing settings were not changed; the disabled-state wording stays covered by `test:help`.
- **Menu:** at 320, 364, 390, 768, and 1440px there is no page-level horizontal scroll. Help and Logout are fully visible, and keyboard focus on Help stays visible. The section row scrolls internally (about 52px, 39px, and 65px visible at 320, 364, and 390). Below 360px the account greeting leaves the menu layout and stays available to assistive technology. At 320 and 364 the last section link is wider than that visible row; scrolling reaches its end.
- **Checks:** each domain passed 33/33 security and fail-closed checks, 8/8 participant checks, and 96/96 authenticated smoke checks. Next.js 16.4.1. The PDF worker answers 200. Fill Form and the form editor were not opened. 0 HTTP 5xx from the smoke. Runtime logs on the new deployment show 0 errors, warnings, or fatal messages. The 503s are the designed unavailable answers from the security checks. The scheduled signing-worker Cron answered 200 at 03:06:26 UTC.
- **Integrity:** every public table except `user_preferences` matches the pre-promotion fingerprint, and Storage is unchanged. The one preferences row, created 2026-07-05, was updated at 03:06:17 UTC. Its keys remain table column widths and the workspace view. No packet, form, field, contact, property, profile, or Signing row changed. All 25 Vercel environment rows keep the same names, targets, types, and update times as the 2026-10-29 record.
- **Participant technical change:** none.
- See "Help & Getting Started production release (2026-10-31; live)".

Earlier: 2026-10-31, 21:35 Chicago (02:35 UTC on 2026-11-01). **Native Signing remains LIVE. Help & Getting Started is on `main` and is not promoted. The 320px menu overflow found on candidate `dpl_27dficHMYKj95tCZLeMXKweRshqd` is corrected in `321e0d2` (PR #85). Backlog item 3 stays open.**
- **Help merge:** PR #83 squash-merged as `6b65bdf`.
- **First candidate:** `dpl_27dficHMYKj95tCZLeMXKweRshqd` at https://harbaugh-forms-c70mjha4o-lee-harbaugh-s-projects.vercel.app passed 34/34 security checks, 8/8 participant checks, and 96/96 smoke checks. It did not take either production domain. At 390px the menu fit. At 320px Logout extended about 44px past the viewport because the section-link row had a 6.5rem minimum.
- **Correction:** `321e0d2` removes that minimum. The row uses `min-w-0` and still scrolls inside the menu. Below 360px the account name is visually hidden and remains available to assistive technology. Local checks at 320, 364, 390, and 1440px showed no page-level horizontal scroll, with Help and Logout fully visible. The Help walkthrough is unchanged. This correction is on `main` and is not promoted.
- **Production:** both domains still serve `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt`. Automatic domain assignment remains off.
- **Integrity of the first candidate check:** every public table except `user_preferences` was hash-identical, and Storage was unchanged. The one preferences row, created 2026-07-05, was updated at 23:14:08 UTC. Its keys are table column widths and the workspace view. No packet, form, profile, or Signing row changed.
- **Not complete:** item 3 stays open until Help is promoted and checked in production.
- **Participant technical change:** none.
- See "Help & Getting Started release candidate (2026-10-31; validated, not promoted)".

Earlier: 2026-10-31, 14:55 Chicago (19:55 UTC). **Native Signing remains LIVE. Help & Getting Started (backlog item 3) is implemented in development on `feat/help-getting-started`. It is not merged and not released.**
- **Page:** signed-in `/help`, titled Help & Getting Started. A numbered walkthrough, plus Need Help? with phone 817-881-4768 (`tel:`) and email lee@harbaughbrothers.com (`mailto:`).
- **Menu:** Help is in the fixed right-hand side of the main menu, next to the account name, on every workspace page. Participant `/sign` pages are unchanged.
- **Profiles:** the guide follows the live behavior. Each agent updates My Agent Profile. A brokerage administrator updates the shared Brokerage Profile.
- **Names:** the menu says Forms and Collections; the pages are headed Form Templates and Packet Templates. The guide says so.
- **Signings:** Create Signing, preparation, sending, and completed downloads appear only when Native Signing is enabled. The page itself does not use the name "Native Signing."
- **Wizard sentence only:** an empty packet-template list now says "Add a packet template under Collections first." Creating a packet is otherwise unchanged.
- **Not built:** an interactive tour, progress tracking, a first-visit notice, or extra empty-state hints. No migration.
- **Validation:** `tsc --noEmit` clean; ESLint `--max-warnings=0` on the changed files; 63 of 63 `test:*` suites pass, including new `test:help` (12 tests); `build:validate` passes. In the browser, signed-out `/help` goes to login. Signed in, the walkthrough, Help, and the phone and email links work on a desktop width and at 390px, with no page-level horizontal scroll. On a narrow screen the section links scroll inside the menu, and Help and Logout stay visible.
- **Not complete:** item 3 stays open until the page is released and checked in production.
- **Participant technical change:** none.
- See "Help & Getting Started page (2026-10-31; development)".

Earlier: 2026-10-31, 14:20 Chicago (19:20 UTC). **Native Signing remains LIVE. Backlog items 7 (zero-mapping publishing) and 10 (personalized template footers) are COMPLETED.**
- **The last two templates (Lee approved):** #2 TXR-1928 and #4 TXR-2509 were replaced through Unpublish → Replace PDF → Publish, using the "Publish anyway with no field mappings" confirmation. This was the first production use of the fix, and it worked.
- **All 33:** every affected template is ACTIVE / PUBLISHED on its verified footer-free file, with 0 personal matches in a final scan.
- **Integrity:** the only changes are rows #2 and #4 in `forms`, their 4 lifecycle events, Lee's UI-preference row and 2 new template objects. No packet copy, saved value, profile or Signing data changed.
- **Deployment:** production stays on `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt`, with automatic domain assignment off.
- See "Personalized footer cleanup completed (2026-10-31)". PR #81 merged as `27f9fcb`.

Earlier: 2026-10-31, 09:25 Chicago (14:25 UTC). **Native Signing remains LIVE. The zero-mapping publishing fix (backlog item 7) is LIVE in production: `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` (`23457d9`) was promoted at 14:16:17 UTC with Lee's approval and is serving both domains.**
- **Verification:** both domains pass 33/33 security and fail-closed checks, 8/8 participant checks and 96/96 authenticated read-only smoke checks, and serve the fixed Publish dialog code. The scheduled signing-worker Cron answers 200.
- **Integrity:** production data is unchanged except Lee's UI column-width row.
- **Unchanged otherwise:** automatic domain assignment is off, and forms #2 and #4 are untouched.
- **Rollback target:** `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`.
- **Still open:** items 7 and 10, until #2 and #4 are republished.
- See "Zero-mapping publishing production release (2026-10-31; live)". PR #80 merged as `c5f5e23`.

Earlier: 2026-10-31, 09:11 Chicago (14:11 UTC). **Native Signing remains LIVE. The zero-mapping publishing fix (backlog item 7) is merged as `23457d9` (PR #79). Its production candidate `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` is validated at its unique URL and NOT promoted; it awaits Lee's approval.**
- **Validation:** 33/33 security and fail-closed checks, 8/8 participant checks and 96/96 authenticated read-only smoke checks, with 0 server errors.
- **Fix confirmed:** the candidate serves the fixed Publish dialog code, while current production still serves the old one.
- **Release:** no migration.
- **Unchanged:** production stays on `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`, and automatic domain assignment is off. Forms #2 and #4 are unchanged (PUBLISHED, 0 mappings).
- **Still open:** items 7 and 10.
- See "Zero-mapping publishing release candidate (2026-10-31; validated, not promoted)".

Earlier: 2026-10-31, 08:56 Chicago (13:56 UTC). **Native Signing remains LIVE. Backlog item 7 (zero-mapping publishing) is fixed in development on `fix/zero-mapping-publish` (PR open, not merged, not released). Production is unchanged.**
- **Root cause:** the server's issue code is `empty_mappings`; the Publish dialog compared against `EMPTY_MAPPINGS`.
- **Fix:** shared code and helpers; no migration. All 62 test suites and `build:validate` pass.
- **Development end to end:** the bug reproduced on `main`. With the fix, two zero-mapping forms equivalent to TXR-1928 and TXR-2509 published and republished, joined a collection, and worked in packets, Fill Form and Download PDF.
- **New durable rule:** Fill Form and the packet-form editor loader are never read-only.
- **Still open:** item 7 and the footer item 10, until the release and the #2/#4 republish in production.
- See "Zero-mapping publishing fix (2026-10-31; development)". PR #78 merged as `51441d0`.

Earlier: 2026-10-30, 23:30 Chicago (04:30 UTC on 2026-10-31). **Native Signing remains LIVE. TXR-1506 (form #54) and Susan's 5 Draft packet copies in packet #13 are footer-free (Lee approved), so 31 of 33 affected templates are clean. Backlog item 10 stays open only for #2 TXR-1928 and #4 TXR-2509, which need backlog item 7 (zero-mapping publishing) first.**
- **TXR-1506:** replaced through Unpublish → Replace PDF → Publish as Lee with the verified fresh 06-15-26 file (`d3314c88…`). Publish validation: 2 mappings, no issues.
- **Susan's copies:** each of the 5 was overwritten in place at its own Storage path as Lee's admin session, and is byte-identical to its verified cleaned template output. Packet, packet-form, field-value, override and profile rows are hash-identical to the preflight.
- **Deviation (corrected):** a preflight step unintentionally created 14 field values on pf#51/#52. They were removed with a Lee-approved guarded delete, and `field_instances` again hashes to its pre-task value.
- **Unchanged:** Lee's copies, all other templates, #2/#4, Signing data, the deployment and domains.
- See "TXR-1506 and Susan's packet #13 copies (2026-10-30; completed)". PR #77 merged as `cea3563`.

Earlier: 2026-10-30, 19:05 Chicago (00:05 UTC on 2026-10-31). **Native Signing remains LIVE. TCPDF template footer batch: 29 of the 31 approved templates cleaned in production (Lee approved), so 30 of 33 affected templates are now clean. Backlog item 10 is not complete.**
- **Not processed:** #2 TXR-1928 and #4 TXR-2509, which have zero mappings, because Publish is blocked by backlog item 7.
- **#7 TXR-1101:** stopped at Publish on a pre-existing duplicate mapping identity. Fixed with a Lee-approved guarded change to one mapping's occurrence index, then published.
- **Integrity:** no packet copy, packet data, profile, Signing data or other template changed, and no other mapping changed. Deployment and domains are unchanged.
- **Still to do:** #2/#4, TXR-1506 and Susan's 5 copies.
- See "TCPDF template footer batch (2026-10-30; 29 of 31 cleaned)". PR #76 merged as `6d59f34`.

Earlier: 2026-10-30, 16:55 Chicago (21:55 UTC). **Native Signing remains LIVE. TXR-1501 production pilot COMPLETED (Lee approved): production form #1 now uses the footer-free PDF, and it is validated as the model for the remaining templates. Only form #1 changed; no other template and no existing packet copy was touched; no deployment. Backlog item 10 is not complete (1 of 33 templates done).**
- **Template:** Unpublish → Replace PDF → Publish through the normal UI as Lee.
  - Publish validation reported "55 active field mappings. No publish issues found."
  - The stored object is SHA-256 `4e1dee90…3a175720`, identical to the validated pilot output. The original `c8cf7224…75437b6` is kept in Storage and in an encrypted backup.
- **New packets:** a temporary test packet (#18, Lee's) got the clean copy. Fill Form, Download PDF and Map Fields work, agent fields come from Lee's own profile and brokerage fields from the shared settings. It was then soft-deleted with Delete.
- **Integrity:** 70 of 76 tables are unchanged. The 6 that changed only gained the expected rows (pre-existing rows hash-identical), plus Lee's UI column-width preference. All 101 pre-existing Storage objects are unchanged.
- See "TXR-1501 production pilot (2026-10-30; completed)". PR #75 merged as `8ff16e0`.

Earlier: 2026-10-30, evening Chicago. **Native Signing remains LIVE. Template footer cleanup merged: PRs #72 (`cd7ed35`), #73 (`e900b77`) and #74 (`696d8a5`) squash-merged to `main`. Production templates, packet copies, records and Storage NOT changed; no deployment. Backlog item 10 is not complete.**
- **Fixtures:** both development pilot fixture agents were removed with the admin test-user deletion workflow.
- **TXR-1506:** the redacted fresh 06-15-26 download matches production form #54 in text, fonts, images, links, tagging and active content. The only differences are metadata and structure from production's 2026-10-26 re-save. It is ready for Lee's authorization.
- **Plans prepared, not executed:** the production procedure for the 33 templates (TXR-1501 pilot first) and the in-place redaction of Susan's 5 Draft copies.
- See "Template footers: merges, fixture cleanup and production plans (2026-10-30; plans prepared, not executed)".

Earlier: 2026-10-30, late afternoon Chicago. **Native Signing remains LIVE. Backlog item 2 (multi-agent identity resolution) is COMPLETED. TXR-1506 is now processable: the footer-redaction method handles its appended pdf-lib "stamp" stream. All 33 affected production templates are cleanly removable (dry-run inventory). Production templates NOT changed.**
- **Root cause of the earlier refusal:** TXR-1506's member footer is a separate pdf-lib stamp stream (two lines; the second, an office address with phone, matched no pattern) written in WinAnsi hex, whose em dash did not decode to the rendered text, so no rendered position was found.
- **Fix:** WinAnsi decoding, position-based block lookup, and a guarded stamp-stream mode. The stamp stream must be text-only and use its own fonts; then every line of it is removed.
- **Pilot:** fresh Texas REALTORS® download of TXR-1506 06-15-26. Only the 6 stamp streams changed (185 other objects identical). Pixels outside the footer boxes match both the download and the current production template. The 2 mappings fill at identical positions. A temporary development form passed publish validation, Fill Form, Download PDF and Map Fields.
- See "TXR-1506 (2026-10-30; development pilot)".

Earlier: 2026-10-30, 16:15 Chicago (21:15 UTC). **Native Signing remains LIVE. Backlog item 2 (multi-agent identity resolution) is COMPLETED**: dynamic agent resolution is live in production (`dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`), and Susan's 6 saved agent fields are corrected. **Template personalized-footer removal (backlog item 10), a separate PDF-template issue: method implemented and piloted in development on TXR-1501; production templates NOT changed.**
- **Method:** removes the member footer's text blocks from each page's top-level content. It is real removal, verified by text extraction and a raw-object scan, with a white fill. Geometry, form content and mappings are unchanged.
- **Development pilot:** form #1 was replaced through the normal Unpublish → Replace PDF → Publish workflow. New packet forms get the clean copy; Fill Form, Download PDF and Map Fields work, and agent fields still come from the packet owner's own profile.
- **Inventory:** 33 of 49 active production templates are affected; 32 are cleanly removable by the same method, and TXR-1506 needs individual treatment. Existing packet copies keep their footer (24 copies: 23 Draft, including 5 in Susan's packet #13, and 1 Final).
- See "Shared template personalized footers (2026-10-30; development pilot)".

Earlier: 2026-10-30, 12:55 Chicago (17:55 UTC). **Native Signing remains LIVE. Packet #13 agent fields remediated (Lee approved): its 6 agent values now match Susan's own profile, with nothing else changed. NEW FINDING: 33 of 49 active Global form templates have Lee's name and phone printed into the blank PDF, so the item 2 close-out needs Lee's decision.**
- **Remediation:** Refresh Values through the normal Fill Form workflow, run only on IABS (pf#49) and the Buyer Rep Agreement (pf#50). The change preview was confirmed first, and every result was verified read-only afterwards.
- **Finding:** the template footer text is static PDF content, not a field; for example, TXR-1501 has the member footer on all 6 pages. It appears on every agent's documents built from those templates, including Susan's Buyer Rep Agreement. Nothing was changed.
- See "Multi-agent identity fix (2026-10-29; development only)", "Packet #13 remediation".

Earlier: 2026-10-29, 23:45 Chicago (04:45 UTC on 2026-10-30). **Native Signing remains LIVE. The multi-agent identity correction (backlog item 2) is LIVE in production: `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` (`1ebbca9`), promoted with Lee's approval at 04:29:17 UTC. Packet #13 is NOT yet remediated, so item 2 is not complete.**
- **Promoted:** with the guarded promotion script (dry run, then one fixed `vercel promote`); no rebuild. Both domains and the production target serve it, and `autoAssignCustomDomains=false`.
- **Validation on each domain:** 33/33 security and fail-closed checks, 8/8 participant checks, and 100/100 authenticated read-only smoke. Settings → My Agent Profile shows Lee's own details, and the shared Brokerage Profile is editable for the admin. 0 HTTP 5xx; scheduled Cron 200 on the new deployment.
- **Data preserved:** before-and-after read-only fingerprints are identical for agent profiles, brokerage settings, all 1,071 field instances (including packet #13's 60, whose 6 agent values still show the shared details), Signings, packets, forms and Storage. Only `user_preferences` changed, from the smoke sign-ins, as in every release.
- **Rollback:** `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC` (`1cddb95`), READY. Not needed.
- **Next (separate approval):** packet #13 remediation; see "Multi-agent identity fix (2026-10-29; development only)".

Earlier: 2026-10-29, 23:10 Chicago (04:10 UTC on 2026-10-30). **Native Signing remains LIVE. The multi-agent identity correction (backlog item 2) is merged as `1ebbca9` ([PR #70](https://github.com/leeharbaugh/harbaugh-forms/pull/70)), and its production candidate `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` is validated at its unique URL. NOT promoted; awaiting Lee's approval.**
- **Candidate:** the automatic production-target Git build of `1ebbca9`. Both recorded commit fields equal `1ebbca9`, the ref is `main`, and the repository is `leeharbaugh/harbaugh-forms`. No migration is required.
- **Validation:** 33/33 security and fail-closed checks, 8/8 participant checks, and 100/100 authenticated read-only smoke. Settings shows Lee's own agent profile and an editable shared Brokerage Profile. There were 0 server errors, and no field instance, agent profile or brokerage row changed.
- **Production unchanged:** both domains and the production target serve `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`; `autoAssignCustomDomains=false`.
- **Not complete:** promotion, production verification and packet #13 remediation remain. See "Multi-agent identity fix (2026-10-29; development only)".

Earlier: 2026-10-29, 22:00 Chicago (03:00 UTC on 2026-10-30). **Native Signing remains LIVE. PR #70 (critical multi-agent identity correction, backlog item 2) is up to date with `main` and revalidated; implemented in development only, not merged or released. Production packet #13 still shows another agent's details.**
- **Update:** `main` (with #71, the backlog rename and new priorities) was merged into `fix/per-agent-profile-resolution`. The only conflict was this file's dated summary entries, kept in time order.
- **Revalidation:** see "Multi-agent identity fix (2026-10-29; development only)".
- **Not complete:** awaiting merge authorization, production release, verification, and packet #13 remediation.

Earlier: 2026-10-29, 21:45 Chicago (02:45 UTC on 2026-10-30). **Native Signing remains LIVE. `backlog.md` is the canonical backlog. The critical multi-agent identity correction is backlog item 2, ahead of Help & Getting Started (now item 3).**
- **New item 2:** "Critical — Correct multi-agent identity resolution". It is fixed in development in [PR #70](https://github.com/leeharbaugh/harbaugh-forms/pull/70) but not merged or released, and Susan's production packet #13 still shows another agent's details. It is complete only after the production release, verified identity resolution and validated remediation of packet #13.
- **New deferred item 9:** warn users when required agent identity information is incomplete (not designed or implemented).
- **Renumbered:** Help & Getting Started is now item 3, and the former items 3–7 are 4–8, with descriptions unchanged.
- **Unchanged:** application code, data, production and Native Signing.

Earlier: 2026-10-29, 17:50 Chicago (22:50 UTC). **Native Signing remains LIVE. Multi-agent identity fix implemented and validated in development only; not merged, not deployed. Production packet #13 still shows another agent's details.**
- **Bug (production, confirmed):** agent fields on forms resolved from the brokerage's single shared `brokerage_settings` row, so the second Davey Goosmann Realty agent's packet #13 carries Lee's name, license number, email and phone.
- **Fix (branch `fix/per-agent-profile-resolution`):** agent fields now resolve from the packet owner's own `user_agent_settings` row, with no cross-agent fallback. Settings "My Agent Profile" edits the signed-in user's own row; the Brokerage Profile stays shared and admin-only. No migration or RLS change.
- **Priority:** above Help & Getting Started (backlog item 2). Not complete until the production release and packet #13 remediation are validated.
- See "Multi-agent identity fix (2026-10-29; development only)".

Earlier: 2026-10-29, 17:05 Chicago (22:05 UTC). **Native Signing remains LIVE. The backlog file is renamed to `backlog.md`; item 2 (Help & Getting Started) has a read-only implementation assessment and is not started.**
- **Rename:** `Harbaugh_Forms_Post_Launch_Improvements.md` → `backlog.md` with `git mv`; contents unchanged. References that identify the current file now use `backlog.md`; dated history entries keep the old name.
- **Item 2:** assessment only, awaiting Lee's decisions; see "Help & Getting Started: implementation assessment (2026-10-29)". The backlog requirements are unchanged.
- **Unchanged:** application code, data, migrations, production and Native Signing. Documentation changes are uncommitted on `docs/backlog-rename-help-assessment`, for review.

Earlier: 2026-10-29, 16:40 Chicago (21:40 UTC). **Native Signing remains LIVE. Documentation merge sequence completed: PR #68 (Help & Getting Started planned) then PR #69 (item 1 production release record), both docs only.**
- **Backlog:** item 1, the Create Signing default title fix, is completed and live on `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`. Item 2, "Help & Getting Started — New User Walkthrough", is the highest-priority unfinished enhancement; items 3–7 follow unchanged.
- **Production unchanged:** both domains and the production target still serve `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`; `autoAssignCustomDomains=false`. The merges' automatic production-target builds take no domain and are not promoted.
- **Unchanged:** application code, data, credentials and Native Signing settings.

Earlier: 2026-10-28, 22:25 Chicago (03:25 UTC on 2026-10-29). **Post-launch item 1 is LIVE in production: Create Signing no longer pre-fills "DEV QA Test Signing". Native Signing remains LIVE and operational.**
- **Promoted:** with Lee's authorization, `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC` (`1cddb95`, [PR #67](https://github.com/leeharbaugh/harbaugh-forms/pull/67)) at 03:15:47 UTC. No rebuild. `forms.harbaughrealestate.com`, `harbaugh-forms.vercel.app` and the production target serve it; `autoAssignCustomDomains=false`.
- **Validation on each domain:** 33/33 security and fail-closed checks, 8/8 participant checks, 92/92 authenticated read-only smoke. The Signings page title starts blank with the placeholder "Enter signing title" and Create stays disabled until a title is typed. The Packet page Create Signing control is present; existing Signing titles are unchanged; 0 hydration, page or console errors.
- **Signing:** work and access operational (both suspensions off); disclosure READY; scheduled Cron answers 200 every 2 minutes on the new deployment; 0 runtime errors. No real customer Signing existed or was disrupted, and the release changed no Signing data.
- **Rollback:** `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`), READY, carries the current credentials. Not needed.
- See "Create Signing default title (2026-10-28; post-launch item 1)".

Earlier: 2026-10-28, 22:10 Chicago (03:10 UTC on 2026-10-29). **Native Signing remains LIVE. Help & Getting Started added to the post-launch backlog as high-priority item 2 (planning only; not implemented).**
- **Backlog:** item 1 (Create Signing default title) is completed. The new item 2, "Help & Getting Started — New User Walkthrough", is the highest-priority remaining enhancement. The former items 2–6 are now 3–7, with their descriptions unchanged.
- **Scope:** documentation only. No application code, data, deployment or Native Signing setting changed.
- See "Help & Getting Started planned (2026-10-28; post-launch item 2)".

Earlier: 2026-10-28, 21:30 Chicago (02:30 UTC on 2026-10-29). **Native Signing remains LIVE. Post-launch item 1 implemented and validated: Create Signing no longer pre-fills "DEV QA Test Signing". Not yet promoted to production.**
- **Change:** the Signings page's Create Signing title now starts blank, with the placeholder "Enter signing title", and Create stays disabled until a title is entered. Create Signing from a Packet keeps its server-derived title "Signing — <Packet label>", now shortened to fit the 200-character title limit.
- **Unchanged:** existing Signings and their titles, rename, the server's required-title check, and all Signing authorization, consent, audit, delivery and completion behavior. No migration and no production data change.
- **Validation:** `tsc`, changed-files ESLint, all 59 `test:*` suites (including 12 new title tests) and `build:validate` pass.
- **Release:** the automatic production-target build of the merge commit is the candidate. It is validated at its unique URL and is not promoted; promotion is Lee's separate manual step.
- See "Create Signing default title (2026-10-28; post-launch item 1)".

Earlier: 2026-10-28, 21:15 Chicago (02:15 UTC on 2026-10-29). **Native Signing remains LIVE. Local workspace consolidation fully completed: `E:\dev\harbaugh-forms` is the only registered worktree.**
- **Final removal:** `harbaugh-forms-main-docs` was removed with plain `git worktree remove`.
  - **Precondition:** Lee restarted Cursor; the earlier agent worker that ran from that folder had exited, and no process referenced it.
  - **Before removing:** its two superseded docs were restored and its duplicate backlog copy deleted, after verifying that all 35 of its local files were archived with matching SHA-256 (or identical on `main`).
- **Intact:**
  - Primary: on `main`, in sync with `origin/main`.
  - Private files: all 4,641 byte-identical.
  - Archive: 209 files re-verified.
  - Also unchanged: `stash@{0}`, the local archive branch, the operations files and the backups.
- See "Local workspace audit (2026-10-28)".

Earlier: 2026-10-28, 17:05 Chicago (22:05 UTC). **Local workspace consolidation completed, except one retained worktree.**
- **Primary:** `E:\dev\harbaugh-forms` is the permanent worktree, on `main` and in sync with `origin/main`. `npm ci`, the type check, all 59 `test:*` suites and `build:validate` pass there.
- **Removed:** 11 of the 12 obsolete worktrees, plus the temporary PR #64 docs worktree, all with plain `git worktree remove`. About 7.0 GB was released.
- **Retained:** `harbaugh-forms-main-docs`, because the active Cursor agent session runs from it. Its contents are on GitHub and in the archive. Remove it after that session ends.
- **Preserved:**
  - Unique evidence: 209 files, re-verified by SHA-256.
  - The superseded docs: on a local archive branch.
  - `stash@{0}`: unchanged.
- **Untouched:** application code, production, Vercel, Supabase, credentials, Native Signing settings and backups.
- See "Local workspace audit (2026-10-28)".

Earlier: 2026-10-28, 16:35 Chicago (21:35 UTC). **Lee approved the local workspace consolidation; unique evidence preserved (209 files, verified by SHA-256); the R68 record, audit and workspace policy merged as PR #64.**

Earlier: 2026-10-28, 15:45 Chicago (20:45 UTC). **Read-only local workspace audit completed; consolidation plan prepared for Lee's approval. Nothing moved, archived or deleted.** Twelve Harbaugh Forms worktrees under `E:\dev`, plus one Codex worktree, share one repository. Every branch is on GitHub except one local-only commit whose content is already on `main`. About 7 GB is recoverable.

Earlier: 2026-10-28, 15:30 Chicago (20:30 UTC). **Native Signing remains LIVE. Approved synthetic test-data cleanup completed; no evidence removed.**
- **Signings:** both test Signings archived through Archive Signing. Still COMPLETE; event chains verify (16 and 32 events); artifacts verified.
- **Packet:** TEST Packet #17 soft-deleted through Delete (form #66 DELETED; restorable).
- **Contacts:** TEST Contacts #29 and #30 set to DELETED by a guarded, approved update of exactly 2 rows.
- **Untouched:** no other record changed; no jobs or emails; Storage and the deployment are unchanged.
- See "Post-launch cleanup (2026-10-28)".

Earlier: 2026-10-28, 15:15 Chicago (20:15 UTC). **Native Signing remains LIVE. Post-launch documentation consolidated; backlog updated; synthetic test-data cleanup plan prepared (awaiting Lee's approval, no record changed).**
- **Documentation:** the Gate A–E, rotation, DKIM, test and launch records are reconciled into `project_status.md` and `decisions.md` and committed in a documentation-only PR.
- **Backlog:** `Harbaugh_Forms_Post_Launch_Improvements.md` is now in the repository with six active items. Item 1 is removing the "DEV QA Test Signing" default title; credential rotation is no longer on it.
- **Test data:** see "Post-launch cleanup (2026-10-28)" for the inventory and the proposed archive and soft-delete actions.

Earlier: 2026-10-28, 14:50 Chicago (19:50 UTC). **Harbaugh Forms Native Signing is LIVE for real customer transactions.**
- **Activation:** permanently activated on Lee's authorization at **2026-10-28 17:18:38 UTC** (12:18 PM Central). Work and access are operational.
- **Deployment:** `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`) on `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app`; `autoAssignCustomDomains=false`.
- **Validation:** 35/35 security checks, 8/8 participant checks and 85/85 authenticated smoke (including both historical Signings) on each domain.
- **Workers:** Cron and worker answer `OK` with no queue; no errors in runtime logs.
- **No test activity:** no Signing or email was created by the launch.
- **Emergency suspension:** ready. See "Native Signing launch (2026-10-28)".

Earlier: 2026-10-28, 12:20 Chicago (17:20 UTC). **Final pre-launch backup and readiness check done. Native Signing is ready for permanent activation; work and access remain suspended until Lee authorizes it.**
- **Backup:** fresh encrypted recovery snapshot `harbaugh-forms-prod-snapshot-20261028T165902Z`. It covers the full database and all 101 Storage objects, including both synthetic Signings and TEST Packet #17.
- **Verification:** consistent across three checksum passes; isolated restore identical; local and OneDrive copies verified by full extraction.
- **Readiness:**
  - Both domains healthy on `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`.
  - Both Signings COMPLETE with verified evidence.
  - Current key works and the exposed key is gone; DKIM is correct.
  - Cron, worker and kill switch work; no backlog.
- **Blockers:** none.
- See "Final pre-launch backup and readiness (2026-10-28)" and the launch conditions in `decisions.md`.

Earlier: 2026-10-28, 11:55 Chicago (16:55 UTC). **Final two-participant, Packet-based production Signing passed; suspensions restored. Recommendation: GO for real-customer activation, with conditions, on Lee's separate authorization.**
- **Signing:** `30211f2b-6fba-4514-88b1-2575b86eb898`, from TEST Packet #17 (TXR-1501, two Buyers at Lee's Yahoo and Gmail).
- **Ceremonies:** both completed their own ceremonies, and the Signing did not finalize after the first. Finalized about 28 s after the second Finish.
- **Integrity:** event chain 31/31; artifacts verified; marks in place on the full-size form.
- **Downloads:** manager and participant downloads worked.
- **Email:** DKIM, SPF and DMARC pass at both providers. Invitation: Gmail Inbox, Yahoo Spam. Completed-documents emails: Inbox at both.
- **Production:** `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`; Native Signing on; work and access **suspended** (restored 16:47 UTC). See "Gate E: final two-participant production Signing (2026-10-28)".

Earlier: 2026-10-28, 06:45 Chicago (11:45 UTC). **Credential-rotation remediation complete; duplicate Signing-domain DKIM record removed and verified.**
- **DKIM:** `resend._domainkey.send.harbaughrealestate.com` now publishes one key, the active Resend account's (fingerprint `5866fe61…`). It is visible at HostPapa's nameservers and 11 public resolvers.
- **Unchanged:** SPF, MX, DMARC, return paths and the Supabase Auth email selector. Resend still shows the domain Verified.
- **Root cause confirmed:** Yahoo's headers for both test emails showed `dkim=perm_fail` for the domain's own signature, caused by the duplicate.
- **Production:** `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`; Native Signing on; work and access suspended.
- **Next (separate approval):** the final Packet-based, two-participant production Signing. See "Signing email DKIM correction (2026-10-28)".

Earlier: 2026-10-28, 06:30 Chicago (11:30 UTC). **Credential rotation complete. The exposed production secret key `default` is revoked; the live deployment works on `rotation_20261028`.**
- **Revocation:** Lee deleted `default`, confirmed by the dashboard and Supabase's key listing.
- **Validation:** both domains pass 35/35, 8/8 and 82/82; runtime logs show no errors; Cron `SUSPENDED`; no Signing activity.
- **Kill switch:** the database suspensions work with the new password.
- **Finding:** the pre-rotation deployments authenticate with the legacy `service_role` key (never exposed), not `default`, so they kept working.
- **Production:** `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`; Native Signing on; work and access suspended; `autoAssignCustomDomains=false`.
- **Next launch tasks:** correct the duplicate DKIM record; one Packet-based, two-participant production Signing. See "Credential rotation: complete (2026-10-28)".

Earlier: 2026-10-28, 06:10 Chicago (11:10 UTC). **Rotation step 4 done: replacement-key deployment `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`) promoted and validated. The old production key is still active; revocation is next and needs separate approval.**
- **Live:** both domains and the production target on `dpl_6FVk…`; `autoAssignCustomDomains=false`.
- **Validation:** 35/35, 8/8 and 82/82 on each domain. Runtime logs show no errors (503s only on designed suspended paths). Scheduled Cron `SUSPENDED`. No Signing, credential or email activity.
- **Signing:** Native Signing on; work and access suspended; disclosure READY.
- **Next:** see "Credential rotation: replacement deployment promoted (2026-10-28)".

Earlier: 2026-10-28, 06:10 Chicago (11:10 UTC). **Rotation step 3 done: replacement production secret key installed; replacement candidate built and validated; NOT promoted.**
- **Key:** `rotation_20261028` created by Lee in production and validated read-only (Auth, REST, Storage). The exposed `default` key **remains active**.
- **Installed in:** the private ops file and Vercel Production `SUPABASE_SECRET_KEY` (Sensitive, Production-only, read back). Nothing else changed.
- **Candidate:** `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`), `https://harbaugh-forms-a02xz36fa-lee-harbaugh-s-projects.vercel.app`. It passed 35/35 feature-on and security checks, 8/8 participant checks and 82/82 authenticated smoke; runtime logs clean; no Signing or email activity.
- **Live:** both domains stay on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`. Native Signing on; work and access suspended.
- **Next (separate approval):** promote, verify, then revoke `default`. See "Credential rotation: production secret key (2026-10-28; candidate validated)".

Earlier: 2026-10-28, 05:40 Chicago (10:40 UTC). **Rotation step 2 done: production database password reset and installed.**
- **Reset:** Lee reset the `postgres` password once in the dashboard and saved it in his password manager.
- **Install:** the intake confirmed a read-only production session with it (after about a minute of pooler propagation), then updated only the ops file's `TARGET_DB_PASSWORD`.
- **Dependencies:** none outside the admin tooling; Vercel, the app, Auth, Storage and PostgREST don't use it.
- **Production unchanged:** both domains on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`; 35/35 checks and 82/82 smoke on each domain; Native Signing on; work and access suspended; no env change.
- **Next (separately authorized):** step 3, the coordinated production secret API key replacement. See "Credential rotation: production database password (2026-10-28; done)".

Earlier: 2026-10-28, 05:15 Chicago (10:15 UTC). **Rotation step 1 done: development secret key replaced and the old key revoked.**
- **Local copies:** the new key `rotation_20261027` is in the ops file's development entry and all six worktree `.env.local` files, and validated read-only against development (Auth, REST, Storage 200).
- **Vercel:** Preview `SUPABASE_SECRET_KEY` updated and read back, with no other variable changed.
- **Revocation:** Lee deleted the old `default` key, which is now refused ("Unregistered API key").
- **Production unchanged:** `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`; Native Signing on; work and access suspended; production credentials untouched.
- **Next (separate go-ahead):** step 2, the production database password reset. See "Credential rotation: development secret key (2026-10-28; done)".

**Earlier stopping point (2026-10-27, 14:10 Chicago; confirmed by Lee).** Lee paused here and will resume later.
- **Keys:** no new keys created; no keys revoked. The exposed development key `default` and the exposed production credentials remain active (accepted temporary risk).
- **Production:** unchanged on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`, with Native Signing on and work and access suspended.
- **Resume:** at step 1 of "Credential rotation: development secret key (2026-10-27; paused)" below, starting by turning off Windows Clipboard history.

**As of:** 2026-10-27, 14:10 Chicago (19:10 UTC). **Development secret-key rotation started and paused by Lee before key creation. Nothing rotated or changed.**
- **Intake tool:** passes a 78-check isolated safety suite with dummy values and mocked Vercel, Supabase and psql.
- **Two defects fixed before any real key was used:**
  - The Vercel argument whitelist was case-insensitive and accepted a trailing newline.
  - Supabase rejects secret keys from PowerShell's default browser-like user agent, so validation would have refused every genuine key.
- **Production unchanged** (verified).
- **To resume:** Lee turns off Windows Clipboard history, creates `rotation_20261027` in the development project (keeping `default`) and copies it; then the intake runs.
- See "Credential rotation: development secret key (2026-10-27; paused)".

Earlier: 2026-10-27, 14:00 Chicago (19:00 UTC). **Launch-readiness review done: GO for credential rotation as the final pre-launch task.**
- **Functional blockers:** none found.
- **Before real customers:**
  1. Remove the stale duplicate DKIM record on the Signing sending domain (Lee, DNS; a specific defect found by this review).
  2. After rotation, run one Packet-sourced, two-participant synthetic Signing on the rebuilt deployment. It also serves as the Gmail or Outlook test.
- **Production unchanged:** `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`, feature on, work and access suspended, disclosure READY.
- See "Gate D: launch-readiness review (2026-10-27)".

Earlier: 2026-10-27, 12:10 Chicago (17:10 UTC). **First synthetic production Signing completed end to end; both suspensions restored.**
- **Signing:** `01713222-8006-45b7-8786-5df1aeb10a26` (TEST ONLY, Lee-owned, ad hoc test PDF, no Packet). Participant `leeharbaugh@yahoo.com` (Lee).
- **Lifecycle:** Draft, then Send, then the invitation (accepted by Resend; delivered to **Yahoo spam**), then identity, E-SIGN consent (current production-ready disclosure), typed signature and initials, Finish.
- **Finalization:** Complete. Completed document, audit certificate and combined package generated; completed-package email delivered, and Lee downloaded the package from its link.
- **Verified:**
  - The protected event chain (15 of 15), the prepared-document fingerprint and every artifact's stored fingerprint.
  - Marks inside the intended boxes.
  - Private storage under the Signing's own path.
  - Business data untouched; only the test participant ever received email.
- **Signing was open about 14 minutes** (16:49:44–17:03:51 UTC). Now Native Signing is ON, with work and access suspended. Production deployment and data otherwise unchanged.
- **Before real use:** invitation deliverability (spam) and two minor evidence notes. See "Gate D: synthetic production Signing (2026-10-27)". Leaving Signing operational needs Lee's separate approval.

Earlier: 2026-10-27, 09:45 Chicago (14:45 UTC). **Native Signing is ON in production, with work and access suspended.** With Lee's approval, `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY` (`main` `eb40577ec25cdd83db2dc335680c60af45a693a8`) was promoted at 14:28:36 UTC.
- **Domains:** `forms.harbaughrealestate.com`, `harbaugh-forms.vercel.app` and the production target serve `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`; `autoAssignCustomDomains=false`.
- **Validation on each domain:** 35/35 header, fail-closed and worker checks; 8/8 participant browser checks; 82/82 feature-on smoke (0 hydration, page or server errors); valid PDF download.
- **Signing management:** available under the existing permissions. Admin controls show Signings enabled Yes, Work suspended Yes, Access suspended Yes.
- **Still blocked:** participant links, sessions, workers and email. Cron and worker return `SUSPENDED`, and three scheduled Cron runs processed nothing.
- **Data:** only smoke sign-ins and preferences changed. 0 Signings, credentials, work items and delivery instructions. 152 migrations; disclosure READY.
- **Rollback:** feature-off `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` (Ready). Not needed.
- **Next (separate approval):** resume access and work for one controlled Lee-owned synthetic Signing. See "Gate D: feature-on promotion (2026-10-27)".

Earlier: 2026-10-27, 09:15 Chicago (14:15 UTC). **Feature-on, suspended production candidate validated; not promoted.** Candidate `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY` (`https://harbaugh-forms-mosqxegl9-lee-harbaugh-s-projects.vercel.app`) from `main` `eb40577ec25cdd83db2dc335680c60af45a693a8`.
- **Upload safeguard merged:** [PR #62](https://github.com/leeharbaugh/harbaugh-forms/pull/62), a `.vercelignore` only, squash-merged as `eb40577`. It was tested with Vercel's own upload-selection code and passed a Preview build.
- **Flag:** `NATIVE_SIGNING_ENABLED=true` in Vercel Production as a readable Config value, read back exactly. Work and access stay suspended.
- **Validation:** unauthenticated 35/35, feature-on smoke 82/82 (0 hydration errors), participant browser 8/8, unit 242/242. Workers `SUSPENDED`; participant links refused; no credentials, Signings or email.
- **Production unchanged:** both domains and the production target on feature-off `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`; `autoAssignCustomDomains=false`; 152 migrations; disclosure READY.
- **Credential rotation:** deferred by Lee to post-launch item #1, with the risk accepted. No evidence of active compromise. *Resolved 2026-10-28: Lee moved rotation ahead of launch, and it was completed (see "Credential rotation: complete").*
- **Next:** Lee's separate approval to promote the candidate. See "Gate D: feature-on candidate (2026-10-27)".

Earlier: 2026-10-26, 18:45 Chicago (23:45 UTC). **Gate D paused; credential-exposure remediation in progress** (Lee approved rotation). *Update 2026-10-27: Lee deferred rotation to post-launch item #1 and resumed Gate D.*
- **Exposed (confirmed):**
  - Production Supabase secret API key, production database password and development secret API key.
  - Vercel's deployment-protection bypass secret.
  - The production publishable key, public by design and not rotated.
  - **Not exposed:** Signing keys, Cron and worker secrets, Resend key, backup passphrase, legacy JWT keys.
- **Done:**
  - `NATIVE_SIGNING_ENABLED` removed from Production. The 16 original variables are restored, and Signing is still disabled and suspended.
  - The Vercel bypass secret is rotated, with no live effect.
  - A `.vercelignore` safeguard is prepared and validated (branch `security/vercelignore`, uncommitted).
  - A rotation intake tool and plan are ready.
- **Second exposure:** an agent scripting error printed the production secret API key in this session's tool output. Its rotation is now urgent.
- **Next, Lee in the Supabase dashboard:**
  - New development secret key, then revoke the old one.
  - New production secret key.
  - Production database password reset.
  - Each new value is installed with the intake tool.
- **Then, with separate approval:** set Vercel Production `SUPABASE_SECRET_KEY` to the new key, build and promote a feature-off deployment, then revoke the old production key.
- **Production availability unchanged.** See "Credential-exposure remediation (R51/R52)".

Earlier: 2026-10-26, 18:10 Chicago (23:10 UTC). **Gate D feature-on candidate STOPPED after an agent-caused incident; no candidate was built.**
- **Exception recorded:** the remaining agent account's initial-rollout sender-policy exception (Lee's explicit approval; no email; no acknowledgment claimed; the account gains Signing access when the flag is live).
- **Preflight result:**
  - A Vercel variable change reaches only deployments built afterwards. After `NATIVE_SIGNING_ENABLED` was added to Production (22:55 UTC), the live deployment still answers Cron with `FEATURE_DISABLED` on both domains.
  - With the flag on and both suspensions kept: Send, in-person handoff and every participant credential or session refuse issuance; bearer validation denies; workers return `SUSPENDED`; invitation, package and cancellation email park. Managers would gain Draft creation and preparation under the existing permissions.
- **Incident:** a scripting error started a bare `vercel` command in the original worktree. It created an SSO-protected **Preview** deployment that uploaded that worktree's ignored private files, including the production ops credentials file. It was deleted within about 7 minutes; no requests were logged. Production domains, data and other variables are unchanged.
- **Decision needed from Lee:** credential rotation. See "Gate D: feature-on preparation stopped (incident)". Private details are in local `security.md` R51.
- **Production unchanged:** both domains and the production target on `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`; `autoAssignCustomDomains=false`; 152 migrations; disclosure READY; work and access suspended; 0 Signings. Vercel Production now has `NATIVE_SIGNING_ENABLED` (Sensitive, not yet read-back-verified), which affects only future builds.

Earlier: 2026-10-26, 17:55 Chicago (22:55 UTC). **Fresh encrypted production recovery snapshot created and verified** (Lee approved this single backup). It captures production at 22:40 UTC.
- **Contents:** the whole database (152 migrations, 115 tables and 6,736 rows, including Auth, Storage metadata and migration history), the roles without passwords, and all 90 Storage objects (35.5 MB: 52 templates, 38 generated documents, 0 Signing artifacts).
- **Consistency:** production was unchanged across the whole run.
- **Isolated restore:** matched production row for row in all 115 tables, with only the expected Vault-extension errors.
- **Archive:** AES-256 with encrypted file names, 17.3 MB, under the existing backup passphrase. Stored locally and on OneDrive. The OneDrive copy was read back from the cloud and fully verified.
- **Existing backups:** the October 24 backup and the Signing-key bundle are unchanged.
- **Production:** no change. See "Production recovery snapshot (2026-10-26)".

Earlier: 2026-10-26, 17:40 Chicago (22:40 UTC). **Backup and recovery review (read-only).** Production has **no managed backups**: Supabase lists none, and Point-in-Time Recovery is off. The only restorable copy is the Gate A snapshot of 2026-10-24, encrypted on OneDrive, which includes the Storage PDFs. Work since then is not backed up anywhere: 41 migrations, 1 Packet, 4 Packet forms, 1 form, 1 contact and 5 new PDFs. Code and migrations are all on GitHub; the Gate A–D documentation and the improvements backlog are not. See "Backup and recovery review (2026-10-26)" for the proposed plan.
- **Accepted by Lee:** the `CodexSandboxUsers` read access to the local backups folder is an accepted local-access arrangement. It is not a Gate D blocker, and no ACL was changed.
- No production, Git, backup-file, ACL or Gate D change.

Earlier: 2026-10-26, 16:45 Chicago (21:45 UTC). **Unused production accounts removed: 6 of 6 deleted, 3 accounts remain.** Lee authorized this. Each deletion went through the existing Global Admin hard-delete workflow on the live deployment, one account at a time. Each account was re-checked before deletion and verified in the database afterward. See "Gate D: unused production account cleanup".
- **Remaining:** Lee's Global Admin account, Lee's second account and one other agent account. Their profiles, memberships, agent settings and data are unchanged. Lee's Global Admin Auth row has only the one-time admin sign-in timestamps.
- **Integrity:** no orphan user references; business tables and storage byte-identical; the brokerage organization and settings records unchanged.
- **Sender notice:** not sent, by Lee's decision. The remaining agent account can still create Signings once the global flag is on. The all-sender acknowledgment is **not** complete; that exception must be resolved at activation.
- **Production unchanged otherwise:** `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`, 16 variables, no `NATIVE_SIGNING_ENABLED`, `autoAssignCustomDomains=false`, 152 migrations, disclosure READY, work and access suspended, 0 Signings. No email, invitation or code change.

Earlier: 2026-10-26, 16:30 Chicago (21:30 UTC). **Sender notice prepared for Lee's approval; not sent.** A read-only review of production accounts found 8 authorized sender accounts besides Lee's own `lee@` account. They are 7 other people plus Lee's second ordinary account. All 8 are ordinary members of the one active brokerage. Lee is the only organization administrator and the only Global Admin. There are no disabled or test accounts and no Transaction Coordinator delegations. See "Gate D: sender notice (prepared; awaiting Lee's approval)".
- **Local finding:** the backups parent folder again grants `CodexSandboxUsers` read access (the R49 residual recurred). Not changed; needs Lee's decision. *Update 17:40 Chicago: Lee accepted it as a local-access arrangement, not a blocker.*
- Production unchanged: no email, data, permission, configuration or deployment change. Native Signing off; work and access suspended.

Earlier: 2026-10-26, 16:15 Chicago (21:15 UTC). **Feature-off deployment of `main` `42dd7d5` is live in production.** With Lee's explicit approval for this deployment only, `vercel promote dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` ran 21:05:09–21:05:15 UTC. No rebuild, env, migration or database change.
- **Domains:** `forms.harbaughrealestate.com`, `harbaugh-forms.vercel.app` and the project production target are on `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`. Each login page embeds that id over HTTPS with HSTS. `autoAssignCustomDomains=false` before and after.
- **In production now:** Signing manager hydration #418 fix and the H-1 headers (`nosniff`, `X-Frame-Options: DENY`, `frame-ancestors 'none'`). The `/sign` CSP is unchanged.
- **Validation:** 50/50 header, fail-closed and worker checks and 81/81 smoke on each domain. Fill Form Download PDF saved a valid PDF on each domain. Scheduled Cron at 21:06:26, 21:08:26 and 21:10:26 UTC returned 503 `FEATURE_DISABLED`. 0 log errors, warnings or 500s. See "Gate D: feature-off production promotion".
- **Data:** only `auth.users` (smoke sign-ins) and `user_preferences` changed. 0 Signings, work items and delivery instructions. 152 migrations, disclosure READY, work and access suspended.
- **Still off:** `NATIVE_SIGNING_ENABLED` unset. No unsuspension or email. Rollback target: `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` (Ready). Not needed.

Earlier: 2026-10-26, 15:55 Chicago (20:55 UTC). **Feature-off production candidate validated and not promoted.** The candidate is Vercel's automatic Git build `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` of `main` `42dd7d5bc764928a53a64bc0954b9cc3084a00f2` (`https://harbaugh-forms-n8hmd37m1-lee-harbaugh-s-projects.vercel.app`). It was reused after the build was shown to be that exact verified commit with the current production environment. No new deployment was uploaded.
- **Result:** ready for a later manual promotion. Header, fail-closed, worker, and 81-check smoke validation passed. See "Gate D: feature-off production candidate".
- **Production domains unchanged:** `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` still serve `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, and each login page embeds that id. The project production target is unchanged. `autoAssignCustomDomains=false`.
- **Team alias:** the SSO-protected `harbaugh-forms-lee-harbaugh-s-projects.vercel.app` alias points at the candidate. That assignment happened when Vercel finished the automatic build, before these checks. The git-main alias does too.
- **Database:** 152 migrations, dry run up to date, disclosure READY, work and access suspended, 0 Signings. This check changed only the smoke sign-in timestamp and `user_preferences`.
- **Still off:** `NATIVE_SIGNING_ENABLED` is unset. No env, migration, unsuspension, email, or domain promotion.

Earlier: 2026-10-26, 15:20 Chicago (20:20 UTC). **H-1 resolved for initial activation: [PR #61](https://github.com/leeharbaugh/harbaugh-forms/pull/61) squash-merged into `main` as `42dd7d5bc764928a53a64bc0954b9cc3084a00f2`** (20:14:30 UTC, pinned to `a5080a3`, identical tree).
- **Validation:** comprehensive merge-boundary checks passed (see "Gate D: H-1 security headers"), with headers verified on built responses and browser framing refusal confirmed.
- **CSP deferral:** Lee approved deferring an enforced script/style CSP for the initial rollout. A report-only CSP and XSS-testing follow-up is recorded for before broader multi-user use.
- **Separate follow-up:** the `/auth/login?_rsc` 404s are header-less background fetches after logout, not a login failure.
- **Production unchanged:** `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, `autoAssignCustomDomains=false`, 16 variables, no `NATIVE_SIGNING_ENABLED`. Vercel's automatic build of `42dd7d5` (`dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`) is Ready and not promoted. The database is unchanged.
- **`main` now holds the #418 fix and the H-1 headers.** Neither is deployed.

Earlier: 2026-10-26, afternoon Chicago. **H-1 security headers: [PR #61](https://github.com/leeharbaugh/harbaugh-forms/pull/61) open, not merged.**
- **Change:** every response gets `nosniff`, `X-Frame-Options: DENY` and `frame-ancestors 'none'`, while `/sign` keeps its full CSP.
- **Validation:** browser enforcement confirmed; Fill Form, pdf.js rendering, the Signing ceremony, Prepare, templates and login pass.
- **Deferred:** script/style CSP is recommended for deferral for initial use, with residual risk recorded.
- **Pre-existing follow-up:** account switch on a production build shows `/auth/login?_rsc` 404 noise on unchanged `main` too.
- No production change. See "Gate D: H-1 security headers".

Earlier: 2026-10-26, 13:05 Chicago (18:05 UTC). **[PR #60](https://github.com/leeharbaugh/harbaugh-forms/pull/60) (Signing manager hydration #418) is squash-merged into `main` as `b0f8fbd4eda75aa9918ce433ea0afb6103614320`** (17:59:54 UTC, Lee authorized, conditional on validation).
- **Merge:** pinned to the validated head `f8e0f4d`. `main` had not moved from `6f0c041`, and the squash tree `c39c158` is identical to the PR.
- **Merge-boundary validation passed** (see "Gate D: Signing manager hydration #418"): all 58 unit suites (1,669 tests), all 21 dev validators (649 OK), 11 browser QA scripts, and the four R11 scripts on a `TZ=UTC` production build with 0 #418. It also covered `build:validate` with the flag on and off, audits, scans, `tsc`, ESLint and the diff check.
- **Cleanup:** the branch and worktree are cleaned up, and QA artifacts and the generated `AGENTS.md` are kept in `_audit_tmp/merge-2026-10-26-pr60/`.
- **Production unchanged:** both domains on `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, `autoAssignCustomDomains=false`, 16 Production variables, no `NATIVE_SIGNING_ENABLED`. Vercel's automatic build of `b0f8fbd` (`dpl_WqmpnjvYfhkNLsZLWm9Y5quzS2iQ`) is Ready and not promoted. The database is unchanged (152 migrations, disclosure READY, work and access suspended).
- **Hydration #418** is resolved on `main`. Production gets the fix only with a later approved deployment of `main`.
- **Deferred:** the Forms page lifecycle-history timestamp uses the same runtime-locale pattern, outside Native Signing. It is a separate follow-up.

Earlier: 2026-10-26, 11:20 Chicago (16:20 UTC). **Signing manager hydration #418: root cause confirmed and fixed in [PR #60](https://github.com/leeharbaugh/harbaugh-forms/pull/60) (not merged).**
- **Cause:** the dashboard and the Signings list formatted timestamps with the runtime's time zone during server rendering, so a UTC server and a Chicago browser disagreed (reproduced with React's diff).
- **Fix:** they now use the shared `formatTimestamp()` (America/Chicago with zone label).
- **Validation:** the four R11 browser scripts now exit 0 on a `TZ=UTC` production build with no hydration errors, and the focused unit suites, `tsc` and ESLint pass. See "Gate D: Signing manager hydration #418".
- No production change: still `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, 152 migrations, disclosure READY, Native Signing off and suspended.

Earlier: 2026-10-26, 10:37 Chicago (15:37 UTC). **Local backup-permission finding resolved.**
- **Change:** the private production-backup folder again grants access only to Lee's account, SYSTEM and Administrators. A read grant for the local Codex sandbox group was removed from the parent folder and verified across every subfolder and file. That grant was most likely added by Codex sandbox provisioning; no workflow needed it.
- **Integrity:** all backup files are byte-identical and readable by Lee. The Gate A manifest and the database dump's restore table of contents verify, the recovery-key blobs still decrypt under Lee's account, and the encrypted OneDrive copies are present and untouched.
- **Record:** the original permissions are kept privately for reference.
- **Follow-up:** re-check the folder's permissions before each backup-sensitive gate, because sandbox provisioning may re-add the grant. Details are in `security.md` R49.
- No production, deployment, database, flag or email change.

Earlier: 2026-10-26, 10:17 Chicago (15:17 UTC). **Gate D disclosure publication done.** With Lee's explicit approval, production `eetonalyyyssvkyfdoxh` received exactly the two approved migrations from `main` `6f0c041`, at 15:14:44–15:14:47 UTC: `20261025120000_native_signing_esign_disclosure_2026_10_25` and `20261025130000_native_signing_esign_disclosure_2026_10_25_production_ready`.
- **Disclosure:** the current production disclosure is `esign-disclosure-2026-10-25-production-ready`, `is_production_ready = true`, SHA-256 `802ad62180563777d229749ec6988036a42ee92824dbf41f07033e43a672da98`. The production readiness check reports the disclosure READY.
- **Unchanged:** of all 111 tables, only the disclosure table (5 → 7 rows) and the migration history (150 → 152) changed. Earlier disclosure rows are unchanged apart from the 2026-10-22 `superseded_at`; consent and business data are untouched.
- **Backup:** no fresh backup was needed. Business data matched the last Gate C snapshot, and the only changes since the Gate A backup were documented and approved. The Gate A backup re-verified intact, and the disclosure table was exported first.
- **Still off:** Native Signing is off, work and access are suspended, and both domains stay on `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`. No deployment, env, flag, unsuspension, email or Signing.
- **Local discrepancy for Lee:** the private backup folder grants read access to a local sandbox group beyond the documented owner-only ACL. It was not changed. See `security.md` R48. *Resolved 10:37 Chicago (`security.md` R49).*
- Next Gate D steps need separate approval (see "Remaining Gate D steps").

Earlier: 2026-10-26, 10:00 Chicago (15:00 UTC). **[PR #59](https://github.com/leeharbaugh/harbaugh-forms/pull/59) is squash-merged into `main` as `6f0c041d1eef6df9d3fc8250791d8428218c4020`** (14:55:48 UTC, Lee approved).
- **Merge:** pinned to the validated head `85fa553`. Both GitHub checks passed, `main` had not moved from `23607be`, and the squash tree (`71b339c`) is identical to `85fa553`, so no regression rerun was needed.
- **Cleanup:** the feature branch is deleted locally and on GitHub, and the `harbaugh-forms-esign-1025` worktree is removed (its development env and CLI link copies deleted first). Its QA artifacts and generated `AGENTS.md` are kept in `_audit_tmp/merge-2026-10-25-pr59/`.
- **Production unchanged:** both domains and the project production target are on `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` and `autoAssignCustomDomains=false`. Vercel's automatic Git build of `main` (`dpl_Dt5tWjNJcBvQ1yhRfBeGo2BQQEcB`, `6f0c041`) is Ready and not promoted. No migration, env, flag, unsuspension or email. Native Signing is off, with work and access suspended.
- **Pending production migrations (from the Gate C record of 150 applied, latest `20261022130000`; confirm by dry run):** exactly `20261025120000_native_signing_esign_disclosure_2026_10_25` and `20261025130000_native_signing_esign_disclosure_2026_10_25_production_ready`. Applying them is the disclosure publication step and needs Lee's separate approval. See "Gate D: production-ready disclosure" → "Remaining Gate D steps".

Earlier: 2026-10-26, 00:07 Chicago (05:07 UTC). **PR #59 passed merge-boundary validation on `85fa553` and is ready for Lee's merge approval. It is not merged.**
- Lee approved the `esign-disclosure-2026-10-25` wording exactly.
- Two procedure corrections were made in documentation only. In-person participants without email are notified by sender-managed phone or direct contact and stay in the list, the log and the release gate. The consent checkbox is described as the application's affirmative consent and capability acknowledgment, not as a proven E-SIGN access demonstration; the PDF demonstration and legal review remain deferred.
- Results: all 58 unit suites (1,667 tests), all 21 dev validators, 11 browser QA scripts (one environmental combined-refresh timeout, diagnosed and rerun clean), `build:validate` flag on and off, audits and scans pass. Historical consent evidence is unchanged.
- Production unchanged: no merge, migration, deployment, flag, unsuspension or email. See "Merge-boundary validation" under "Gate D: production-ready disclosure".

Earlier: 2026-10-25, 22:55 Chicago (2026-10-26 03:55 UTC). **PR #59 is ready for merge-boundary validation; the disclosure publication blockers are resolved.**
- **Wording:** Lee approved `esign-disclosure-2026-10-25`.
- **Publication method:** PR #59 now also republishes that text byte for byte as the new production-ready version `esign-disclosure-2026-10-25-production-ready` (same SHA-256 `802ad621…da98`). It uses a guarded, data-only migration that records the same rows in every environment and changes no existing row except `superseded_at`.
- **Readiness check:** READY now requires the current version itself to be production-ready.
- **Development:** applied there only. Unit tests, a scratch-database migration test, the dev validators and the ceremony and withdrawal browser QA pass.
- **Procedures:** a manual technical-change release procedure is adopted, and a sender notice (free paper copies, withdrawal, technical-change cooperation) is prepared for Lee to send before global activation. No notification or onboarding feature.
- Production unchanged: no migration, deployment, flag, unsuspension or email. Publication needs Lee's approval after merge.

Earlier: 2026-10-25, 21:35 Chicago (2026-10-26 02:35 UTC). **Disclosure candidate `esign-disclosure-2026-10-25` prepared; production publication blocked pending Lee's approvals.**
- **Candidate:** [PR #59](https://github.com/leeharbaugh/harbaugh-forms/pull/59), not merged. It contains Lee's approved withdrawal-fee sentence and technical-change paragraph, with all other text unchanged. SHA-256 `802ad62180563777d229749ec6988036a42ee92824dbf41f07033e43a672da98`, `is_production_ready = false`. Applied to development only, with consent evidence unchanged. Focused unit tests, the dev validators and the ceremony and withdrawal browser QA pass.
- **Durable policy:** every Native Signing sender, in every organization, provides requested paper copies without charge. The decision is recorded, with no Lee-only or fee feature.
- **Blockers:** the existing technical-change release rule cannot ensure the notice the new paragraph promises (in-person-only participants, completed Signings, and cancellation emails without a sender message). The production-ready publication path also needs an approved design. See "Gate D: production-ready disclosure (pending Lee's approval)".
- Production unchanged: Native Signing off, work and access suspended, no deployment, migration, env, flag or email. Hydration `#418` is still a separate open item.

Earlier: 2026-10-25, 20:40 Chicago (2026-10-26 01:40 UTC). **Gate D continues with the disclosure review. R11 is closed as PASS** on production source `23607bed0866356f59b5e7f3817158d0aab7fb69` (`security.md` R47 supersedes R46's INCOMPLETE for the authenticated runtime gaps). Nothing else in Gate D has started.
- **Disclosure review (read-only).** Lee is reviewing the exact text of `esign-disclosure-2026-10-22` before he approves production use. It was retrieved from migration `20261022130000` on `main`. Its SHA-256, recomputed independently from the CR-stripped migration body, equals the pinned `902d216bdececa5f6b7d2e54bc7698bce6dadbeb46619c41ba14efbf9f8a1617` (4,037 characters, LF, no trailing newline). It is current with `is_production_ready = false` in development and, per Gates B and C (not re-queried today), in production, where 0 of 5 versions are production-ready and the readiness check reports `BLOCKED: PRODUCTION_DISCLOSURE_NOT_READY`. No disclosure text was changed and no version was created or published. A local exact-text copy is in `_audit_tmp/gate-d-disclosure-review-2026-10-25/` (gitignored). See "Gate D: production-ready disclosure (pending Lee's approval)" below.
- **New pre-live-use UI item: React hydration error `#418` on the Signing manager page.** This is a focused UI investigation, not a security assessment. See "Gate D: Signing manager hydration #418 (open)" below.
- Production unchanged: `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` live, Native Signing off, work and access suspended. No deployment, env, migration, flag, Cron, disclosure, unsuspension or email.

**R11 authenticated runtime follow-up (2026-10-25 Chicago / 2026-10-26 UTC): PASS on production source `23607be`.** The foreign packet-editor alert was a broad-marker test-harness false alarm: foreign roles saw a generic 200 shell with no owner data; their packet/document reads and updates affected zero rows, PDF download returned 404 and overwrite 403. Focused development-only browser tests exercised live Signing entry/session, participant and manager isolation, revoked and expired session access, completed and archived artifacts, and consent withdrawal without a confirmed authorization vulnerability. Four broad browser QA scripts completed their security assertions but exited nonzero at a separate React hydration `#418` noise check; that UI observation remains open. The R11 security verdict is PASS; the previous independent INCOMPLETE review is superseded for these gaps. Native Signing remains off and work/access suspended in production. No Gate A–C state changed. Private evidence: `security.md` R47 and `_audit_tmp/r11-2026-10-25/runtime-coverage/` in the assessment checkout.

Earlier: 2026-10-26, early (UTC). **Gate D started, limited to R11. R11 passed its pre-activation acceptance criterion** (0 High / 0 Critical; no confirmed vulnerability). The scan ran in development only, against a production-mode build of `main` `23607be`. One Medium hardening item (missing security headers on workspace and auth pages) is recommended, not required. No other Gate D activity has started.
- Production unchanged: `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` live, Native Signing off, work and access suspended, no env, schema, flag, deployment or Cron change. See "Gate D: R11 authenticated security assessment" below.

Earlier: 2026-10-25, 23:40 UTC. **Gate C passed.** With Lee's explicit approval, `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` (from `main` `23607bed0866356f59b5e7f3817158d0aab7fb69`) was promoted to production at 23:27:08 UTC. Both domains serve it.
- Post-promotion: 81/81 smoke on each domain and 28/28 fail-closed checks on each domain. The scheduled `*/2` Cron runs (23:28:26, 23:30:26, 23:32:26) authenticated and were refused with `FEATURE_DISABLED`, processing no jobs. 0 log errors. Production business data is unchanged apart from smoke sign-in metadata.
- Native Signing is off, work and access are suspended, `autoAssignCustomDomains=false`, and no migration, env, disclosure or Supabase SMTP change was made. Rollback target: `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` (Ready).
- Gate D has not started; it needs Lee's approval. See "Gate C: production configuration", section 6.

Earlier: 2026-10-25, evening. Gate C validation passed. Production email configuration is complete, and the replacement candidate `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` (from `main` `23607be`) is validated and not promoted. The last Gate C step, manual promotion, needs Lee's separate explicit approval.
- Email: `RESEND_API_KEY` is the sending-only Signing key from the original Resend account (confirmed as a restricted key without sending). `SIGNING_EMAIL_REPLY_TO=lee@harbaughbrothers.com`; `SIGNING_EMAIL_FROM` is unchanged. Supabase Auth SMTP is untouched.
- Candidate: 28/28 fail-closed checks. Both worker routes return 401 for every bad credential; the real `CRON_SECRET` reaches the worker, which refuses with `FEATURE_DISABLED`. The 81/81 smoke passed, runtime logs show 0 errors, and no production data changed beyond the smoke sign-in.
- Production unchanged: Native Signing off, work and access suspended, both domains on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, `autoAssignCustomDomains=false`. See "Gate C: production configuration" below.

Earlier: 2026-10-25, afternoon. [PR #58](https://github.com/leeharbaugh/harbaugh-forms/pull/58) is squash-merged into `main` as `23607bed0866356f59b5e7f3817158d0aab7fb69` (2026-10-25 19:26 UTC), with Lee's approval, after full merge-boundary validation passed.
- The merge was pinned to the validated head `4a72f81`. Both GitHub checks passed, `main` had not moved from `b6e0531`, and the squash tree (`f9f8076`) is identical to `4a72f81`.
- The two internal Signing worker routes now reach their own secret checks instead of the login redirect. Signing emails support an optional `SIGNING_EMAIL_REPLY_TO`.
- Gate C is still in progress. Lee has moved `send.harbaughrealestate.com` into the original Resend account (the Supabase Auth SMTP account), where it shows Verified. Next: Lee's dedicated sending-only Signing key, `RESEND_API_KEY` and `SIGNING_EMAIL_REPLY_TO` in Vercel Production, and a rebuilt candidate from `23607be`.
- Production unchanged: Native Signing off, work and access suspended, both domains on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, no migration, env, Resend or Supabase SMTP change. Vercel's automatic Git build of `main` (`dpl_7zPBsSRhTpXwRLGk8Bp9dbkng3q7`) was not promoted; `autoAssignCustomDomains` is `false`. See "Signing worker route authentication and email Reply-To" and "Gate C: production configuration" below.

Earlier: 2026-10-25, midday. Gate C is in progress and not passed. Production configuration and a feature-off deployment candidate are validated. Email configuration is paused, by Lee's decision, while he moves `send.harbaughrealestate.com` into the original Resend account. One code finding blocks Gate D: the login proxy intercepts the internal Signing worker routes.
- The backup passphrase is in Lee's password manager, verified by a MATCH check.
- Fresh production Signing keys and secrets are installed in Vercel Production, with an encrypted recovery copy. `SIGNING_EMAIL_FROM` is set; `RESEND_API_KEY` is not.
- Candidate `dpl_EY7ajHuizRM1rEGe4zhvzjGVQrYL` from `main` `b6e0531` (uploaded source identical) passed 21 fail-closed checks and an 81-check smoke, and was not promoted.
- Native Signing is off, work and access are suspended, and both domains are still on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`. See "Gate C: production configuration" below.

Earlier: 2026-10-23, late night (2026-10-24 03:08 UTC). Gate B passed. With Lee's approval, production `eetonalyyyssvkyfdoxh` received exactly the 39 reviewed migrations from `main` `b6e0531` (`--include-all`). Signing work and access are suspended, with a fresh access epoch. Native Signing remains off.
- Before the push, the Gate A backup was copied encrypted (7-Zip AES-256) to Lee's OneDrive and verified by downloading and decrypting it. The full push was rehearsed on an isolated restored copy.
- Production now has 150 migrations, and the existing data is intact. Only Packet 12 changed (`INACTIVE` to `ACTIVE`, approved), plus the new `signing-artifacts` bucket.
- No deployment, env, Cron, email or feature change. Both domains still serve `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`.
- Interim effect until Gate C deploys `main`: the live Packet edit form still offers "Inactive", and saving it now fails.
- Gate C is not started. See "Gate B: production migration" below.

Earlier: 2026-10-23, night (2026-10-24 UTC). Gate A (production verification and backup) is done on `main` `b6e0531` and is a conditional pass. Nothing in production was changed.
- Production `eetonalyyyssvkyfdoxh` has 111 applied migrations with no drift. Exactly 39 are pending (37 Native Signing plus the two Packet migrations), and the push needs `--include-all`.
- A complete database dump and a copy of all 85 Storage objects are stored privately outside Git. The dump was restored into an isolated local Postgres and verified row for row.
- Production is not Lee-only: 9 active accounts in one brokerage, and `NATIVE_SIGNING_ENABLED` is global. Lee must decide how to restrict Signing before Gate D.
- Gate B is not started and needs Lee's approval. See "Gate A: production verification and backup" below.

Earlier: 2026-10-23, late night. [PR #56](https://github.com/leeharbaugh/harbaugh-forms/pull/56) (manager-recorded participant consent withdrawal and disclosure 2026-10-22) is squash-merged into `main` as `a267cb2b7cfa68f6524a85cfdc254de5e1fc84da` (2026-10-24 01:44 UTC), with Lee's approval.
- The merge was pinned to the validated head `38a7579`. Both GitHub checks passed and `main` had not moved from `da5f011`. The squash commit's tree (`bb15045`) is identical to `38a7579`.
- `main` now carries dev-only migrations `20261022120000` (withdrawal) and `20261022130000` (disclosure publication), unchanged and last in order; Native Signing inventory 37. `esign-disclosure-2026-10-22` (fingerprint `902d216b…1617`) is current in development and not production-ready.
- Production is untouched. No production migration, secret, env or Supabase change; Native Signing still off. Vercel's automatic Git build of `main` (`dpl_556kJmTwiD4haw9KESFsDNvzrUkE`) was not promoted; `autoAssignCustomDomains` is `false`, and both production domains still serve `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`. Gate A paused.
- Next work starts from `main`. Production rollout gates A–E in "Production rollout preflight" still apply.

Earlier: 2026-10-23, night. [PR #56](https://github.com/leeharbaugh/harbaugh-forms/pull/56) (`feat/signing-consent-withdrawal`) synchronized with patched `main` `da5f011` (Next.js 16.4.1) by merge commit `0b7ea67` (no rebase or squash). Only `project_status.md` conflicted; both histories are kept.
- Full merge-boundary revalidation on Next.js 16.4.1 passed with no findings: all 58 unit suites, all 21 dev validators, withdrawal and all established Signing browser QA, `tsc`, targeted ESLint, `build:validate` (flag on and off), audit, `git diff --check`. See "Merge-boundary revalidation on Next.js 16.4.1" under "Participant consent withdrawal (2026-10-22)" below.
- Historical consent evidence unchanged (5 disclosure versions, 243 consent records, 26 `CONSENT_ACCEPTED` events). `esign-disclosure-2026-10-22` (fingerprint `902d216b…1617`) is current in development and not production-ready; migrations `20261022120000` / `20261022130000` unchanged.
- Production untouched: both domains on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, `autoAssignCustomDomains=false`, Native Signing off, no migration, env or Supabase change. PR #56 is ready for Lee's squash-merge decision; not merged.

Earlier: 2026-10-23, evening. Next.js 16.4.1 security update (GHSA-2464-fhr4-w9xw, GHSA-673q-mjm6-r5xr, GHSA-p3m5-59mp-jv5r).
- Production runs `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` from hotfix `614cfe6` (`hotfix/next-16.4.1-prod` = production `3e5eaa3` + dependency change only): Next.js 16.4.1, Sharp 0.35.5, React server-component runtime `19.3.0-canary-278794d7-20261002`. Promoted 2026-10-23 21:38 UTC with Lee's approval; both domains verified; `autoAssignCustomDomains` still `false`; rollback `dpl_E9HTxf45epr8ckKifivWCPNgpFAU`.
- **Corrected history:** before this hotfix production ran Next.js 16.3.6 / Sharp 0.35.4 / `source-map-js` 1.2.1 (`3e5eaa3`), not 16.3.8. PR #53's versions were never deployed on their own. A 2026-10-22 note on the PR #56 branch that says `next@16.3.8` was in production is wrong.
- `main` has the same Next.js 16.4.1 lockfile entries: [PR #57](https://github.com/leeharbaugh/harbaugh-forms/pull/57) (`security/next-16.4.1`, pinned to reviewed head `7c4fc0e`) squash-merged into `main` as `d638e42` on 2026-10-23 23:23 UTC with Lee's approval; squash tree identical to `7c4fc0e`. Vercel's automatic Git build of `main` (`dpl_H3CSvU8TNTcgGtkCndXHWAfocPRe`) was not promoted; both domains stay on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`. Native Signing is still off in production; no production Supabase, migration, env or Signing change. PR #56 is untouched and needs a sync with patched `main` plus its own merge-boundary validation. See "Next.js 16.4.1 security hotfix" below.

Earlier: 2026-10-22, late night (branch `feat/signing-consent-withdrawal` from `main` `744384e`; PR opened for merge review, not merged).
- Manager-recorded participant consent withdrawal is complete and passed merge-boundary validation in development.
- Disclosure `esign-disclosure-2026-10-22` (fingerprint `902d216bdececa5f6b7d2e54bc7698bce6dadbeb46619c41ba14efbf9f8a1617`, Lee-approved, not counsel-approved) is current in development and not production-ready.
- Dev-only migrations `20261022120000` and `20261022130000`; Native Signing inventory 37.
- **Separate finding (resolved 2026-10-23):** critical Next.js advisories published 2026-10-22 (fixed in 16.4.1) affected `main` (16.3.8) and production. Production actually ran 16.3.6, not 16.3.8 as this note first said. Fixed by the 16.4.1 production hotfix and PR #57; not part of this PR.
- Production untouched, Native Signing off in production. See "Participant consent withdrawal (2026-10-22)" below.

Earlier: 2026-10-22, evening (read-only production rollout preflight on `main` `744384e`; nothing applied, deployed or configured). Production is not ready for real Signing. See "Production rollout preflight (2026-10-22)" below and the 2026-10-22 rollout-policy decision.

Earlier: 2026-10-22, afternoon. [PR #55](https://github.com/leeharbaugh/harbaugh-forms/pull/55) (Native Signing electronic consent disclosure) is squash-merged into `main` as `2c4c270f7bcb256882abb70da83554e32ff53e0f`, with Lee's approval.
- The merge was pinned to the validated head `dbeabb37d7cb8cc5ea0a3151e0294c4f48044646`. Both GitHub checks passed and `main` had not moved from `444fd98`. The squash commit's tree (`c9954d4`) is identical to `dbeabb3`.
- `main` now carries three non-production-ready disclosure migrations (`20261019120000`, `20261019150000`, `20261020120000`; Native Signing inventory 35). `esign-disclosure-2026-10-20` (fingerprint `ac7de88c…d9b`, Lee-approved, not counsel-approved) is current in development only.
- Production is untouched. No production migration was applied, Native Signing is still off, no deployment was promoted, and no production configuration changed. Vercel `autoAssignCustomDomains` is `false`, and both production domains still serve `dpl_E9HTxf45epr8ckKifivWCPNgpFAU`. Gate A paused.
- Next work starts from `main`. The production blockers in "PR #55 merge-boundary validation" below still apply.

Earlier: 2026-10-21, night (PR #55 merge-boundary validation). All merge-boundary validation passed, with environment findings classified and none waived. See "PR #55 merge-boundary validation" below.

Earlier: 2026-10-20, morning (PR #55 continued from `ee3c2c2`). Disclosure `esign-disclosure-2026-10-20` was published to development by data-only migration `20261020120000`, current but not production-ready, and the consent checkbox now reads the reviewed wording exactly. See "Electronic consent disclosure 2026-10-20" below.

Earlier: 2026-10-19, afternoon (PR #55 completion). The revised disclosure `esign-disclosure-2026-10-19-revised` (Lee's approved Paper copies, What you need email line, and Keeping your records wording) was published to development by data-only migration `20261019150000`, not production-ready. Production now treats consent to any non-production-ready version as ineligible. See "Electronic consent disclosure revision and production eligibility" below.

Earlier: 2026-10-19 (branch `feat/signing-electronic-consent-disclosure` from `main` `444fd98`). The electronic records and signatures disclosure `esign-disclosure-2026-10-19` replaces the development placeholder. Consent is now an unchecked checkbox with Continue disabled until checked, with download, print and reopen-later, and it stays bound to the version accepted. Dev-only data migration `20261019120000`, published not production-ready pending counsel review. Production untouched, Native Signing off in production, Gate A paused. PR #54 (participant package re-hash) is merged as `444fd98`. See "Electronic records consent disclosure" below.

Earlier: 2026-10-18 (pre-production hardening branch `security/signing-participant-package-rehash` from `main` `889e138`). Participant completed-package downloads now re-verify the stored artifact bytes (SHA-256 and byte size) before serving, matching the manager route. No migration. Production untouched, Native Signing off in production, Gate A paused. See "Participant completed-package integrity" below.

Earlier: 2026-10-17, evening. [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (Native Signing manager QA, ceremony, archive, cancellation, and placement templates) is squash-merged into `main` with Lee's approval, after final validation of its last code head `554dab8` against unchanged `origin/main` `a15bbb5`.
- Production is untouched: no production Supabase migration, Storage, Auth or env change, and Native Signing is still off in production.
- No Vercel deployment was promoted. Custom domains stay on `dpl_E9HTxf45epr8ckKifivWCPNgpFAU`, and Auto-assign Custom Production Domains stays disabled.
- Gate A is paused.
- Next work starts from `main`. See "PR #46 merged" below.

Earlier: 2026-10-17, late afternoon (PR #46 Draft participant role-display cleanup. Canonical roles now live only in `role_code` and labels are relationship-only, so displays like Buyer · Seller are gone. A manager's Draft role change sets the new `role_overridden_at` marker, which stops Packet role sync. Dev-only migration `20261017120000`; Native Signing inventory 32. PR #46 still open and unmerged, Gate A paused, production untouched. See "Draft participant role-display cleanup" below.

Earlier: 2026-10-17, afternoon (PR #46 Placement Template QA follow-up. Packet roles now carry into Draft Signing roles: a direct role wins, and imported participants nobody edited follow later Packet role changes until Send. The template editor now shows the form version's mapped fields as on-by-default, pointer-free context. No migration. PR #46 still open and unmerged, Gate A paused, production untouched. See "Placement Template QA follow-up" below.

Earlier: 2026-10-17, morning (PR #46 Placement Template editor "Could not load" blocker investigated and closed. The source code was correct; Lee's long-running dev server was serving a stale route for the editor PDF. Template-mode error copy is now specific, and the validator and browser QA now exercise the editor PDF itself. No migration. PR #46 still open and unmerged, Gate A paused, production untouched. See "Placement Template editor load blocker" below.

Earlier: 2026-10-16 (PR #46 Placement Template QA stabilization from Lee's five manual QA findings. Forms list Actions menu; Global Admin may manage a private Form owner's Personal template with explicit owner labeling; Login and Packet Edit soft-nav pending-state fixed via shared mount reset; Packet Contact role AGENT added. Dev-only migration `20261016120000`. PR #46 still open and unmerged, Gate A paused, production untouched. See "Placement Template QA stabilization" below.

Earlier: 2026-10-14, evening (PR #46 Signing Placement Templates tranche implemented and browser-QA'd in development.
- Agents can keep a Personal template, and organization admins an Organization template, of Signature, Initials, Date, Printed Name and Checkmark placements for one exact form version, edited in the Prepare Documents editor with signer slots such as Buyer 1.
- In Prepare Documents, a manager explicitly reviews and applies the template. The review shows slot-to-participant mapping and unresolved slots, and applied placements become ordinary editable Draft placements.
- A Personal template fully replaces the Organization template. Templates can be copied from another version, with a review warning.
- New dev-only migration `20261014120000`. PR #46 still open and unmerged, Gate A paused, production untouched. See "Signing Placement Templates tranche" below.

Earlier: 2026-10-14, afternoon (PR #46 sandbox email inspection: a manual cancellation in development now leaves the exact sandboxed email in `_audit_tmp/signing-email-sandbox/`. This needed a small dev-only code change; previously the sandbox discarded the body. No migration, production untouched, Gate A paused. See "Sandbox email inspection" below. Earlier: 2026-10-13, morning (PR #46 cancellation emails tranche implemented and browser-QA'd in development. Cancel Signing now asks for a required "Internal cancellation reason", which is saved in Signing history and never emailed, and an optional "Message to participants". It emails every invited participant after commit. Eligibility comes from invitation history, so finished, revoked-link, replaced-link and archived participants are included; Draft and in-person-only participants are not. The email has no link and makes no legal claim. Delivery uses the existing instruction / outbox / attempt architecture, is retried, never changes lifecycle, and sends at most one email per participant. New dev-only migration `20261013120000`. PR #46 still open and unmerged, Gate A paused, production untouched. See "Cancellation emails tranche" below. Earlier: 2026-10-12, night (PR #46 Archive Signing tranche implemented and browser-QA'd in development. Archive is organizational state (`signings.archived_at`), not lifecycle. Any lifecycle state can be archived and unarchived. The Signings list hides archived Signings unless "Show archived" is selected. Archiving an In Progress Signing revokes every participant link, entry session, in-person handoff and open ceremony session in one transaction, and unarchiving never restores them (managers Replace links to resume). New dev-only migrations `20261012120000` and `20261012120100`. PR #46 still open and unmerged, Gate A paused, production untouched. See "Archive Signing tranche" below. Earlier: 2026-10-12, evening (Stage 1 / Stage 2 npm scripts now run under `tsx`, and `participant-link-qa.test.ts` runs in the Stage 4 suite; all 54 `test:*` scripts pass on PR #46. Earlier the same afternoon: dependency-security PR #53 squash-merged to `main` as `a15bbb5`: Next.js 16.3.8, sharp 0.35.5, source-map-js 1.2.2, `npm audit --omit=dev` 0. PR #46 synced with patched `main` by a merge commit and fully revalidated; see "PR #46 synced with patched main" below. PR #46 still open and unmerged, Gate A paused, production untouched. Earlier: 2026-10-12, afternoon (PR #46 combined-package refresh tranche implemented and browser-QA'd in development. The combined signed package stays a post-Complete convenience artifact. An open manager dashboard now shows "Combined signed package — Preparing…" when it reaches Complete before the package exists, keeps refreshing every 20 s, and swaps in View / Download when the package is verified, with no reload or navigation. The watcher stops once completed artifacts settle. No migration. PR still open and unmerged, Gate A paused, production untouched. See "Combined-package refresh tranche" below. Earlier: 2026-10-11, night (PR #46 completed-document access tranche implemented and browser-QA'd in development. On a Complete Signing, managers with existing Signing authority see "Completed documents" at the top of the dashboard: each signed document, the audit certificate and the combined package once generated, each with View (full-screen read-only viewer, Fit Width / Fit Page / zoom) and Download. Both serve the same immutable, re-hashed finalization artifact through one authorized server route. A fingerprint mismatch is refused, and Draft, In Progress, Declined and Cancelled show and serve nothing. No migration. PR still open and unmerged, Gate A paused, production untouched. See "Completed-document access tranche" below. Earlier: 2026-10-11, evening (PR #46 ceremony-regression tranche implemented and browser-QA'd in development. Applied Initials, Date Signed and Signature show their full text inside the stored field box at every zoom, with no ellipsis, and the completed PDF uses the same fit. Your fields docks from one measured width (1024px and up) and is otherwise a keyboard-accessible drawer, with no dead zone and no horizontal scroll at any of 13 widths from 1440 to 390. A long-open manager Signing page now shows Declined (naming who declined), Cancelled and Complete without a reload: authorized polling every 20 s while In Progress, plus a refresh on tab focus or visibility. No migration. PR still open and unmerged, Gate A paused, production untouched. See "Ceremony-regression tranche" below. Earlier: 2026-10-11, afternoon (PR #46 ceremony UX tranche implemented and browser-QA'd in development. Start signing records the read-only Signing name and derived, non-editable initials. The PDF fills the screen with Fit Width / Fit Page / zoom. Guidance goes to the first required field and, only after the server accepts each mark, to the next one or to Finish. Your fields navigates spatially. Finish and done wording separate the participant's part from Signing completion. Leave for now and Decline to sign are QA'd end to end. E-sign consent is now enforced on the server (security finding, fixed). No migration. PR still open and unmerged, Gate A paused, production untouched. See "Ceremony UX tranche" below. Earlier: 2026-10-10, afternoon (PR #46 toolbar tranche implemented and QA'd in development. The auto-add notice shows names, not "[object Object]", and stays one-time. Prepare Documents places with explicit one-shot tools (Signature, Initials, Date, Printed Name, Checkmark) instead of a Field type dropdown, and choosing a participant arms nothing. Link to is removed: Dates link to the nearest source at placement, a selected Date outlines its source, and relinking is delete-and-replace. No migration. PR still open and unmerged, Gate A paused, production untouched. See "Toolbar tranche" below. Earlier the same day: PR #46 polish tranche implemented and QA'd in development. The "Added from the source Packet" notice now shows once and is acknowledged only after the browser displays it. Date Signed links automatically to the nearest Signature or Initials on the hovered page, with Link to as an explicit override. Send readiness updates from the server within about 2 seconds of each placement change, instead of after a 12–14 s reload. New dev-only migration `20261010120000`. PR still open and unmerged, Gate A paused, production untouched. See "Polish tranche" below. Earlier: 2026-10-09, evening (PR #46 Packet lifecycle cleanup implemented and QA'd in development. Packets are ACTIVE or DELETED only, and the unintended INACTIVE state is gone from the database constraint, types and UI. Dev Packet #12, the only INACTIVE Packet, was normalized to ACTIVE. New dev-only migration `20261009140000`. PR still open and unmerged, Gate A paused, production untouched. See "Packet lifecycle cleanup" below. Earlier the same day: PR #46 correctness tranche implemented and QA'd in development. Create Signing eligibility now comes from one server helper, and ineligible Packets show a disabled control with the reason. The Packets list and the selector agree: Inactive is listed, and only Deleted waits for Show deleted. Opening a Draft Signing completes Packet auto-add and identity sync before the first paint. Signing rename works in every lifecycle state and records a history event. New dev-only migration `20261009130000`. PR still open and unmerged, Gate A paused, production untouched. Next after Lee's approval: the separate dependency-advisory PR from `main`. See "Correctness tranche" below. Earlier: 2026-10-08, late (PR #46 Draft polish tranche implemented and QA'd in development: Packet parties auto-add while Draft with per-Signing removal suppression and Restore; linked participant identity live from Contact / profile / brokerage profile while Draft and canonized at activation, with Cancel + new Signing as the only post-activation correction; Date Signed click-to-link; Copy enters paste mode immediately; new fields anchor at the click's left edge. New dev-only migration `20261009120000`. PR still open and unmerged, Gate A paused, production untouched. See "Draft polish tranche" below. Earlier the same day: PR #46 Draft-preparation tranche implemented and QA'd in development: additive Add from Packet, participant roles, Include me / Include broker, Initials-linked Date Signed, click-anchored paste, Printed Name and Checkmark prepared content, Quick Fields removed; new dev-only migration `20261008120000`; PR still open and unmerged, Gate A paused, production untouched; see "Draft-preparation tranche" below. Earlier, 2026-10-05: PR #46 document-visible participant ceremony + read-only typed Signature implemented and browser-QA'd in development; ready for Lee's re-QA; PR still open and unmerged, Gate A paused, production untouched; new upstream `npm audit` advisories (source-map-js / postcss, braces) recorded for a separate dependency PR, see "Lee's manual QA findings and document-visible ceremony tranche" below. Earlier, 2026-10-02: PR #46 brought up to date with `main` `7733493` by merge commit `8769993` (Next.js 16.3.6, no conflicts left, full revalidation and ceremony browser regression pass); PR still open, awaiting Lee's manual re-QA, manager completed-document access is a pre-production blocker, see "PR #46 merged with current main" below; Native Signing participant ceremony QA complete on PR #46 at `3f92e48`: four ceremony defects fixed; packet Created/Updated timestamps fixed to Central time with CDT/CST, PR #52 squash-merged to `main` as `7733493`, live in production via hotfix `3e5eaa3` (= `c25e4c3` + PR #52 code only), deployment `dpl_E9HTxf45epr8ckKifivWCPNgpFAU`, rollback `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`; dev-only `brace-expansion` advisories remediated by lockfile-only PR #51, squash-merged to `main` as `edfc5a7`, full lockfile audit clean, not deployed (dev-only, no production effect); admin-page React #418 hydration fix live in production via hotfix `c25e4c3` (= `2a92d82` + fix), deployment `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`, rollback `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf`; PR #50 squash-merged to `main` as `c2a490a` on 2026-10-02; Next.js 16.3.6 security patch for GHSA-vcvr-r3jv-pc5j is live in production via hotfix `2a92d82` (= `a87b1aa` + dependency change only; deployment `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf`); PR #49 squash-merged to `main` as `9f00a80` on 2026-10-02. Earlier, 2026-09-30: Native Signing development and QA remain the active workstream; work paused briefly for the duplicate packet forms hotfix, now live in production. Resume Native Signing development/QA from the state recorded below. Production is running the isolated hotfix, not `main`; production Native Signing remains unavailable.)
## Current State

### Personalized footer cleanup completed (2026-10-31)

**Status:** COMPLETED (Lee approved), closing backlog items 7 and 10. Forms #2 TXR-1928 and #4 TXR-2509 were replaced on 2026-10-31 at 19:14–19:16 UTC, one at a time. PR #81 merged as `27f9fcb` before the work began.

**Baseline (read-only).**
- **Deployment:** production on `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` (`23457d9`) on both domains, with automatic domain assignment off. The fingerprint was identical to the post-promotion state.
- **Forms:** both Global, ACTIVE / PUBLISHED, with 0 active mappings and no earlier lifecycle events.
  - #2: `HomeInspection.pdf`, `340d69b5…`.
  - #4: `InfoAboutMinerals.pdf`, `9f368d4d…`.
- **Packet copies:**
  - #2: pf#11 (Lee) and pf#53 (Susan, already footer-free).
  - #4: pf#12, 29, 44 and 64 (Lee) and pf#54 (Susan, already footer-free).
- **Files and backups:** the cleaned files match their approved checksums. The existing encrypted backups decrypt to the current originals, and fresh encrypted backups were taken and verified.

**Preflight.**
- **Publish readiness** (the app's `validateFormForPublish`, simulated read-only before Unpublish): for each form, the only issue was `empty_mappings`. With the confirmation there were no issues, and there was no same-code conflict.
- **Content:** dry run of 2 footer blocks, block mode, 0 blocked or unsupported. Regeneration is byte-identical to the approved files (`5d57ec9e…`, `83675be9…`), with no pattern in extracted text or raw objects. The structure comparison passed, and the 2× pixels show 0 differences outside the footer boxes with the white fill covering nothing.

**Replacement as Lee (UI, one-time link revoked; one form at a time, #4 only after #2 was fully verified).**
- **Steps:**
  - Unpublish, then a check that the form is Draft with its source unchanged.
  - Replace PDF, with the new object's MD5 checked against the verified file.
  - Publish. The dialog showed "0 active field mappings", only the zero-mapping notice (no error-styled issue, no retire-previous choice), and Publish Form disabled. Ticking "Publish anyway with no field mappings" enabled it, and the server accepted.
- **After (both forms):**
  - ACTIVE / PUBLISHED, with the same ID, scope, code, name and revision;
  - the stored SHA-256 equals the verified file;
  - the original object is kept and byte-identical;
  - 0 mappings;
  - every packet copy byte-identical, with unchanged rows (#2: 2 copies; #4: 5).
- **Failures:** none, so no recovery was needed.

**All 33 affected templates (final production scan).** Every one is ACTIVE / PUBLISHED on its verified footer-free object (`*-footer-removed.pdf`). The redaction dry run and pdf.js extraction found 0 personal matches in each.
- **Pilot and batch:** #1, and the 29 TCPDF templates of 2026-10-30.
- **TXR-1506:** #54.
- **The last two:** #2 and #4.

Checksums are in the private `final-33.tsv`.

**Production integrity (whole-database and Storage fingerprint against the task baseline).**
- **Unchanged:** 73 of 76 tables, including:
  - `form_field_mappings` and `field_defaults`;
  - `packets`, `packet_forms`, `packet_contacts`, `field_instances`, `field_instance_mappings` and `packet_form_annotations`;
  - `contacts` and `properties`;
  - `user_agent_settings` and `brokerage_settings`;
  - every Signing table and `audit_events`.
- **Changed:**
  - `forms`: only #2 and #4.
  - `form_state_events`: the 150 earlier rows identical, plus FORM_UNPUBLISHED and FORM_PUBLISHED for each form.
  - `user_preferences`: Lee's UI column-width row, an incidental UI write.
- **Storage:** 133 objects before, 135 after; the 2 new objects are the cleaned templates. No pre-existing object changed: every packet copy, including Lee's copies and Susan's corrected copies, and every Signing artifact.
- **Deployment:** production stays on `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` on both domains, with `autoAssignCustomDomains=False`.

**Remaining.**
- **Items 7 and 10:** none.
- **Lee's own existing packet copies** still show his own footer, by decision. FINAL copies are never rewritten.
- **Avoid recurrence:** future Texas REALTORS® downloads must be cleaned before upload, using the same tool and procedure.

### Zero-mapping publishing production release (2026-10-31; live)

**Status:** LIVE (Lee approved). `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` (`23457d9`, PR #79) has been the production target since **2026-10-31 14:16:17 UTC**, serving `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app`.
- **Rollback target:** `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` (`1ebbca9`). No migration was involved, so a rollback is a promotion only.
- **Still open:** backlog item 7 until the zero-mapping workflow is verified with #2 and #4, and item 10 until both are cleaned.

**Before promotion (read-only).**
- **Candidate:** unchanged from validation (same ID, commit, URL and creation time), READY, production target, `main` at `23457d9`.
- **Live state:** both domains and the production target were on `dpl_DhZ5…`, and `autoAssignCustomDomains=false`. No environment variable had changed since 2026-10-29.
- **Forms #2 and #4:** PUBLISHED with 0 mappings.
- **Fingerprint:** the whole-database and Storage fingerprint is identical to the end of candidate validation.

**Promotion.**
- **Procedure:** the guarded procedure (`promote-candidate-r70.ps1`), from the empty neutral directory. The dry run passed every guard:
  - candidate READY, production target, built from `23457d9` on `leeharbaugh/harbaugh-forms` `main`, and belonging to the project;
  - `autoAssignCustomDomains=false`, with the expected live deployment on both domains;
  - one Sensitive Production `SUPABASE_SECRET_KEY`, and the candidate newer than it.
- **Run:** `vercel promote dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt --yes` succeeded in 4 s.
- **After:** production target and both aliases on `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt`, with `autoAssignCustomDomains=False`.

**Production verification (both domains).**
- **Security and fail-closed checks, 33/33:**
  - the login page embeds the new deployment ID;
  - headers and the exact sign-route CSP, and the pdf.js worker;
  - Cron and worker refuse missing, wrong and swapped secrets;
  - internal routes require login.
- **Participant checks, 8/8.**
- **Authenticated read-only smoke, 96/96:**
  - core routes, Settings agent and brokerage profiles (nothing saved), Forms, Packets and packet detail, Contacts, Collections, Properties;
  - Signings with their historical titles, and admin Signing controls (enabled, not suspended);
  - Next.js 16.4.1;
  - 0 HTTP 5xx and 0 page errors.

  Fill Form was not opened. The smoke's snapshots show field instances, packet #13, agent and brokerage profiles, and Signings unchanged.
- **Fix-specific check:** each domain serves the fixed Publish dialog code (shared `empty_mappings`, no `"EMPTY_MAPPINGS"`). The Forms editor opens TXR-1928 (#2) with its lifecycle panel (nothing clicked), and the check sent 0 non-GET requests.
- **Runtime logs since promotion:**
  - 0 error, warning or fatal entries;
  - the only 5xx are the participant checks' expected fail-closed `503` responses on `/sign/*`;
  - the scheduled `/api/internal/cron/signing-worker` returned 200 at 14:22:26 and 14:24:26 UTC.
- **Not exercised in production:** the Publish dialog itself, because there are no Draft forms and the task forbids unpublishing #2 or #4 to test it. Its first production use is the #2/#4 cleanup.

**Data integrity (whole-database and Storage fingerprint, before and after promotion and verification).**
- **Unchanged:** 75 of 76 tables, including `forms`, `form_field_mappings`, `packets`, `packet_forms` and `field_instances`; `user_agent_settings` and `brokerage_settings`; `signings`, `signing_events`, `signing_artifacts` and `signing_system_controls`.
- **Changed:** only `user_preferences` (Lee's single row, rewritten with list column widths when the smoke shows the Forms and Packets lists). This is an ordinary UI-preference write, not substantive data.
- **Storage:** 133 objects, none changed.
- **Forms #2 and #4:** still PUBLISHED with 0 mappings, on their original objects.

**Documentation merge.**
- **PR #80:** merged as `c5f5e23` after verification.
- **Network failure on the first attempt:** a GitHub TLS timeout and connection reset stopped the merge, but the unconditional command chain still removed the docs worktree and deleted its local branch. Nothing was lost, because the branch was fully pushed. The retry used failure guards.
- **Automatic build:** the merge's production-target build `dpl_Bd1Edn8vNassB4SYJmo6JESyzbUe` was **not promoted**.

*Update 2026-10-31: done; see "Personalized footer cleanup completed (2026-10-31)".* **Next (needs Lee's approval):** clean #2 TXR-1928 and #4 TXR-2509 with the established footer procedure:
1. Preflight against the verified cleaned files (`5d57ec9e…`, `83675be9…`) with fresh encrypted backups.
2. Check publish readiness before Unpublish, which must show only the zero-mapping confirmation.
3. Unpublish → Replace PDF → Publish with "Publish anyway with no field mappings" ticked, as Lee.
4. Take a fingerprint before and after.

Then close items 7 and 10.

### Zero-mapping publishing release candidate (2026-10-31; validated, not promoted)

*Update 2026-10-31 14:16 UTC: promoted; see "Zero-mapping publishing production release (2026-10-31; live)".*

**Status:** [PR #79](https://github.com/leeharbaugh/harbaugh-forms/pull/79) was squash-merged as `23457d9`, after final verification; the merged tree equals the reviewed head `9ac1f28`. The automatic production-target build is validated at its unique URL and is **not promoted**. Backlog items 7 and 10 stay open.

**Final PR verification.**
- **Content:** the PR contains only the reviewed change.
  - **Code:** `lib/types/form-publish-validation.ts` (the `EMPTY_MAPPINGS_ISSUE_CODE` constant and the `remainingPublishBlockers` and `canConfirmPublish` helpers) and `components/forms/forms-page.tsx` (the dialog uses them).
  - **Also included:** the two test files, the `test:zero-mapping-publish` script, and docs. No database or unrelated application changes.
- **Behaviour preserved:** explicit confirmation is still required, every other blocker is kept, and server revalidation and authorization are unchanged.
- **Tests:** they exercise the dialog's real decision functions, which the page now calls for its button state and confirm handler. A source-contract test pins the page to those helpers.
  - **Limitation:** the repository has no React component-render test setup, so the rendered dialog was verified in the development browser run (bug reproduced on `main`, fixed on the branch).

**Candidate.**
- **Build:** `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` at `https://harbaugh-forms-o27kjlfzb-lee-harbaugh-s-projects.vercel.app`. READY, production target, git source.
- **Metadata:** both recorded commit fields are `23457d9`, the ref is `main`, and the repository is `leeharbaugh/harbaugh-forms`.
- **Aliases:** only Vercel's standard project and git-main aliases. Neither production domain points to it.

**Validation at the unique URL (automation bypass; production data, read-only).** Release folder `release-zero-mapping-20261031`.
- **Security and fail-closed checks, 33/33:**
  - the login page embeds the candidate's deployment ID;
  - security headers and the exact sign-route CSP;
  - Cron and worker refusals for missing, wrong and swapped secrets;
  - internal routes require login.

  No real-secret Cron or worker call was made from unpromoted code.
- **Participant checks, 8/8.**
- **Authenticated read-only smoke, 96/96:**
  - every core route (Packets, packet detail, Contacts, Collections, Properties, Forms, Settings, Signings, admin Signing controls, historical Signings) and the pdf.js worker;
  - Next.js 16.4.1;
  - Settings agent and brokerage profiles (nothing saved), Create Signing title, Signing controls (enabled, not suspended);
  - 0 HTTP 5xx and 0 page errors.

  Fill Form was not opened. The smoke's own snapshots show field instances, packet #13, agent and brokerage profiles, and Signings unchanged.
- **Fix-specific check (as Lee, one-time link revoked):**
  - **Forms editor:** it opens TXR-1928 (#2) with the Form lifecycle panel (nothing clicked).
  - **Candidate code:** the candidate's Publish dialog code uses the shared `empty_mappings` code, and the old `"EMPTY_MAPPINGS"` literal is gone.
  - **Production code:** the same check on `forms.harbaughrealestate.com` finds the old literal, confirming the difference.
  - **No writes:** 0 non-GET requests.
- **Not verifiable read-only:** the Publish dialog itself was not opened in production. Production has no Draft forms, and opening it would mean unpublishing a real form. That behaviour is covered by the development browser run.
- **Integrity:** in a before/after whole-database and Storage fingerprint, the only change is Lee's UI column-width row (`user_preferences`), the known UI-preference write. No other table and no Storage object changed.

**Release contents and migration.**
- **Relative to the current production commit `1ebbca9`:**
  - the Publish dialog fix;
  - the footer-redaction utility and CLI from PRs #73 and #74, which no application code imports;
  - tests and docs.
- **Migration:** none (no `supabase/` changes).

**Readiness for #2 and #4.**
- **State:** both are ACTIVE / PUBLISHED with 0 active mappings and unchanged objects.
- **Ready:** the verified cleaned files (`5d57ec9e…`, `83675be9…`) and encrypted backups of the current originals are in the private folder. They are not replaced yet.

**Next (each needs Lee's approval).**
1. Promote `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` with the guarded promotion procedure from the neutral directory, keeping automatic domain assignment off. Then run the production suites on both domains. *Done 2026-10-31 14:16 UTC.*
2. Run the #2/#4 footer procedure; see "Zero-mapping publishing fix (2026-10-31; development)", "Remaining production steps".

### Zero-mapping publishing fix (2026-10-31; development)

**Status:** backlog item 7, fixed in development on `fix/zero-mapping-publish`. PR open, not merged, not deployed. *Update 2026-10-31: merged as `23457d9`; candidate validated, not promoted; see the release-candidate section above.* Production forms #2 TXR-1928 and #4 TXR-2509 are unchanged. Items 7 and 10 stay open.

**Root cause.**
- **Server:** `validateFormForPublish` (`lib/types/form-publish-validation.ts`) reports a form with zero ACTIVE mappings as a blocking issue with code `empty_mappings`, until the caller passes `allowEmptyMappings`.
- **Dialog:** the Publish dialog (`components/forms/forms-page.tsx`) shows the "Publish anyway with no field mappings" checkbox. Its button-enablement check and its confirm handler compared issue codes against `"EMPTY_MAPPINGS"` (upper case).
- **Effect:** because the codes never matched, the zero-mapping issue always counted as blocking. Publish stayed disabled even after the checkbox was ticked.
- **Not the cause:** the server action forwards `allowEmptyMappings` and revalidates correctly. The database `publish_form_template` function and its structure fingerprint have no mapping-count rule.
- **Missed by tests:** the earlier "empty-mapping confirmation" test only compared constants with each other, so it never exercised the dialog's logic.
- **No other zero-mapping assumption:**
  - adding to a packet requires only a Published form;
  - collections, Fill Form and Download PDF have no mapping requirement;
  - production already has working zero-mapping packet copies (Susan's pf#53 and pf#54).

**Fix (no migration, no schema change).**
- **`lib/types/form-publish-validation.ts`:**
  - exports `EMPTY_MAPPINGS_ISSUE_CODE`, now used for the issue;
  - `remainingPublishBlockers(issues, allowEmptyMappings)`: blocking issues other than the confirmed zero-mapping prompt;
  - `canConfirmPublish({ isPreviewLoading, preview, allowEmptyMappings, retirePreviousConfirmed })`.
- **`components/forms/forms-page.tsx`:**
  - the dialog's enablement check and the confirm handler both use these helpers;
  - the confirm handler now always blocks on any remaining non-zero-mapping issue. Before, ticking the checkbox skipped that client-side check, although the server still enforced it.
  - the zero-mapping notice is no longer styled as an error.
- **Unchanged:** the explicit confirmation, the server revalidation on Publish, and every other safeguard:
  - Draft state;
  - a readable PDF with a page count;
  - a Private owner;
  - unlinked, inactive-field, unsupported-source and unknown-resolver mappings;
  - duplicate identities and out-of-range pages;
  - the family conflict and retire-previous choice;
  - the structure fingerprint and authorization.

**Tests.** `test:zero-mapping-publish`, 17 tests, covers:
- **Zero mappings:** publish with confirmation, inactive mappings not counted, republish after Unpublish, and the confirmation never bypassing other safeguards.
- **Forms with mappings:** valid mappings publish unchanged; duplicate, out-of-range, unlinked and inactive-field mappings are rejected, with or without the confirmation.
- **Dialog decision:** disabled until confirmed, other blockers kept, the family conflict still required, loading state.
- **Source contracts:** no hard-coded code, server revalidation, no mapping-count rule in the database, packet add requiring only Published.
- **Packets:** zero field views, and Download PDF of a zero-field copy keeping pages, geometry and text.

The new tests fail on `main`'s code. `tsc`, ESLint, all 62 `test:*` suites (including form lifecycle, secure publish, packet-form and download suites) and `build:validate` pass.

**Development verification (isolated QA forms with unique codes).** Two Draft Global forms with 0 mappings were created by a fixture admin from the cleaned TXR-1928 and TXR-2509 files: #347 QA-ZERO-1928 and #348 QA-ZERO-2509.
- **`main` (bug reproduction):** with the box ticked, Publish Form stayed disabled, and the form stayed Draft.
- **Fix branch:**
  - **Publish:** Publish Form is disabled until the box is ticked, then enabled. Both forms published, with the notice no longer red.
  - **Republish cycle:** Unpublish → Replace PDF → Publish (ticked) passed for both, giving the events FORM_CREATED, FORM_PUBLISHED, FORM_UNPUBLISHED, FORM_PUBLISHED. This is exactly the production procedure #2 and #4 need.
  - **Collections:** as a fixture agent, both forms were added to a private collection, and a packet built from it got Draft / AVAILABLE copies byte-identical to the templates.
  - **Custom packet in the UI:** Add form for both, then Fill Form rendered each zero-field document. Download PDF is pixel- and text-identical to the packet copy.
  - **Errors:** 0 browser errors or 5xx.
- **Cleanup:** the agent was removed with the admin test-user deletion workflow (its packets, contact and collection deleted, audit recorded). The admin fixture was removed, and both QA forms were soft-deleted with their objects removed.

**Remaining production steps (each needs Lee's approval).**
1. Review and merge the PR, then validate the automatic production-target build at its unique URL. *Done 2026-10-31: `23457d9`, candidate `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` validated.*
2. Promote with the guarded promotion procedure; autoAssignCustomDomains stays off. *Done 2026-10-31 14:16 UTC (`dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt`).*
3. For #2 and #4, run the established footer procedure:
   - preflight against the verified cleaned files (`5d57ec9e…` and `83675be9…`);
   - check publish readiness before Unpublish, which must report only the zero-mapping confirmation;
   - Unpublish → Replace PDF → Publish (ticked) as Lee;
   - fingerprint before and after.
4. Close items 7 and 10 once both are verified in production.

### TXR-1506 and Susan's packet #13 copies (2026-10-30; completed)

**Status:** completed and verified (Lee approved; 02:12–04:29 UTC on 2026-10-31).
- **Templates:** 31 of 33 affected templates are now clean, and Susan's 5 affected Draft copies are footer-free.
- **Still open:** backlog item 10, only for #2 TXR-1928 and #4 TXR-2509. Backlog item 7 (zero-mapping publishing) is the prerequisite; they were not touched.

**TXR-1506 (form #54).**
- **Preflight (read-only and local):**
  - Form #54 is the ACTIVE / PUBLISHED Global TXR-1506 at `TXR-1506-06-15-2026`, with a single object `91516e1a…` (the approved baseline), 2 mappings and no packet copies.
  - Regenerating from the fresh download (`d9f811e1…`) with `main`'s code gives exactly the approved cleaned file `d3314c88…`, and a dry run on it finds nothing.
  - Compared with the current production file, the cleaned file has:
    - identical text on all 6 pages;
    - identical fonts and images on every page;
    - the same 3 links and the same 103-element structure tree;
    - no active content in either file.
  - 2× pixels: 0 differences outside the footer boxes against both the production file and the fresh download, and the no-whiteout variant identical. Both buyer-name mappings fill at identical positions.
  - Publish readiness was simulated with the app's own validation, before Unpublish, using the current mappings and the cleaned file: 2 mappings, no issues, no same-code family conflict.
  - Encrypted backup of the original, form row, mappings and baseline, verified.
- **Replacement as Lee (UI, one-time link revoked):** Unpublish → Replace PDF (`TXR-1506-06-15-2026-footer-removed.pdf`, MD5 checked) → Publish ("2 active field mappings. No publish issues found.").
- **After:**
  - ACTIVE / PUBLISHED, with the same ID, code and revision;
  - the stored SHA-256 equals `d3314c88…`;
  - the original object is kept and byte-identical;
  - all 3 mapping rows identical.

**Susan's 5 Draft copies (packet #13).**
- **Preflight (read-only):**
  - **Packet:** packet #13 is ACTIVE and owned by Susan. All 6 packet forms are DRAFT / AVAILABLE and unsigned.
  - **References:** no Signings, Signing documents or versions, and no annotations.
  - **Objects:** pf#50–54 match the inspected baseline, with SHA-256 equal to each template's original and unchanged eTags.
  - **Saved values:** the 6 saved agent values match Susan's own agent profile, and the 2 manual overrides (pf#50 intermediary status) are present.
  - **Activity:** Susan was not active. Her last sign-in was 2026-08-21, she had no sessions, and the last packet change was the approved 2026-10-30 remediation.
  - **Backups:** DPAPI-encrypted backups of all 5 PDFs, verified.
  - **Cleaned copies:** each is byte-identical to its verified cleaned template output: pf#50 `4e1dee90…`, pf#51 `6e983bec…`, pf#52 `86c37a8c…`, pf#53 `5d57ec9e…`, pf#54 `83675be9…`. Each passed:
    - residual verification and structure comparison;
    - 2× pixels against the original and the no-whiteout variant;
    - a fill with the packet's saved values (pf#50's 48 values: 0 differences outside the footer boxes).
- **Write, one copy at a time:**
  - re-checked Draft, no Signing or annotation references, and the object unchanged since preflight;
  - overwrote the object at the same `generated-documents` path using Lee's authenticated admin session (one-time link, revoked), so Storage RLS enforced Draft-only;
  - no database writes.
- **After each copy:**
  - stored SHA-256 and MD5 equal the verified copy, at the same path;
  - the packet-form row and saved values unchanged;
  - no personal footer text, and the same page count;
  - other objects in the folder unchanged;
  - a whole-database and Storage fingerprint showing only that one object changed and no table changed.

**Deviation (corrected with Lee's approval).**
- **What happened:** the preflight's fill-alignment step used the app's packet-form editor loader, which saves field values on a form's first load. It created 14 `field_instances` in Susan's packet (13 on pf#51 TILA-RESPA, 1 on pf#52 Wire Fraud), which previously had none.
- **Scope:** no mapping rows, and nothing else. The new agent values were Susan's own.
- **Fix:** Lee chose removal. A guarded delete in one transaction asserted:
  - exactly those 14 rows, at their 2 creation timestamps;
  - no other rows on pf#51/#52;
  - no field-instance mappings;
  - both forms Draft.

  `field_instances` now hashes exactly to its value at the start of the task (1,119 rows, `bde6bc5b…`).
- **Lesson:** never use `loadPacketFormEditorData` for read-only checks on real packets; build field views from the saved rows instead.

**Final verification (whole-database and Storage fingerprint against the task start).**
- **Unchanged:** 73 of 76 tables, including:
  - `packets`, `packet_forms` and `field_instances` (hash-identical);
  - `user_agent_settings` and `brokerage_settings`;
  - every Signing table and `form_field_mappings`.
- **Changed, as expected:**
  - `forms`: only #54.
  - `form_state_events`: the 148 earlier rows identical, plus #54's FORM_UNPUBLISHED and FORM_PUBLISHED.
  - `user_preferences`: Lee's UI column-width row, a normal UI write.
- **Storage:** the only new object is the cleaned TXR-1506. The only changed objects are Susan's 5 copies. Unchanged:
  - Lee's 19 copies, including the Final pf#57;
  - every other template, including #2 and #4;
  - every Signing artifact.
- **Packet #13:** the packet, packet-form, field-value, agent-value and override fingerprints are identical to the preflight. All 6 forms are still Draft, and the packet is still Susan's and ACTIVE.
- **Unchanged otherwise:** the deployment (`dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` on both domains), automatic domain assignment (off) and Native Signing settings.

**Remaining for item 10:** #2 TXR-1928 and #4 TXR-2509.
- **Prerequisite:** backlog item 7, fixing zero-mapping publishing.
- **Ready:** both passed a local preflight (cleaned `5d57ec9e…` and `83675be9…`, the same bytes now in Susan's pf#53 and pf#54).

### TCPDF template footer batch (2026-10-30; 29 of 31 cleaned)

**Status:** Lee approved the remaining 31 affected TCPDF templates. **29 are cleaned** in production. #2 (TXR-1928) and #4 (TXR-2509) were **not processed**, because publishing them is blocked by backlog item 7. With TXR-1501, 30 of the 33 affected templates are now clean. Backlog item 10 stays **not complete**: #2, #4, TXR-1506 and Susan's 5 copies remain.

**Process (22:43–23:58 UTC; one form at a time).**
- **Inventory first (read-only):** all 31 matched the reviewed 2026-10-30 inventory:
  - identity and revision;
  - Global, ACTIVE, PUBLISHED;
  - source SHA-256 and a single source object;
  - mapping count, TCPDF format and a unique form name;
  - packet copies at their own paths.
- **Per-form preflight:** each step had to pass before the next.
  - Re-read identity and checksum.
  - DPAPI-encrypted backup of the original, form row, all mapping rows and the baseline, verified by decrypt and hash.
  - Dry run: 2 footer blocks per page, block mode, 0 blocked or unsupported.
  - Deterministic apply, verified by a second run; no pattern left in extracted text or raw objects.
  - Structure comparison: pages, geometry, boxes, annotations, imported XObjects, Info and XMP, text positions.
  - 2× pixels with 0 differences outside the footer boxes; the no-whiteout variant identical.
  - Fill with every active production mapping: 0 differences outside the boxes.
- **Replacement as Lee:** through the UI, with a one-time link revoked after each form. Unpublish, then a read-only check, then Replace PDF, with the new object's MD5 checked against the verified file, then Publish. Publish was confirmed only when validation reported the expected mapping count and "No publish issues found."
- **Post-check (read-only):**
  - ACTIVE / PUBLISHED, with the stored SHA-256 equal to the verified file;
  - the original object kept and byte-identical;
  - all mapping rows identical;
  - every packet copy of the form byte-identical.
- **Batch rules:** the batch stopped at the first failure. Plaintext originals were deleted afterwards. All 31 encrypted backups are in the private folder.

**Forms cleaned.** Original and cleaned SHA-256 prefixes; full values are in the private `final-verification.tsv`.

| Form | Code | Revision | Pages | Mappings | Original SHA-256 | Cleaned SHA-256 |
|------|------|----------|-------|----------|------------------|-----------------|
| #5 | TXR-2516 | TXR-2516-06-15-2015 | 1 | 13 | `cd2c71ac583e5d58` | `6e983bec8c4435bb` |
| #6 | TXR-2517 | TXR-2517-02-01-2018 | 1 | 1 | `2180c9b28d0b2208` | `86c37a8c527df126` |
| #7 | TXR-1101 | TXR-1101-01-05-26 | 11 | 104 | `8128d0fc6137134d` | `9d7d86ea4561403c` |
| #8 | TXR-1405 | TXR-1405-03-02-12 | 1 | 20 | `1509579b41ec2613` | `c702397a5b573efd` |
| #12 | TXR-1922 | TXR-1922-11-07-2022 | 1 | 15 | `6623c1b886ecfada` | `e4b8ef57cd444e3c` |
| #13 | TXR-1404 | TXR-1404-06-15-2026 | 1 | 27 | `6e8ea41ce151e520` | `5ca0f66e3f8465eb` |
| #15 | TXR-1102 | TXR-1102-01-05-2026 | 11 | 159 | `e16bcdb273d9265a` | `e738ac0ed3f3722c` |
| #16 | TXR-1423 | TXR-1423-06-15-2026 | 1 | 37 | `33e363b95f5e32f8` | `2ef2915e1813eb9f` |
| #18 | TXR-2001 | TXR-2001-01-05-2026 | 16 | 155 | `41f53e8e93fc5f13` | `b3713d80096c8590` |
| #24 | TXR-1401 | TXR-1401-01-05-2026 | 1 | 21 | `4a6856dba4be6233` | `c3a074929f809e0c` |
| #27 | TXR-2222 | TXR-2222-02-03-2025 | 1 | 10 | `afcc046f368f369f` | `d961f450280e14df` |
| #30 | TXR-1908 | TXR-1908-12-05-2011 | 1 | 5 | `29e909d8623b072d` | `cafe74d8f89c6eab` |
| #31 | TXR-1954 | TXR-1954-11-07-2022 | 1 | 20 | `21356736879c3afd` | `987744e22416e46c` |
| #32 | TXR-1953 | TXR-1953-11-07-2022 | 1 | 9 | `eae493f1be9e511c` | `89ea12ed7cdbaa5c` |
| #33 | TXR-1505 | TXR-1505-08-23-2024 | 1 | 34 | `436abc35caa759fe` | `6f23c49358575d66` |
| #34 | TXR-1422 | TXR-1422-06-15-2026 | 1 | 29 | `c7fbcd045d01c426` | `dc5c835e6541b405` |
| #35 | TXR-2004 | TXR-2004-01-05-2026 | 3 | 70 | `488af92987f458a1` | `36d860b66e633d64` |
| #36 | TXR-2012 | TXR-2012-07-08-2022 | 2 | 9 | `4c6da8c18ea078fd` | `4751ff48060a2ae0` |
| #38 | TXR-1201 | TXR-1201-01-05-2026 | 12 | 149 | `579f1c84a9246092` | `609088c1deaf9847` |
| #39 | TXR-1409 | TXR-1409-08-23-2024 | 1 | 10 | `cae80af57611ca4f` | `62b276d808feae19` |
| #40 | TXR-1924 | TXR-1924-10-10-2011 | 1 | 3 | `c0dabb068cd8ba98` | `4b5418e93de2025e` |
| #42 | TXR-2217 | TXR-2217-04-13-2007 | 1 | 14 | `15da1b5509dc2ae0` | `34ae96ef64a5cae0` |
| #43 | TXR-1950 | TXR-1950-08-13-2018 | 1 | 5 | `129cbcd4d7e6e06a` | `5f62a6df4df93fbd` |
| #45 | TXR-1945 | TXR-1945-01-05-2026 | 1 | 21 | `860ef97a1bce9438` | `729af9fa78cd07b3` |
| #46 | TXR-1904 | TXR-1904-02-06-2002 | 1 | 14 | `3e514a5f81ea0c18` | `ff23a33f9854bc41` |
| #47 | TXR-2201 | TXR-2201-01-05-2026 | 14 | 139 | `3ac07d72c140ddf3` | `af831734fe70eceb` |
| #49 | TXR-1503 | TXR-1503-01-05-2026 | 1 | 14 | `94afb387f1117aa8` | `1fc20434fcad1d43` |
| #50 | TXR-1410 | TXR-1410-04-14-2006 | 1 | 15 | `1c6a5ce2e91c3fd4` | `0ee8c36fb5cd8ec1` |
| #51 | TXR-2216 | TXR-2216-01-05-2026 | 3 | 65 | `63a99020c1e8ee8c` | `08137032e7225258` |

**Deviation: #7 TXR-1101 (Listing Agreement).**
- **What happened:** after Unpublish and Replace PDF, publish validation reported a blocking "Duplicate mapping identity for Property City". Two legitimate placements of PROPERTY_CITY on page 1 (different positions) shared occurrence index 0.
- **Cause:** this predates the pilot. The form was published before the lifecycle validation existed, and no other active form has a duplicate identity. The block comes from the mappings, so the documented recovery (restore the original PDF and publish) could not have restored Published. The batch stopped at #7 as designed.
- **Fix (Lee approved):** a guarded single-row update in one transaction.
  - **Asserted:** form #7 Draft on the cleaned file, the old value 0, and exactly 1 row.
  - **Change:** set `occurrence_index` from 0 to 1 on the second placement (`851a453a`) only.
  - **Why not Map Fields:** its Save would also have rewritten the shared Global PROPERTY_CITY field and every placement column.
  - **Verified:** of 209 mapping rows, only that row changed (occurrence index and update time), and the coordinate fingerprint is unchanged.
- **Result:** published through the UI ("104 active field mappings. No publish issues found."), ACTIVE / PUBLISHED on the cleaned file. Form #7 was Draft from 22:47:45 to 23:32 UTC. Existing packet forms stayed available, but new listing packets could not add TXR-1101 normally during that time.
- **Rest of the batch:** the other 26 forms then ran after Lee approved continuing.

**Not processed: #2 TXR-1928 (Home Inspection) and #4 TXR-2509 (Information About Minerals).**
- **Why:** both have 0 field mappings. The publish dialog needs the zero-mapping override, and backlog item 7 records that Publish stays disabled even with it. Unpublishing them could leave live templates (used by 2 and 5 packet copies) stuck in Draft.
- **Readiness:** both passed a local preflight (dry run, deterministic cleaned output, pixels): #2 cleaned `5d57ec9e…`, #4 cleaned `83675be9…`.
- **Unblock:** fix item 7, or a separately approved publish path, then the same procedure.

**Production integrity: before/after fingerprint of every public table and all Storage objects.**
- **Unchanged:** 72 of 76 tables, including:
  - `packets`, `packet_forms`, `field_instances` and all packet data;
  - `user_agent_settings` and `brokerage_settings`;
  - every Signing table, contacts, collections, fields and defaults.
- **`forms`:** exactly the 29 forms changed. Only `source_storage_path`, `update_date`, `published_at` and, on the first 8 forms, `published_by_user_id` (now Lee) differ.
- **`form_state_events`:** the 90 earlier rows are identical; 58 new rows are exactly one FORM_UNPUBLISHED and one FORM_PUBLISHED per form.
- **`form_field_mappings`:** with #7's approved row put back to its prior values, the whole table hashes exactly to the baseline (`c45cdede…`). So no other mapping in production changed.
- **`user_preferences`:** Lee's UI column-width row, the known side effect.
- **Storage:** 103 objects before, 132 after; the 29 new objects are the cleaned templates. No pre-existing object changed, so every packet copy (Draft and Final, including Susan's packet #13 and Lee's copies) and every Signing artifact is byte-identical.
- **Final scan:** a pattern scan of every stored cleaned template found 0 personal matches. #1 is still on its cleaned file; #2, #4 and #54 are unchanged.
- **Unchanged:** the deployment (`dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` on both domains), automatic domain assignment (off) and Native Signing settings.

**Remaining for item 10.**
1. **#2 and #4:** after backlog item 7 is fixed, or with a separately approved publish path.
2. **TXR-1506 (#54):** replace with the redacted fresh 06-15-26 download, which is verified and awaiting Lee's authorization.
3. **Susan's 5 Draft copies in packet #13:** the in-place plan is prepared and needs approval.
4. **Avoid recurrence:** clean future Texas REALTORS® downloads before upload.

**Process learnings.**
- **Gap in the documented recovery:** it assumes Publish can succeed on the original. Run a publish-readiness preview before Unpublish, so mapping-only blockers are caught while the form is still Published.
- **Map Fields saves:** they rewrite the linked shared field even when only placement metadata changes.
### TXR-1501 production pilot (2026-10-30; completed)

**Status:** completed and validated (Lee approved; scope: form #1 only, plus one temporary test packet). Backlog item 10 stays **not complete**: 1 of 33 templates is done. Remaining templates await Lee's approval.

**Timeline (UTC).**
- 21:41 baseline (read-only).
- 21:48:13 Unpublish.
- 21:48:36 Replace PDF.
- 21:49:11 Publish.
- 21:49–21:51 test packet created, checked and soft-deleted.
- 21:53 final checks.

**Baseline (read-only, before any change).** Everything matched, so the pilot went ahead:
- Form #1 is the ACTIVE / PUBLISHED Global TXR-1501, version `TXR-1501-01-05-26`.
- The only object in its folder, `BuyerRepAgreement_202601.pdf`, has SHA-256 `c8cf7224…75437b6`, the validated original.
- 55 active mappings across pages 1–6.
- The TCPDF structure is unchanged: the dry run found 12 blocks in block mode, 0 blocked, 0 unsupported.
- The 3 packet copies of form #1 (pf#8, pf#50 and the deleted pf#66) are separate `generated-documents` objects.
- Production is on `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`, with automatic domain assignment off.

**Backup and local validation.**
- **Backup:** a DPAPI-encrypted archive (private folder) of the original PDF, the form row, all 214 mapping rows and the baseline, each verified by decrypt and hash. Plaintext copies of the original were deleted afterwards. The patterns file never left the private folder.
- **Output:** the cleaned file `TXR-1501-01-05-26-footer-removed.pdf` (SHA-256 `4e1dee90…3a175720`, 308,219 bytes) is byte-identical to the validated pilot output, and a second run gave the same bytes. The tool's verification found no pattern in extracted text or raw objects.
- **Checks:** all passed:
  - structure comparison (page count, geometry, boxes, annotations, XObjects, Info and XMP);
  - pixels at 2× (0 differences outside the footer boxes, boxes white; the no-whiteout variant identical);
  - all 55 production mappings filled into both files (0 differences outside the boxes).

**Replacement through the app (as Lee).**
- **Session:** a one-time sign-in link, revoked after each run (local scope only).
- **Steps:** Forms → Edit → Unpublish Form → Replace PDF file → Save changes → Publish Form. Publish validation: "55 active field mappings. No publish issues found."
- **Verified read-only:**
  - form #1 is ACTIVE / PUBLISHED, with the same ID, scope, code and version label;
  - the source path is `global/forms/1/TXR-1501-01-05-26-footer-removed.pdf`, and its object's SHA-256 is `4e1dee90…`;
  - the original object is still present and byte-identical;
  - all 214 mapping rows are identical to the backup;
  - the 3 existing packet copies are byte-identical, with unchanged rows.
- **Failures:** none, so no recovery step was needed.

**New packet verification (temporary test packet).**
- **Created through the UI as Lee:** packet #18, a custom packet named "TEMP production verification - TXR-1501 footer pilot (delete after check)", with no contacts or property. TXR-1501 was added with Add form, giving packet form #67.
- **Copy:** its copy is the clean template (SHA-256 `4e1dee90…`).
- **Fill Form:** renders 6 pages.
  - The 2 agent-sourced fields resolve to Lee's own agent profile.
  - The 6 brokerage-sourced fields resolve to the shared brokerage settings.
- **Download PDF:**
  - no text in the footer boxes on any page;
  - all 4,552 template text items at identical positions;
  - pixel-identical to a local fill of the clean template with the packet's saved values.
- **Map Fields:** renders 6 pages.
- **Errors:** 0 browser errors and 0 server errors.
- **Cleanup:** Delete Packet (soft delete, restorable), the documented procedure. Packet #18 and packet form #67 are DELETED. Its 48 field values and its PDF copy stay under the deleted packet, as for test packet #17.

**Production integrity (before/after fingerprint of all 76 public tables and all Storage objects).**
- **Unchanged:** 70 tables, including agent profiles, brokerage settings, every Signing table, contacts, collections, audit events and organization members.
- **Changed, as expected:**
  - `forms`: only form #1; no other form updated.
  - `form_state_events`: +2 (form #1 FORM_UNPUBLISHED, FORM_PUBLISHED).
  - `packets`: +1, `packet_forms`: +1, `field_instances`: +48; all test packet #18.
  - In each of these tables, the rows that existed before are hash-identical to the baseline.
- **Side effect:** `user_preferences` (Lee's single row) was rewritten at 21:49:37. The app stores list column widths and the workspace view when the Forms and Packets lists are shown. It is a cosmetic UI preference, not business data, and the earlier values were not captured to restore. Future runs should expect it.
- **Storage:** 101 objects before, 103 after. The only new objects are the cleaned template and test packet #18's copy, both with MD5 `06e5ee3c…`. Every pre-existing object is unchanged, including Susan's packet #13 copies and Lee's copies.
- **Unchanged otherwise:** Native Signing settings, the deployment and domains.

**Result:** TXR-1501 is validated as the model for the remaining 31 TCPDF templates, which use the same procedure, checks and recovery path. TXR-1506 follows its own verified source (the fresh download).
- **Process learnings:**
  - Separate UI runs per lifecycle step, each verified read-only, worked well.
  - The full-database fingerprint showed that the only incidental write is the UI-preference row.

### Template footers: merges, fixture cleanup and production plans (2026-10-30; plans prepared, not executed)

**Status:** backlog item 10, **not complete**. The method is merged. Production templates, packet copies, database records and Storage objects are unchanged. Every production write below needs Lee's approval first.

**Merged to `main` (squash merges, no force-push).**

| PR | Merge commit | Content |
|----|--------------|---------|
| [#72](https://github.com/leeharbaugh/harbaugh-forms/pull/72) | `cd7ed35` | Docs: multi-agent identity release and packet #13 remediation; backlog item 2 completed |
| [#73](https://github.com/leeharbaugh/harbaugh-forms/pull/73) | `e900b77` | Redaction method, local tool and 9 tests (TXR-1501 pilot) |
| [#74](https://github.com/leeharbaugh/harbaugh-forms/pull/74) | `696d8a5` | Stamp-stream mode, WinAnsi decoding and 7 more tests (TXR-1506) |

- **Process:** #73 and #74 were retargeted to `main` and updated by merge commits from `main`. Doc conflicts were resolved so item 2 stays completed and item 10 stays listed. Each merged tree equals its PR head.
- **Validation before each merge:** type check, ESLint, `test:template-redaction` (9/9 on #73, 16/16 on #74), all 61 `test:*` suites, `build:validate` and passing PR checks.
- **Output stability:** TXR-1501 output is byte-identical on #73, on #74 and in the original pilot (`4e1dee90`). TXR-1506 output is identical across repeat runs (`d3314c88`).
- **Housekeeping:** the temporary worktrees and local branches for #72–#74 were removed after the checks; their GitHub head branches remain.
- **No deployment effect:** the app does not import the module. Production stays on `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`.

**Capabilities on `main`.**
- **Two footer structures:** TCPDF/FPDI wrapper blocks next to the imported page (block mode), and an appended text-only pdf-lib stamp stream with its own fonts (stamp mode, which removes the whole stamp).
- **Real removal:** operators deleted, the stream rewritten under the same object number, and a white fill added. No rasterizing.
- **Refuses, writing nothing:** a match elsewhere (form content, annotations, metadata), inline images, a block without a rendered position, a stamp sharing fonts with the form, or anything still found after saving by pdf.js extraction or the raw-object scan.
- **Deterministic output.**
- **The tool:** local files only, with a dry run, masked output and patterns from a private file.

**Development fixture cleanup (done).**
- **What was removed:** the two pilot fixture agents, using the existing admin test-user hard-deletion workflow: Admin → Users → Mark test user → Delete test user permanently.
- **How:** the development UI was driven by a temporary development admin, which was removed afterwards.
- **Pre-check (read-only):** each fixture owned only a soft-deleted pilot packet with one packet form, and one also owned 2 contacts. Neither had:
  - Global or organization library rows;
  - Signing, contract or other users' packet references;
  - published-by or audit-actor references.
- **Dependency summary:** 0 blocking items for both. The workflow deleted the profile, membership, agent settings, packet form, field instances (48 and 2), packet, contacts and the Storage prefix. It nulled historical references and kept audit events.
- **Result:** both accounts are absent from Auth and the database. Each has a deleted-user snapshot and a `test_user_permanently_deleted` audit event. Development form #1 stays on its redacted file.

**TXR-1506: source decision and non-visual comparison (done; ready for Lee's authorization).**
- **Source:** per Lee, the replacement is the fresh June 15, 2026 download, redacted (`d3314c88`).
- **Comparison:** done locally and read-only against production form #54 (`91516e1a`, version label `TXR-1506-06-15-2026`), before any replacement.

| Aspect | Result |
|--------|--------|
| Text | Identical sequence on all 6 pages. The only difference is the 2 footer lines per page that only production still has |
| Fonts and images | Same embedded font set on every page; the page-1 image is byte-identical |
| Links and annotations | 3 URI Links (pages 4, 5 and 6) with identical rectangles, URIs, flags and structure parents; no other annotations. Earlier notes listed only the page 4 link |
| Tagging | Structure tree with 103 elements in both; MarkInfo Marked, Lang `en`, DisplayDocTitle |
| Active content | None in either: no JavaScript, embedded files, additional actions, Launch actions, OpenAction, optional content or AcroForm |
| Expected differences | 1. Production page 1 was re-saved into 8 content streams by pdf-lib on 2026-10-26.<br>2. Production pages carry a CropBox equal to the MediaBox and an explicit Rotate 0, with no rendering effect.<br>3. Metadata: production's Info ModDate and XMP modify and metadata dates are 2026-10-26, with XMP Producer pdf-lib and a new XMP InstanceID. The fresh file keeps the original Word XMP (same DocumentID and 2026-05-15 creation date) and the download's ModDate.<br>4. Production has 198 objects; the fresh file has 191 |
| Shown earlier | Pixel-identical outside the footer boxes; both mappings fill at identical positions |

**Production procedure for the 33 templates (prepared, not executed).**
- **Order:** TXR-1501 (#1) as the pilot, then stop for Lee's review. Then the 31 other TCPDF templates, one at a time. TXR-1506 (#54) goes last, from the fresh download.

0. **Approval and preconditions.**
   - Lee approves each phase.
   - **Operator:** Lee's production admin account, in the browser. No service-role writes to templates.
   - **Unchanged:** the deployment and Native Signing settings.
   - **Timing:** a quiet period, because Unpublish briefly makes a form unavailable for new packet forms.
1. **Inventory freeze (read-only).** Re-run the readiness query. Each template must still match the 2026-10-30 baseline in the private folder:
   - path, size, eTag and update time;
   - ACTIVE / PUBLISHED;
   - active mapping count;
   - exactly one object in its folder.

   On any drift, stop that template and re-inventory.
2. **Backups and checksums.**
   - Download the 33 current objects read-only, and SHA-256 each against the inventory.
   - Store in a DPAPI-encrypted archive in the private backup folder:
     - the originals;
     - a manifest (form ID, code, path, size, SHA-256, eTag);
     - JSON exports of the 33 form rows and their `form_field_mappings`.
   - Verify that the archive decrypts and the hashes match.
   - The originals also stay in Storage, because replacements use new filenames.
3. **Pattern handling.**
   - The patterns file stays only in the private folder: never in Git, PRs, logs or chat.
   - The tool masks matches.
   - Originals, which contain the footer, exist only in the encrypted archive; plaintext working copies are deleted afterwards.
4. **Dry run.**
   - **Expected per template:** removable blocks = 2 × affected pages (block mode). TXR-1506: 12, in stamp mode.
   - Blocked 0, unsupported 0.
   - On any deviation, skip the template and report.
5. **Generate and verify locally.** Name the file `<version label>-footer-removed.pdf`, distinct from the current object. All checks must pass:
   - **Removal:** the tool's own verification plus an independent pdf.js extraction and raw-object scan, with 0 matches.
   - **Determinism:** a second run gives identical bytes.
   - **Structure:**
     - page count, sizes, rotation, boxes, annotations, resources, Info and XMP unchanged;
     - imported XObjects byte-identical;
     - text identical apart from the removed lines.
   - **Objects:** only the footer-bearing content streams changed (TCPDF: one per page; TXR-1506: the 6 stamp streams).
   - **Pixels at 2×:** 0 differences outside the footer boxes, and the boxes are white. A no-whiteout variant renders identically.
   - **Mappings:** every active mapping is filled into both the original and the redacted file. There are 0 differences outside the boxes, and no mapping draws inside them.
   - **Page count:** equals the form's current page count, which Publish validates.
6. **Replace through the app, one template at a time.** Forms → Edit → Unpublish Form → Replace PDF file (the verified file) → Save changes → Publish Form. Publish must report "N active field mappings. No publish issues found.", with N equal to the inventory count.
7. **Verify immediately (read-only).**
   - **Form:** ACTIVE / PUBLISHED, with the same ID, code and version label.
   - **Objects:** the source path is the new file, and its SHA-256 equals the verified file. The original object is present and unchanged.
   - **Mappings:** row hashes equal the backup.
   - **Packet forms:** existing copies of that form keep their eTags and update times, and no new `PENDING_PUBLICATION` placeholders appear.
8. **New packet copies.**
   - **TXR-1501 pilot only, if Lee approves:**
     - Lee adds TXR-1501 to a throwaway packet he owns.
     - He confirms the copy equals the redacted file, and that Fill Form and Download PDF show no footer and his own agent values.
     - He then deletes that packet.
   - **Other templates:** read-only confirmation that the source path points to the verified object. The development pilot already showed that copy-at-creation uses it.
9. **Historical copies.** These are never rewritten, and are checked after each template:
   - Lee's 19 copies (18 Draft and the Final pf#57);
   - completed Signing artifacts.
10. **Failure and recovery, per template.**
    - **Fails before Unpublish (steps 1–5):** no production change. Skip and report.
    - **Fails after Unpublish, before replacement:** Publish Form again on the unchanged original.
    - **Publish validation fails after replacement:** do not force it. Replace PDF with the original backup file (its original filename, byte-identical) and Publish; verify the original hash.
    - **Post-publish verification fails:**
      - Unpublish → Replace PDF (original) → Publish.
      - Verify the original hash and mappings, and stop the batch for review.
      - The unused redacted object stays under its distinct name and is recorded.
    - **Any 5xx, unexpected dialog or change to a packet copy:** stop the batch.
11. **Final verification.**
    - All 49 active templates are ACTIVE / PUBLISHED.
    - A dry run on every current template object finds 0 personal matches.
    - Mapping counts are unchanged, and the 33 new SHA-256s are in the manifest.
    - The historical copies are unchanged (apart from Susan's 5, if separately approved).
    - Docs are updated. Item 10 stays open until Susan's copies are handled and Lee confirms.

**Susan's 5 Draft copies in packet #13: in-place redaction (prepared, not executed).**

**Read-only state on 2026-10-30.**
- **Packet:** packet #13 is ACTIVE, with 0 Signings.
- **Copies:** pf#50 TXR-1501, pf#51 TXR-2516, pf#52 TXR-2517, pf#53 TXR-1928 and pf#54 TXR-2509 are all ACTIVE / DRAFT / AVAILABLE.
- **References:** none are referenced by a Signing document or document version, and none has annotations.
- **Field data:** pf#50 has 48 field instances; the others have none.
- **Bytes:** each Storage object's MD5 equals its template's, so each copy is byte-identical to the current template.
- **Not affected:** pf#49 (IABS).

1. **Approval and timing:** Lee approves, and the work is coordinated with Susan so she is not working in packet #13.
2. **Pre-checks immediately before (read-only):**
   - the same states as above, with `signed_date` empty;
   - object eTags equal to the baseline;
   - packet-form row, field-instance and annotation hashes recorded.
3. **Encrypted backup:**
   - Download the 5 objects. Each SHA-256 must equal the corresponding template original.
   - Store them, a manifest, and exports of the 5 packet-form rows and pf#50's field instances in a DPAPI-encrypted archive.
   - Verify that the archive decrypts.
4. **Generate locally** with the same tool and patterns.
   - Each copy equals its template, so each output must be byte-identical to that template's verified redacted file.
   - The template checks in step 5 also apply, including fill alignment with pf#50's 48 values.
5. **Write in place:**
   - Upload each verified file to the same `generated-documents` path, one copy at a time, pf#50 first.
   - Use Lee's authenticated admin session, so Storage RLS (`can_mutate_draft_packet_storage_object`) enforces Draft-only.
   - No database writes. The path, relationships, field instances, overrides, annotations and placements are untouched.
6. **Verify each copy:**
   - Object SHA-256 equals the expected file, and the path is unchanged.
   - Row, field-instance and annotation hashes are unchanged.
   - Fill Form renders with Susan's values (view only, no save).
   - Download PDF has no personal pattern and shows Susan's agent details.
   - No other object changed.
7. **Rollback:** re-upload the backed-up original to the same path, then verify the original hash.
8. **Lee's 19 copies:** unchanged; their eTags are checked afterwards.

**Remaining work, in order.**
1. Lee authorizes the TXR-1501 production pilot. *Done 2026-10-30; see "TXR-1501 production pilot (2026-10-30; completed)".*
2. The 31 other TCPDF templates (needs Lee's approval). *29 done 2026-10-30. #2 and #4 are blocked by backlog item 7; see "TCPDF template footer batch (2026-10-30; 29 of 31 cleaned)".*
3. TXR-1506 from the fresh download. *Done 2026-10-30.*
4. Susan's 5 copies. *Done 2026-10-30; see "TXR-1506 and Susan's packet #13 copies (2026-10-30; completed)".*
5. Avoid recurrence: check or clean future Texas REALTORS® downloads before upload.

Backlog order is unchanged: item 10 comes right after the completed item 2, then item 3 (Help & Getting Started), items 4–8 and the deferred item 9.

### TXR-1506 (2026-10-30; development pilot)

**Status:** method extended and piloted locally and in development. Production form #54, its Storage object and packet data unchanged. Part of backlog item 10, which is **not complete**.

**Files compared (SHA-256 prefixes; copies in the private working folder).**

| File | SHA-256 | Bytes | Structure |
|------|---------|-------|-----------|
| Fresh download (2026-10-30) | `d9f811e1` | 189,242 | Word (Microsoft 365) PDF re-saved by pdf-lib. Each page's Contents is `[q, original Word stream, Q, stamp stream]`. No CropBox, no AcroForm; one image on page 1, Link annotations on pages 4, 5 and 6 |
| Earlier download (2026-10-26) | `6e3d4212` | 189,242 | Identical structure. It differs only in the stamp's random font resource names (`Helvetica-<digits>`), so every download is restamped |
| Production template (form #54) | `91516e1a` | 195,176 | Same form. Page 1 was re-saved into 8 content streams with the stamp merged into one of them, and a CropBox equal to the MediaBox was added. Pages 2–6 match the download structure |
| Development | — | — | No TXR-1506 form exists in development |

- **Same form:** rendered at 2×, the redacted fresh download and the current production template are pixel-identical outside the footer boxes. Every text item matches at identical positions, apart from the 2 footer lines per page. So the fresh download is the same revision, 06-15-26.
- **Production usage:** form #54 has 2 mappings (buyer names, top of page 2), no packet forms and no collection links.

**Why it was refused before.**
- **What the stamp is:** per page, an appended text-only stream (`q BT … rg /Helvetica-<n> 8 Tf … Tm <hex> Tj … ET Q`, twice) with its own Helvetica font resources, which no form stream uses.
  - Line 1: member name and brokerage, at y 26.
  - Line 2: an office address and phone, at y 16. No pattern named it.
- **The em-dash mismatch:** the hex text is WinAnsi; its em dash (0x97) decoded as Latin-1, so the block text did not equal pdf.js's rendered string. The tool found no rendered position and refused, as designed.
- **Not unsafe:** nothing about the structure made removal unsafe. The footer is fully separate from the form.

**Extension (`lib/forms/template-personalization-redaction.ts`).**
1. **Decoding:** WinAnsi decoding of shown text (0x80–0x9F).
2. **Locating blocks:** a block is found by its rendered text or, failing that, by its text-matrix origin (within 0.6 pt).
3. **Stamp-stream mode:** a page Contents entry that is one of several streams, contains only text, text-state, colour and save/restore operators, and uses only fonts that no other stream on the page uses is treated as a stamp. Once any of its blocks matches a personal pattern, all of its blocks are removed, including lines no pattern names.
   - If such a stream shares a font with the form, the tool refuses.
   - If it also draws graphics, it is not a stamp, and only matching blocks are removed (block mode, as for TCPDF).
4. **Unchanged:** all existing safety checks (blocked matches elsewhere, inline images, residual extraction and raw-object scan, in-place stream rewrite, white fill).
5. **Patterns:** the private patterns file also names the brokerage and its office line, so verification proves both stamp lines are gone.

**Pilot results (fresh download → redacted `d3314c88`, 207,964 bytes).**

| Check | Result |
|------|--------|
| Removal | 12 blocks (2 per page), all in stamp mode. No personal pattern in pdf.js extraction, raw objects or decoded content. Deterministic: two runs give identical bytes |
| Objects | 191 before and after; exactly the 6 stamp streams changed; 185 identical (Word content streams, fonts, image, annotation, metadata); none added or removed |
| Structure | 6 pages, 612×792, rotation 0, boxes, annotations, resources and metadata unchanged; extracted text identical at identical positions apart from the removed lines |
| Pixels (2×) | Download vs redacted: 0 differences outside the two footer boxes; boxes pure white. No-whiteout variant identical, so the fill covers nothing. Current production template vs redacted: 0 differences outside the boxes |
| Mappings | Form #54's 2 mappings fill at identical positions (page 2, top) on the production template, the redacted download and the redacted production copy |
| Development app | Temporary Global form #346 created as a fixture admin (Forms create path, with authorization rules applied) with the redacted file and form #54's mappings. Then: Publish Form passed server validation ("2 active field mappings. No publish issues found."). A fixture agent's new packet copy equals the redacted template. Fill Form rendered 6 pages with both buyer names; Download PDF has the names at the mapped positions and no personal text; Map Fields rendered. 0 page errors or 5xx. No initials, signature or checkbox mappings exist on this form |
| Cleanup | Form #346 soft-deleted and its object removed; fixture packet data soft-deleted; packet copy removed. The fixture admin was deleted; the fixture agent is banned and INACTIVE (still referenced). *Update 2026-10-30: the fixture agent was removed with the admin test-user deletion workflow* |

**Alternative source.** The production copy itself is also cleanly redactable now: 6 objects change, 192 stay identical. Its output is pixel-identical to the redacted fresh download.
- **Option A, the redacted production copy:** keeps the published file except the footer. Smallest change.
- **Option B, the redacted fresh download:** a clean original structure (page 1 not re-saved) and no CropBox.

Both have the same form content and mapping alignment. Lee to choose. *Update 2026-10-30: Lee chose Option B, the redacted fresh download. Its non-visual comparison against form #54 is done.*

**Tests.** `test:template-redaction` now has 16 tests. The 7 new tests cover:
- WinAnsi decoding and text-only detection;
- removal of both stamp lines, including the unnamed line;
- only the stamp streams changing;
- byte-identical repeat runs;
- block-mode fallback when a stamp draws graphics;
- refusal when a stamp shares a font with the form;
- failure when a recoverable copy remains in an unreferenced object.

Disabling stamp mode fails 3 of them. All 61 `test:*` suites, `tsc`, ESLint and `build:validate` pass. TXR-1501 output is byte-identical to the original method's.

### Shared template personalized footers (2026-10-30; development pilot)

**Status:** backlog item 10. The method is implemented and the development pilot passed. Production templates, Storage objects and packet data are unchanged. **Not complete.**

**Root cause and PDF structure (TXR-1501, production form #1, identical to development form #1).**
- **Source:** Texas REALTORS® adds the downloading member's footer.
- **Structure:** the file is a TCPDF/FPDI wrapper (6 pages, all 612×792, rotation 0, identical Media, Crop, Trim, Bleed and Art boxes). Each page's single content stream draws the original page as a Form XObject (`/TPLn Do`), then two top-level `BT … TJ ET` literal-text blocks: the brokerage address with Lee's phone, and Lee's name, in 7 pt at x 34–364, y 17–33.
- **Not involved:** no AcroForm, no personal metadata (Info or XMP), and no personal text inside the XObjects.
- **Kept:** the legitimate footer line (revision "(TXR-1501) 01-05-26", the initials line, "Page n of 6") sits at y 48.6 inside the XObject. Page 6 also has an invisible "Powered by TCPDF" text and a tiny Link annotation, both kept.

**Method.**
- **Code:** `lib/forms/template-personalization-redaction.ts`; tool `scripts/redact-template-personalization.ts`, which works on local files only, supports a dry run and never prints the matched text. Patterns come from a private file outside the repository.
- **What it removes:** only top-level page-content text blocks whose decoded text (literal or hex) matches. Their operators are deleted and the stream object is rewritten under the same object number, so no orphaned copy remains. A `q 1 1 1 rg … re f Q` white fill replaces each block's box.
- **Refuses, writing nothing:** a match anywhere else (imported XObjects, annotations, metadata), inline images, a block without a rendered position, or anything still found by text extraction or the raw-object scan after saving.
- **Tests:** `test:template-redaction`, 9 tests on synthetic fictional PDFs, covering:
  - real removal, by extraction and raw scan;
  - in-place rewrite and white fill;
  - preserved geometry, rotation, boxes, annotations and XObject bytes;
  - refusal for personalization inside the form content or metadata;
  - dry run, and the lexer and decoder;
  - identical Fill Form placement.

  A visual-only whiteout variant fails 3 of them.

**Pilot results (TXR-1501).**

| Check | Result |
|------|--------|
| Checksums | Original SHA-256 `c8cf7224…75437b6` (299,216 bytes); redacted `4e1dee90…3a175720` (308,219 bytes). Re-running gives the identical output |
| Removal | 12 blocks, 2 per page. No personal pattern in pdf.js text extraction or in any decoded object or string |
| Structure | Page count, sizes, rotation, all five boxes, annotations, resource names, Info and XMP metadata unchanged. The 6 imported form XObjects are byte-identical. All other extracted text is identical at identical positions on every page |
| Pixels (2×) | 0 differing pixels outside the footer boxes on every page; footer boxes pure white. A no-whiteout variant renders identically, so the fill covers nothing |
| Mappings | All 55 development mappings filled into original and redacted: 0 differing pixels outside the footer boxes; no mapping draws inside them |
| Development workflow | Temporary fixture admin: Unpublish Form → Replace PDF file (distinct filename) → Save changes → Publish Form ("55 active field mappings. No publish issues found."); 0 browser errors. Form #1 is ACTIVE PUBLISHED on the new object (byte-identical to the redacted file). Original object kept unchanged. Mappings and form identity identical |
| New packet | Temporary fixture agent added TXR-1501 via `addInternalFormToPacket`. The packet copy equals the redacted template and contains no personal text |
| Fill Form, Download, Map Fields | All 6 pages render. Agent fields show the fixture agent's own profile; brokerage fields stay shared. Download PDF has the agent's values and no personal text, and the revision and page lines are intact. Map Fields renders all 6 pages |
| Existing copies | Three existing development packet copies of form #1 are still the original bytes after the replacement |

**Development state after the pilot.**
- Form #1 stays on the redacted version, and its original Storage object is kept; revert is Unpublish → Replace PDF (original) → Publish.
- The fixture admin was removed. The fixture agent could not be deleted, because its soft-deleted packet references it, so it is banned and set INACTIVE (profile, agent profile, membership). Remove it with the admin test-user deletion tool. *Update 2026-10-30: removed with that tool; see "Template footers: merges, fixture cleanup and production plans".*
- The two development-mode Next.js "runtime data during prerendering" console notices on unchanged routes are pre-existing development-only messages.

**Existing packets and history.**
- **Copies at creation:** packet forms copy the template into `generated-documents` when they are created (`attachInternalPacketFormPdf` → `copyFormPdfToPacketForm`). Fill Form, Download PDF, annotations and Signing source snapshots use that copy, and completed Signings use frozen artifacts.
- **Effect of a replacement:** only packet forms created afterwards, plus `PENDING_PUBLICATION` placeholders activated on Publish (0 for affected templates).
- **Safeguards:** published forms and their template objects are immutable to signed-in users (database trigger and Storage RLS); replacement is only possible after Unpublish. FINAL packet copies are immutable.
- **Production copies still carrying the footer:** 24 from affected templates.
  - Susan's packet #13: 5 Draft (TXR-1501, TXR-2516, TXR-2517, TXR-1928, TXR-2509).
  - Lee's own packets: 18 Draft and 1 Final (TXR-1404); those show Lee's own details.
  - 0 Signed.
- **Risk:** no silent change to historical or finalized output. Draft copies of other agents need an explicit decision.

**Inventory (production, read-only, 49 active templates; details in the private inventory file).**

| Group | Templates | Notes |
|------|-----------|-------|
| TCPDF wrapper, cleanly removable | 32 (#1, 2, 4, 5, 6, 7, 8, 12, 13, 15, 16, 18, 24, 27, 30–36, 38–40, 42, 43, 45–47, 49–51) | 101 affected pages in total; 2 footer blocks per page at y 14–34, always the bottom-left member footer. No blocked or unsupported content, and no other visible overlay text. Most have mappings. Ten are used by active packet forms |
| Individual treatment | TXR-1506 (#54) | Produced by pdf-lib; the footer (x 16, y 26) sits among the page's own content streams in hex strings. The method refuses it; a clean re-download is the likely remedy. *Update 2026-10-30: now removable by the extended method; see "TXR-1506 (2026-10-30; development pilot)". The re-run inventory finds all 33 affected templates cleanly removable (107 pages), none blocked or unsupported.* |
| Not affected | 16 | Other producers (Acrobat Distiller, Word, Publisher, Print to PDF, PDFium, Adobe PDF Library); no personal matches |

**Recommended production sequence (each step needs Lee's approval).**
1. Merge the reviewed method (tests, tool). No deployment effect, because the app does not import it. *Done 2026-10-30 (PRs #73 and #74). The detailed procedure for steps 2–6 is in "Template footers: merges, fixture cleanup and production plans".*
2. Back up the 33 production template objects, which stay in Storage anyway because replacements use distinct filenames.
3. Pilot TXR-1501 in production with the same workflow:
   - Generate and verify the redacted file locally.
   - Unpublish, replace and publish.
   - Verify read-only: form state, mappings and object hash.
   - Create a test packet form, check Download PDF, then remove the test data.
4. Batch the remaining 31 TCPDF templates the same way, one at a time, with the same checks. Do not run them in parallel, since Unpublish briefly makes a form unavailable for new packet forms.
5. TXR-1506: obtain a clean copy (for example downloaded under a neutral account or an unpersonalized source), verify it, replace it. *Update 2026-10-30: redact it with the extended method instead; see "TXR-1506 (2026-10-30; development pilot)" for the choice of source file.*
6. Existing copies: decide on Susan's 5 Draft copies (re-copy from the clean template or redact the packet copy, keeping field values and annotations). Leave Final copies and Lee's own copies unless Lee decides otherwise.
7. Avoid recurrence: future downloads of Texas REALTORS® forms must be checked or cleaned before upload.

### Multi-agent identity fix (2026-10-29; development only)

**Status:** merged to `main` as `1ebbca9` ([PR #70](https://github.com/leeharbaugh/harbaugh-forms/pull/70), 2026-10-30 04:03 UTC). Production candidate `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` was validated at its unique URL and is **LIVE in production since 2026-10-30 04:29:17 UTC** (Lee approved). Packet #13's agent fields were remediated and verified on 2026-10-30. **Backlog item 2 is COMPLETED (2026-10-30).** Lee confirmed the template-footer finding (below) is a separate PDF-template issue, tracked as backlog item 10.

**Root cause (confirmed read-only in production, 2026-10-29).**
- **Where values came from:** every agent field resolved from the packet owner's organization `brokerage_settings` row (`lib/field-resolver.ts`, `resolveSettingsSourcePath` and the key-based `resolveSettingsFieldKey`). That row holds one agent's details (Lee's) for the whole brokerage.
- **Never consulted:** the per-user `user_agent_settings` rows, which admin user management already maintains.
- **Settings also wrote the shared row:** "Agent Profile" read and saved that row too, and RLS lets only app admins save it, so other agents could neither see nor fix their own details.
- **Affected fields in production:** 12 active agent fields, all `settings_agent` with source paths `agent_full_name`, `agent_license_number`, `agent_email` and `agent_phone` (for example `AGENT_NAME`, `AGENT_LICENSE_NUMBER`, `CONTRACT_BUYER_AGENT_NOTICE_*`, `CONTRACT_BUYER_ASSOCIATE_*`). `AGENT_INITIALS` has no source and no mappings.
- **No other cross-agent route in production:** no agent field has an Organization or Private default, catalog fallback or mapping override. No custom resolver reads agent data.
- **Affected packet:** Susan P.'s packet #13 (DRAFT, 6 forms), whose 6 agent values all equal Lee's details. Lee's own packets are correct, because the shared row is Lee.
- **Signing is not affected:** "Include me" uses the signer's own profile and login email.

**Fix.**
- **Packet owner's own profile:** `loadFieldResolverContext` loads the packet owner's ACTIVE `user_agent_settings` row (`fetchActiveUserAgentSettings`, keyed by `packets.owner_user_id`, never the viewer) into `context.agentProfile`.
- **Explicit mapping** (`resolveUserAgentSettingsField`):

  | Source path | Personal column |
  |---|---|
  | `agent_first_name`, `agent_middle_name`, `agent_last_name` | `legal_*_name` |
  | `agent_full_name` | first, middle and last joined |
  | `agent_license_number` | `trec_license_number` |
  | `agent_phone` | `phone` |
  | `agent_email` | `email` |
  | `agent_address` | `address_line_1`, then `address_line_2` |
  | `agent_city`, `agent_state`, `agent_zip` | `city`, `state`, `zip` |

  Unknown `agent_*` paths resolve to nothing.
- **Every agent path is routed to it:** this covers `settings_agent` paths, `agent_*` paths filed under `settings_brokerage`, and key-only `agent_*` fields. `resolveBrokerageSettingsField` now refuses `agent_*`, so the shared row can never supply agent identity.
- **No cross-agent fallback:** a missing profile or blank column leaves the field unresolved, so it uses the existing default chain and is otherwise blank, with source `empty`. Organization-scoped defaults are skipped for agent identity fields; the owner's own Private default still applies. No new warning or blocking step.
- **Settings:**
  - "My Agent Profile" reads and saves only the signed-in user's own row (`loadCurrentUserAgentProfile`, `saveCurrentUserAgentProfile`), with the same normalization as admin user management. It adds an "Address line 2" input.
  - An inactive row is shown as inactive and not edited.
  - The Brokerage Profile is labeled shared; it is editable only for active app admins (matching RLS) and read-only for everyone else.
- **Unchanged:** RLS and schema. `packets_select` and `user_agent_settings_select` both allow exactly the owner or an app admin, so every viewer who can resolve a packet can read its owner's profile. The legacy `brokerage_settings.agent_*` columns stay in place, unused for forms.
- **History preserved:** ordinary open still only inserts missing values. Refresh Values still never touches manual overrides, and FINAL or SIGNED forms still refuse resolution. Download PDF fills from the saved field instances. Values come out of the resolver with source `settings` as before, so Lee's existing agent values do not change on Refresh.

**Changed files.**
- **Resolution:** new `lib/user-agent-profile.ts`; `lib/field-resolver.ts`; `lib/types/brokerage-settings.ts`, where the unused helpers that copied agent data to and from the shared row were removed; `lib/types/field-source.ts` (label).
- **Settings and admin UI:** `components/settings/settings-page.tsx`, `agent-profile-form.tsx`, `brokerage-profile-form.tsx`; `components/admin/admin-user-detail-page.tsx` (description).
- **Tests and checks:** new `lib/agent-identity-resolution.test.ts` (`test:agent-identity`) and `scripts/validate-agent-identity-dev.ts` (`validate:agent-identity-dev`).

**Validation (development).**
- **Static checks:** `tsc --noEmit` clean; changed-files ESLint `--max-warnings=0` clean; `git diff --check` clean.
- **New regression tests:** `test:agent-identity`, 21 tests in 8 suites. They cover two agents resolving their own values; shared brokerage values; resolution by the packet owner, not the viewer; no inheritance of missing fields (including Organization defaults); Settings saves limited to the signed-in user; RLS policy assertions; overrides, sticky snapshots and FINAL refusal; and PDF output from saved values. With the old routing restored, 6 of them fail.
- **Development RLS check:** `validate:agent-identity-dev` passed against real RLS, using two temporary agents in development Davey Goosmann Realty that were removed afterwards.
  - **Resolution:** each agent's packet resolves that agent's own profile and the shared brokerage, and agent A cannot load agent B's packet.
  - **Settings:** an agent can read and save only their own profile, and other agents' rows are unreadable and unwritable.
  - **Brokerage:** non-admin agents cannot insert or update the shared brokerage row.
- **Existing development checks:** `validate:brokerage-settings-organization-dev` and `validate:packet-reference-ownership-dev` pass with the new resolver.
- **Full suite and build:** all 60 `test:*` suites pass (59 existing plus `test:agent-identity`), and `build:validate` passes.
- **Browser check (development, temporary non-admin agent, removed afterwards):**
  - Settings shows "My Agent Profile" with that agent's own details, not the shared row's.
  - Saving a changed license number persists after reload.
  - The Brokerage Profile shows the shared details, with every field disabled, no Save button, and "Only an administrator can change it."
- **Revalidated 2026-10-29, after merging `main` (#71):**
  - The application files are byte-identical to the reviewed commit `50e0f98`.
  - `tsc --noEmit`, changed-files ESLint and `git diff --check` are clean.
  - `test:agent-identity` passes 21 of 21. All 60 `test:*` suites pass, including the field-resolution, field-default, field-instance-sync, packet, fill-form PDF and storage suites. `build:validate` passes.

**Production rollout (each step needs Lee's approval).**
1. Merge the PR. The automatic production-target build takes no domain (`autoAssignCustomDomains=false`). *Done 2026-10-30: squash-merged as `1ebbca9`, with a tree identical to the reviewed head `9797a42`.*
2. Validate the candidate at its unique URL, read-only.
   - Lee's Settings shows "My Agent Profile" with his own details, and an editable shared Brokerage Profile.
   - No writes, no test packets and no Signings.
   - *Done 2026-10-30; see "Production candidate" below.*
3. Promote, then run the standard post-promotion smoke on both domains.
   - **Participant technical change:** none.
   - **Before and after promotion:** a read-only check that Lee's own record still matches the shared row on every mapped agent field (true on 2026-10-29), so his packets keep their values.
   - *Done 2026-10-30; see "Production release" below. Agent profiles and the brokerage row were unchanged by the release.*
4. Ask Susan to open Settings → My Agent Profile and confirm her details. Her record already has name, license, email and phone.
5. Remediate packet #13 (below), then mark the item complete.

**Production release (2026-10-30, 04:26–04:43 UTC; Lee authorized promotion).**

| Step | Result |
|------|--------|
| Preflight | Candidate READY at `1ebbca9` (Git build, `main`, `leeharbaugh/harbaugh-forms`). Both domains and the production target on `dpl_DGk3…`; `autoAssignCustomDomains=false`. All 25 Vercel environment rows identical to the previous release record. PR #72 open, unmerged, with only a preview build. Live deployment: 0 errors, warnings or 5xx; scheduled Cron 200 |
| Database before | Work and access operational; disclosure READY; 152 migrations. 2 Signings (archived TEST); no Signing events since 2026-10-28 20:23 UTC; 0 open ceremony sessions; every work item SUCCEEDED, every delivery ACCEPTED |
| Promotion | Guarded promotion script, dry run then execute: one fixed `vercel promote` from the neutral directory, 04:29:11–04:29:17 UTC. No build was created |
| After | Both domains and the production target on `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`, and both login pages embed it; `autoAssignCustomDomains=false` |
| Validation, each domain | Security checks 33/33, participant checks 8/8, smoke 100/100. Same coverage as the candidate, including Settings → My Agent Profile (Lee's own details) and the shared Brokerage Profile (editable for the admin, nothing saved), Fill Form PDF on a Final form, and both historical Signings. 0 HTTP 5xx; 0 hydration, page or console errors |
| Operational health | Runtime logs since promotion: 0 error, warning or fatal; the only 5xx are the checks' designed 503 probes. Scheduled Cron on the new deployment at 04:40:26 and 04:42:26 UTC, both 200 |
| Data | Read-only fingerprints before and after are identical for agent profiles (3), brokerage settings (1), all 1,071 field instances, packet #13 (60 instances, 2 overrides, 6 agent values still equal to the shared row, 6 DRAFT forms), Signings and events, work items and deliveries, packets, packet forms, contacts, properties, forms and Storage (101 objects). Only `user_preferences` changed, from the smoke sign-ins |
| Rollback | `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC` (`1cddb95`) READY. Not needed |

**Production candidate (2026-10-30, 04:06–04:10 UTC; validated before promotion).**

| Step | Result |
|------|--------|
| Candidate | `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz` at `https://harbaugh-forms-qs9cchvqs-lee-harbaugh-s-projects.vercel.app`: the automatic production-target Git build of `1ebbca9` (READY). `meta.githubCommitSha` and `gitSource.sha` both equal `1ebbca9`, ref `main`, repository `leeharbaugh/harbaugh-forms`. Only the two Vercel project aliases; no custom domain |
| Release classification | No migration, no environment change. Participant technical change: none |
| Security and fail-closed checks | 33/33. Headers and the strict `/sign` CSP are exact, and the login page embeds the candidate. Invalid participant, package and in-person links are refused (503, no cookie), and manager routes require login. Missing, wrong and swapped Cron and worker secrets return 401. No real-secret Cron or worker call was made |
| Participant checks | 8/8 |
| Authenticated read-only smoke | 100/100, signed in as Lee with a one-time link; the session was revoked afterwards. See the next row for the Settings checks |
| Settings checks | "My Agent Profile" shows Lee's own `user_agent_settings`: first name, last name, license, phone and email all match. The Brokerage Profile is labeled shared, populated and editable for the admin. Address line 2 is present. Nothing was saved |
| Other routes | Packets, Contacts, Properties, Collections, Forms, Settings, admin pages, Fill Form (Final form, PDF rendered) and the Signings pages render. The Create Signing title is blank and required. Admin controls show Signings enabled, work and access not suspended. Both historical Signings keep their stored titles |
| Errors | 0 HTTP 5xx; 0 hydration, page or console errors |
| Data | Signings, field instances (count, latest update, and all 60 on packet #13), agent profiles and the brokerage row are identical before and after. The browser's 25 non-GET requests are the same as the previous release's smoke: `user_preferences` saves, server-action reads, and Storage list and sign for document viewing |
| Production | Unchanged before and after: both domains and the production target on `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`; `autoAssignCustomDomains=false` |

**Not verified on the candidate or in production by design** (post-release items):
- A non-admin agent's view of Settings would need a sign-in as another production account.
- Individual-agent form resolution on a real packet would need a Draft form to be opened or refreshed, which writes field values.

These are covered by development validation and by the packet #13 remediation procedure below.

**Packet #13 remediation: result (2026-10-30, 17:36–17:55 UTC; Lee approved).**

| Step | Result |
|------|--------|
| Baseline | Production on `dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`. Database fingerprints identical to the post-release verification. Packet #13 owned by Susan, ACTIVE; 6 DRAFT forms; 60 ACTIVE instances, 2 manual overrides (two Buyer Rep intermediary checkboxes on pf#50); no Signing from it |
| Snapshot | Full packet #13 state (packet, forms, all instances with sources and override flags, placements, annotations, contacts, Signings, the owner's agent profile, brokerage row metadata), DPAPI-encrypted outside the repository with a recorded SHA-256. Susan's profile is ACTIVE with name, license, email and phone present and different from the shared row |
| Preview | Live resolver and the app's own planner, read-only. The 6 agent instances are on IABS (pf#49: name, email, license, phone) and the Buyer Rep Agreement (pf#50: name, license). Refresh on those two forms changes exactly those 6, from the shared values to Susan's; 0 unrelated updates; opening them inserts nothing; overrides untouched. TILA-RESPA and Wire Fraud Warning have never been opened (opening would insert 14 new values), and Home Inspection and Minerals have no mapped fields, so all four were left alone |
| Correction | Signed in as Lee (app admin) with a one-time link; the session was revoked afterwards. Opened pf#49 and pf#50 directly in Fill Form and used **Refresh Values** on each. Guards checked after each form. The browser issued exactly 6 `field_instances` updates. 0 browser errors. No Mark Final, Signing or Settings action |
| Verification | All 60 instances still present. Exactly 6 changed, only in `value` (and `update_date`). All 6 equal Susan's profile and none equals Lee's previous value. Source stays `settings`, and `is_override` is unchanged. Both overrides, the packet, all 6 forms (still DRAFT), placements, annotations, contacts, Susan's profile and the brokerage row are unchanged. Database-wide, only these 6 rows changed (all other fingerprints, including Storage, identical) |
| PDFs | Downloaded through Download PDF (no data change) and stored DPAPI-encrypted. Visual check: IABS Sales Agent row and the Buyer Rep Broker's Associate printed name and license show Susan's details; brokerage and broker rows show the shared brokerage |

**Finding: identity printed into Global form templates (no change made; Lee to decide).**
- **Scope:** a read-only scan of the 49 active form templates found 33 Global TXR templates whose blank PDF contains Lee's name and/or phone. It is usually a member footer line with the brokerage address, Lee's phone and his name, presumably from the forms source the templates were exported from.
- **Examples:** TXR-1501 (6/6 pages), TXR-1101 (11/11), TXR-2001 (16/16) and TXR-2201 (14/14). Twelve of those templates are used by active packet forms.
- **Not a field:** this is static PDF content, so the identity fix cannot affect it. Every agent's documents from these templates show Lee's footer, including Susan's Buyer Rep Agreement.
- **Decision for Lee:** whether to replace these templates with clean blank versions (or mask the footer area), and whether item 2 closes now with this tracked as a new item.
- *Update 2026-10-30:* Lee approved removing the footer. It is tracked as backlog item 10, with the method and development pilot done; see "Shared template personalized footers (2026-10-30; development pilot)". The precise inventory also corrects the count of Susan's packet forms carrying the footer: 5, not only the Buyer Rep Agreement.

**Packet #13 remediation procedure (as approved; carried out 2026-10-30).**
1. **Read-only snapshot before.**
   - Every ACTIVE field instance on packet #13: id, field key, masked value, `source`, `is_override` and `update_date`.
   - The `document_state` of its 6 forms, all expected DRAFT.
   - Susan's `user_agent_settings`: ACTIVE, with name, license, email and phone present.
   - Which forms carry the 6 agent instances.
   - That no Signing uses packet #13.
2. **Refresh only the forms with agent fields.** Susan (the owner) or Lee (app admin) opens each such form in Fill Form and clicks **Refresh Values**. Resolution uses the packet owner either way.
   - Refresh recalculates every non-override field on that form, so other fields may also change if linked contact or property data changed since August. Overrides stay unchanged. Do not refresh the forms without agent fields.
   - Do not mark any form Final during remediation.
3. **Read-only check after.**
   - All 6 agent instances equal Susan's own values, and none equal the shared row.
   - `is_override` is unchanged, and every form is still DRAFT. Packet #13 has 2 existing manual overrides, none on an agent field (production snapshot 2026-10-30); both must keep their values.
   - Any other changed instance is listed against the snapshot and reviewed with Susan.
   - No other packet changed.
4. **Visual check:** download each refreshed form and confirm Susan's name, license number, email and phone.
5. **Record:** update `project_status.md` and `decisions.md`, and mark `backlog.md` item 2 complete only after every completion criterion is met.

### Help & Getting Started planned (2026-10-28; post-launch item 2)

**Status:** planned, high priority; not implemented. Documentation-only change.

**Backlog order now** (`backlog.md`):
1. Remove the "DEV QA Test Signing" default title — **completed** ([PR #67](https://github.com/leeharbaugh/harbaugh-forms/pull/67)); live in production since 2026-10-29 03:15 UTC on `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`.
2. **Help & Getting Started — New User Walkthrough** — new; highest-priority remaining enhancement.
3. Save buttons at both ends of edit screens.
4. Additional Packet transaction statuses.
5. View and restore hidden or inactive Packets.
6. Publishing a Form with zero field mappings.
7. Scrolling to the Edit Form panel.

Items 3–7 were items 2–6; their descriptions are unchanged. Earlier entries that cite "items 2–6" refer to the old numbering.

*Update 2026-10-29:* the critical multi-agent identity correction was inserted as item 2. Help & Getting Started is now item 3 and still the highest-priority enhancement. The former items 3–7 are 4–8, and a deferred item 9 (incomplete agent identity warning) was added. See `backlog.md`.

**What is planned.** A Help menu or section, reachable from the main navigation, with:
- An eight-step, plain-English Getting Started walkthrough: Contacts, Properties, Forms (optional to add your own), Collections (optional to create your own), Packets, Fill and review, Send for signatures, Track and download.
- Direct links to the relevant pages where practical, available again at any time, and usable on desktop and mobile.
- Support contact: phone 817-881-4768 and email lee@harbaughbrothers.com.

The first release is a simple numbered walkthrough page; an interactive guided tour may come later. The full purpose, scope, user experience goals and suggested acceptance criteria are in the backlog file.

**Read-only check of the current app.** The main navigation already runs Contacts, Properties, Forms, Collections, Packets (at `/`), Signings, Settings, matching the walkthrough order. Create Signing starts from both the Packet page and the Signings page. Terminology is to be re-checked against live functionality at implementation.

### Help & Getting Started: implementation assessment (2026-10-29; not started)

**Status:** read-only assessment; item 2 (item 3 since 2026-10-29) was **not started** when this was written. The requirements in `backlog.md` are unchanged.

*Update 2026-10-31:* the page is now implemented in development. Use the live behavior, not the Settings finding below: My Agent Profile is each agent's own record, and Brokerage Profile stays shared. See "Help & Getting Started page (2026-10-31; development)".

**What exists today.**
- **No help:** there is no Help, Getting Started, onboarding or support-contact content in the workspace.
  - `/form-field-mappings` ("Field model") is an unlinked technical note.
  - `/protected` is leftover starter-template content.
  - `profiles.onboarding_status` (INVITED, ACTIVE) tracks account invitation only, not product onboarding.
- **Navigation:** `components/app-nav.tsx` is mounted by each section's `layout.tsx`. Its links run Contacts, Properties, Forms, Collections, Packets (`/`), Signings and Settings, plus Admin for admins. The links row scrolls horizontally on narrow screens; the account greeting and Logout sit in a fixed right-hand area.
- **Landing page:** sign-in lands on `/` (Packets), whose empty state is "No packets yet".
- **Login protection:** `lib/supabase/proxy.ts` requires login for every non-`/auth` route, so a new workspace page is protected automatically.
- **Signings visibility:** the Signings link and pages appear only when `NATIVE_SIGNING_ENABLED` is on (`lib/signing/feature-gate.ts`).
- **Building blocks:** `components/ui` already has Card, Button, Badge, `dropdown-menu`, `info-dialog` and `form-section`.
- **Preferences:** per-user preferences are a JSON document in `user_preferences` (`lib/user-preferences.ts`), so a future per-user flag would need no migration.

**Findings that affect the walkthrough wording.**
- **Settings:** both the Agent Profile and the Brokerage Profile save into the organization's single `brokerage_settings` row. Only app admins may insert or update it (migration `20260913200000`), so an ordinary agent can view Settings but not save it. Agent and brokerage fields on forms come from that row (`lib/field-resolver.ts`). *Update 2026-10-29:* this caused the multi-agent identity bug (backlog item 2). PR #70, not yet released, makes the Agent Profile personal.
- **Collections:** the nav says "Collections", but the page heading is "Packet Templates" (button "Add packet template"). Agents can create Private collections and copy shared ones; Organization collections are created by org or app admins. Only Published forms can be added.
- **Forms:** the page is "Form Templates" (button "Add form template"). An agent's own form is uploaded as Private and Draft, mapped with Map Fields, then published with Publish Form before collections and packets can use it. Global forms come from admins.
- **Packets:** **Create packet** starts by choosing a packet type (Buyer Rep, Listing, Contract Offer, Custom Packet). Then come the collection, contacts (roles assigned in order and editable later), property (not for Buyer Rep), Review forms, and Create packet. When no collection matches, the wizard says "Create a collection under Forms → Collections first.", which no longer matches the navigation.
- **Fill and download:** each packet form has **Fill form**, **Mark Final** and **Download PDF**, and the Packet page has **Download All Forms**. There is no separate Generate step.
- **Signings:**
  - **Start:** Create Signing from the Packet page (Packet owner, with an active brokerage membership) or from the Signings page.
  - **Draft preparation:** "Use this Packet" adds its parties, then documents are added and fields placed in Prepare Documents.
  - **Sending:** Send, or Begin In-Person Signing.
  - **Statuses:** DRAFT, IN PROGRESS, COMPLETE, DECLINED, CANCELLED.
  - **Completed documents:** each signed document, an Audit certificate and a Combined signed package, each with View and Download.
- **Representation Agreements:** a legacy page outside the navigation; leave it out of the guide.

**Recommended approach (for Lee's review).**
- **What:** one static, server-rendered `/help` page using the existing layout and AppNav pattern.
- **Contents:** a numbered Getting Started list in plain English, with links to each page. The Signings steps are shown only when the feature gate is on. A Support card with tap-to-call and email links.
- **How to reach it:** a Help link that is always visible on every workspace page.
- **No storage:** no database change, no progress tracking and no tour framework.
- **Optional later:** a one-line "New here? See Getting Started" hint on empty states; a dismissible first-visit notice stored in `user_preferences`; an interactive tour (the backlog marks this as later).

**Unchanged:** application code, production, Vercel, Supabase, data and Native Signing (live).

### Help & Getting Started production release (2026-10-31; live)

**Status:** live on both production domains since 02:59:38 UTC on 2026-11-01. Deployment `dpl_71GDkxSnQfgfNZK1w2TsoHSXsyYs`, commit `01f2c61` (PR #84's documentation plus the Help page from PR #83 and the menu correction from PR #85). Backlog item 3 is complete.

**Promotion.** The guarded promotion script confirmed the deployment was READY, built from `01f2c61` on `main` in `leeharbaugh/harbaugh-forms`, created after the current production Supabase key, and that both domains still served `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt` with automatic domain assignment off. The dry run passed. The execute step promoted that exact deployment and did not create a build. Afterward, both aliases and the production target are `dpl_71GDkxSnQfgfNZK1w2TsoHSXsyYs`, and automatic domain assignment is still off. `dpl_27dficHMYKj95tCZLeMXKweRshqd` was not promoted.

**Production Help.** On each domain, signed-out `/help` redirects to login. Signed in, the title is Help & Getting Started, Help is current in the fixed right-hand menu, and Logout is present and enabled. The walkthrough lists the seven core steps and, because Native Signing is enabled, steps 8 and 9. The copy distinguishes the personal My Agent Profile from the shared Brokerage Profile, and it marks adding a form and creating a packet template as optional. Links open Settings, Contacts, Properties, Forms, Collections, Packets, and Signings, and the matching menu item stays current. The packet-type chooser shows Buyer Rep, Listing, Contract Offer, and Custom Packet, and was cancelled. Phone is `tel:817-881-4768`. Email is `mailto:lee@harbaughbrothers.com`. The disabled Signing wording was not tested by changing production settings.

**Responsive menu.** At 320, 364, 390, 768, and 1440px the page does not scroll sideways, and Help and Logout stay inside the viewport. Keyboard focus reaches Help and the focus style is visible. At 320 the account greeting is visually removed from the menu layout. At 364 and wider it stays inside the menu. The section links scroll inside the row. At 320 and 364 the last section link is wider than the visible portion of that row; scrolling brings its end into view.

**Release checks, each domain.** 33/33 security and fail-closed checks, 8/8 participant checks, and 96/96 authenticated smoke checks. Login embeds `dpl_71GDkxSnQfgfNZK1w2TsoHSXsyYs`. The PDF worker returns 200. Missing, wrong, and swapped Cron and worker secrets return 401. Smoke reports Next.js 16.4.1, 0 HTTP 5xx, unchanged Signings, field instances, agent profiles, and the brokerage row. Fill Form was not opened. Runtime logs since promotion: 0 errors, warnings, or fatal messages. The scheduled Cron returned 200 at 03:06:26 UTC. The 503 responses in that window are the security checks' unavailable answers.

**Integrity.** Pre-promotion and post-promotion fingerprints match except `user_preferences`, which stays one row. It was created 2026-07-05 and updated 2026-11-01 03:06:17 UTC. Its keys are `table_column_widths` and `workspace_view`. Storage objects are unchanged. No packet, packet form, field instance, manual override, form template, mapping, contact, property, agent profile, brokerage profile, or Signing record changed. The 25 environment rows are unchanged in name, target, type, and update time.

**Participant technical change:** none.

### Help & Getting Started release candidate (2026-10-31; validated, not promoted)

**Status:** merged to `main` as `6b65bdf` (PR #83). Candidate `dpl_27dficHMYKj95tCZLeMXKweRshqd` is READY at https://harbaugh-forms-c70mjha4o-lee-harbaugh-s-projects.vercel.app and was not promoted. The 320px overflow found on this candidate is corrected on `main` as `321e0d2` (PR #85). *Update 2026-11-01: the corrected release is live; see "Help & Getting Started production release (2026-10-31; live)". This candidate was not the one promoted.*

**What was checked.** Signed-out `/help` redirects to login. Signed in, the page title is Help & Getting Started, Help is current in the fixed right-hand menu, and the account name and Logout are usable. The walkthrough has the seven core steps plus Signing steps 8 and 9, because Native Signing is enabled on this deployment. The off state remains covered by `test:help`: seven steps and no `/signings` link when the flag is off. Production settings were not changed. Internal links open Settings, Contacts, Properties, Forms, Collections, Packets, and Signings, and Help is still in the menu afterward. Phone is `tel:817-881-4768`. Email is `mailto:lee@harbaughbrothers.com`. The packet wizard was opened only far enough to see Buyer Rep, Listing, Contract Offer, and Custom Packet, then cancelled. Fill Form and the form editor were not opened.

**Layout.** At a desktop width and at 390px the page does not scroll sideways, and Help and Logout stay inside the screen. The section links scroll inside the menu. At 320px Logout extended past the right edge by about 44px. That overflow is corrected on `main` as `321e0d2` (PR #85): the section-link row no longer has a 6.5rem minimum, and below 360px the account name is visually hidden.

**Release checks.** 34/34 security and fail-closed checks, 8/8 participant checks, and 96/96 authenticated smoke checks. The Vercel build of `6b65bdf` is READY. No migration.

**Integrity.** Public-table hashes match the pre-check fingerprint except the single `user_preferences` row. Storage objects are unchanged. Both production domains still serve `dpl_E2LUBo8YdkxUgu12u6TeELLXvmdt`, and automatic custom-domain assignment is off.

**Participant technical change:** none.

### Help & Getting Started page (2026-10-31; development)

**Status:** implemented on `feat/help-getting-started`, then squash-merged as `6b65bdf`. *Update 2026-11-01: live in production; see "Help & Getting Started production release (2026-10-31; live)".*

**What shipped in development.**
- **`/help`:** a server-rendered page in the normal workspace layout. The existing login check covers it, because the path is not under `/auth`, `/login`, or participant `/sign`.
- **Walkthrough:** review My Agent Profile and the shared Brokerage Profile; add contacts; add a property when the packet type needs one; review Form Templates, with adding your own form optional; review Packet Templates (the Collections page), with creating your own optional; create a packet through Buyer Rep, Listing, Contract Offer, or Custom Packet; fill a form, Refresh Values on a Draft, and download PDFs. When Native Signing is enabled, two further steps cover Create Signing, Use this Packet, Prepare Documents, Send or Begin In-Person Signing, and the completed downloads.
- **Support:** Need Help? shows phone 817-881-4768 and email lee@harbaughbrothers.com as `tel:` and `mailto:` links.
- **Menu:** Help uses the same focus ring as the other menu links and sits outside the horizontally scrolling section list, beside the account name. On a narrow screen the account name truncates so Help and Logout remain on screen, and the section list keeps a small scrollable area.
- **One sentence in the packet wizard:** `NO_COLLECTIONS_MESSAGE` is now "Add a packet template under Collections first." The wizard still shows that sentence only when no packet template matches, and it still does not create a packet in that case.

**Left out on purpose.** No interactive tour, no stored onboarding progress, no first-visit notice, and no new empty-state hint. No migration. Help does not call packet, form, or Signing actions. Participant `/sign` pages do not gain the workspace menu.

**Validation.** `tsc --noEmit` clean. ESLint `--max-warnings=0` on the changed application files. All 63 `test:*` suites pass with 0 failures, including `test:help` (12) and the packet-workflow sentence test in `test:form-controls`. `build:validate` passes. Browser check against the development server (Native Signing on, matching production): a signed-out visit to `/help` redirects to login; after sign-in the page title is Help & Getting Started, Help is the current menu item, the nine steps and Need Help? are present, and the Settings link in the walkthrough opens Settings, where Help is still in the menu. At 390px the page does not scroll sideways; Help and Logout stay visible; Contacts remains visible and the rest of the section menu scrolls.

**Participant technical change:** none.

### Create Signing default title (2026-10-28; post-launch item 1)

**Root cause.** `components/signings/signings-list-page.tsx` initialized the Create Signing title with the literal "DEV QA Test Signing". It was added in `fb022a5` (2026-09-21, "Expose feature-gated Signings manager UI for local Native Signing QA") when the page was a local QA harness, and was never replaced when the page became the production Signings page. Any agent who did not retype the title created a Signing named "DEV QA Test Signing", and that name can appear in participant emails.

**Creation workflows found.**

| Workflow | Title before | Title now |
|------|--------|--------|
| Signings page, Create Signing (no Packet; a source Packet can be chosen later on the Draft) | Pre-filled "DEV QA Test Signing" | Blank, placeholder "Enter signing title"; Create disabled until a nonblank title is entered |
| Packet page, Create Signing | Server-derived "Signing — <Packet label>" | Unchanged, except a very long label is shortened so the title fits the 200-character limit (previously creation would have failed) |

No other development or QA title default exists in Signing creation. The Packet label has a non-blank database constraint, so the Packet path always has a meaningful title.

**Behavior.**
- The agent's typed title is sent exactly as entered (trimmed on the server) and is never overwritten. Choosing a source Packet on a Draft does not change its title.
- Required-title validation is unchanged: the button is disabled while the title is blank, the input is marked required, and the server still rejects a blank title ("A Signing title is required.") before any write.
- Existing Signings, their titles and rename are untouched. No migration.
- Authorization, consent, audit, delivery and completion code paths are not modified.

**Changed files.** `components/signings/signings-list-page.tsx`; `lib/signing/types.ts` (`defaultPacketSigningTitle`, `resolvePacketSigningTitle`); `lib/signing/packet-to-signing.ts` (uses the helper); new `lib/signing/create-signing-title.test.ts`, added to `test:native-signing-stage2`.

**Tests (12 new).** Creating from a Packet (label, blank or missing label, long label, server-derived wiring); creating without a Packet title (blank start, placeholder, no QA title in any Signing creation source); custom titles (preferred over the Packet label, sent as typed, set only by input); required title (disabled button, required input, server rejection of blank and missing titles without touching the database); existing titles (rendered as stored, no migration rewrites them, the default is not used by rename or listing). The key assertions were confirmed to fail against the previous list page.

**Validation.** `tsc --noEmit` clean; ESLint `--max-warnings=0` on the changed files plus `packet-detail.tsx` and `operations.ts`; `git diff --check` clean; all 59 `test:*` suites pass with 0 failures; `build:validate` passes.

**Participant technical change:** none. The change is manager-side only. Participants see whatever title the agent enters, as before.

**Release.** [PR #67](https://github.com/leeharbaugh/harbaugh-forms/pull/67), squash-merged. The automatic production-target Git build of the merge commit takes no custom domain (`autoAssignCustomDomains=false`). It was validated at its unique URL before promotion. Details are in local `security.md` R69. *Update 2026-10-29: Lee authorized the promotion; it is live in production since 03:15:47 UTC (production release below).*
- **Candidate (2026-10-29 02:33–02:40 UTC):** `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`, the automatic Git build of `1cddb95`. At its unique URL: 33/33 checks, 8/8 participant checks, 92/92 smoke; 0 runtime errors.

**Production release (2026-10-29, 03:10–03:25 UTC; Lee authorized promotion).**

| Step | Result |
|------|--------|
| Preflight | Candidate READY at `1cddb95` (`main`, Git integration). Both domains and the production target on `dpl_6FVk…`; `autoAssignCustomDomains=false`. All 25 Vercel environment rows identical to the launch record. Work and access operational; disclosure READY; 152 migrations. No real customer Signing: only the 2 archived TEST Signings, no Signing events since 20:23 UTC, 0 open ceremony sessions, every work item SUCCEEDED, every delivery ACCEPTED. Live deployment: 0 errors, warnings or 5xx since the launch validation; scheduled Cron 200 every 2 minutes |
| Release classification | No migration, no environment change, no participant notice (participant technical change: none) |
| Promotion | Guarded promotion script, dry run then execute: one fixed `vercel promote` from the neutral directory, 03:15:41–03:15:47 UTC. No build was created. The script's commit check was extended to accept a Git-integration build only when both recorded commit fields match, the ref is `main` and the repository is Lee's (decision "Release validation of a live build never runs Signing work with real credentials; Git-built candidates are promoted by verified commit") |
| After | Both domains and the production target on `dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`; `autoAssignCustomDomains=false`; environment rows unchanged |
| Validation, each domain | Security checks 33/33: headers and the strict `/sign` CSP exact; login embeds the new deployment; invalid participant, package and in-person links refused with 503 and no cookie; manager routes require login; missing, wrong and swapped Cron and worker secrets 401. Participant checks 8/8. Smoke 92/92: sign-in and sign-out, Packets, Contacts, Properties, Collections, Forms, Fill Form PDF, Settings, admin pages; the Create Signing title is blank, placeholder "Enter signing title", required and Create disabled; a typed title enables Create and blank or spaces disable it (never clicked); no "DEV QA" text; the Packet page shows Create Signing (not clicked); both historical Signings show their stored titles; admin controls "Signings enabled Yes, Work suspended No, Access suspended No"; 0 hydration, page or console errors; 0 5xx |
| Packet-derived title | Not exercised live, because that would create a Signing. Verified by the deployed commit's unit tests and the unchanged server derivation ("Signing — <Packet label>") |
| Operational health | Scheduled Cron on the new deployment: 03:16:26, 03:18:26, 03:20:26 and 03:22:26 UTC, all 200. Runtime logs since promotion: 0 error, warning or fatal; the only 5xx are the checks' designed 503 probes |
| Data | Database state identical to just before promotion: Signings, titles, events, work items, deliveries, ceremony sessions, disclosure and controls. Only the smoke sign-ins changed `auth` sessions and user preferences, as in every release |
| Rollback | `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`) READY; created after the production key update, so it carries the current credentials. Not needed |

**Not exercised by design:** the real Cron and worker were not called with real credentials (scheduled runs and logs were inspected instead), and no test Signing was created or sent. Private evidence: local `security.md` R70.

### Local workspace audit (2026-10-28; consolidation fully completed)

**Execution result (Lee approved; 21:20–22:00 UTC).**

| Step | Result |
|------|--------|
| Recheck | The inventory matched the audit; PR #63 was on `main`; Native Signing LIVE; no process used any worktree except the Cursor agent session |
| Preserve | 209 files (12.5 MB) copied into the primary folder's gitignored `_audit_tmp/worktree-archive-20261028/`, one folder per source worktree, with a SHA-256 manifest. Every copy matched before any removal, and again at the end. No environment file was copied |
| Documentation | [PR #64](https://github.com/leeharbaugh/harbaugh-forms/pull/64) (docs only) squash-merged as `e30ee13`. The automatic Git deployment did not take either production domain, and automatic domain assignment stays disabled |
| Primary on `main` | The superseded local docs and older backlog copy were committed to the local branch `archive/original-worktree-docs-20261028`. The folder was then switched to `main` and fast-forwarded to `e30ee13`. All 4,641 private files were byte-identical before and after |
| Validation | `npm ci`, `tsc --noEmit`, 59 of 59 `test:*` suites and `build:validate` pass; the built app starts and serves locally |
| Private tools | Five verifier scripts now load packages and `lib/signing` from the primary folder instead of the removed candidate checkout; their dependencies load, and the two local PDF tools run end to end. Operations, monitoring and emergency-suspension files are unchanged |
| Worktrees removed | `candidate-eb40577`, `candidate-eb40577-r2`, `docs-postlaunch-20261028`, `vercelignore`, `dupfix`, `hydration-prod`, `main-next-1641`, `next-1641-prod`, `next-patch`, `next-prod`, the Codex `r11-runtime-coverage` worktree, and the temporary PR #64 docs worktree. All used plain `git worktree remove`; each was checked for path, commit, processes, local changes and archived files first |
| Branches | 29 local branches deleted with `git branch -d` after confirming each matched GitHub. Kept: `main`, `archive/original-worktree-docs-20261028`, `implement-txr-1605-condo-dev`. No remote branch was deleted |
| Final checks | `git worktree prune --dry-run` reports nothing; the stash is unchanged; Native Signing LIVE; both domains serve the same production deployment; backups and recovery files are unchanged |

**Final worktree removal (Lee approved; 2026-10-29 02:13 UTC).**
- **Why it waited:** `harbaugh-forms-main-docs` (detached at `42dd7d5`) had been retained because the earlier Cursor agent worker ran from it.
- **Process check:** after Lee restarted Cursor, the only agent worker runs from the primary folder. The earlier worker's process ID no longer exists, and no process referenced the folder.
- **Content checks:**
  - Its two modified docs matched their archived copies; their only lines not on `main` were the superseded "proposed" wording.
  - Its untracked backlog copy was byte-identical to `main`.
  - All 32 ignored files were archived with matching SHA-256; there were no environment files; its commit is on GitHub.
- **Removal:** the two docs were restored, the duplicate backlog copy deleted, and the worktree removed with plain `git worktree remove`.
- **Afterwards:**
  - `E:\dev\harbaugh-forms` is the only registered worktree, and `git worktree prune --dry-run` reports nothing.
  - Private files, the archive, the stash, the archive branch, the operations files and the backups are unchanged.
- **Two older private production migration scripts** still reference the removed folder. They already refused to run, because they require an old commit, and are kept unchanged as historical records.

**Notes from validation (no action taken).**
- **Lint:** whole-repository `eslint .` also scans the ignored `.next` and `_audit_tmp` folders. Use the established changed-files lint.
- **Dependency audit:** `npm audit --omit=dev` reports 0. One moderate advisory affects only the development dependency `postcss-selector-parser`.
- **Test artifacts:** the `test:*` suite regenerates its own PDF regression artifacts in `_audit_tmp/pdf-regression/`.

**Scope.** This was a read-only inventory of every Harbaugh Forms folder on Lee's laptop.
- **Checked:** Git state, local-only commits, untracked and ignored files, unique files, private configuration, processes and disk use.
- **Method:** private file contents were compared by hash only, never read or printed.
- **Read-only:** no file, worktree, branch or stash was changed. The only edits are these documentation changes, uncommitted.

**Findings.**
- **One repository:** the 13 folders are all registered worktrees of one repository, whose Git data lives in `E:\dev\harbaugh-forms\.git`. No `harbaugh-forms*` folder is a standalone copy. `harbaugh-calculators` and `harbaugh-dfw-dashboard` are separate projects and out of scope.
- **Commits:** every local branch matches GitHub, except `implement-txr-1605-condo-dev` (one commit, 2026-07-24). All 8 of that commit's content files are byte-identical on `main`; only `.gitignore`, `package.json` and `project_status.md` have changed since. The branch is not checked out anywhere.
- **`main`:** checked out in `harbaugh-forms-main-docs`, 2 commits behind `origin/main`. That worktree holds the R68 documentation changes, uncommitted. Its untracked post-launch backlog copy is identical to the merged version.
- **The original folder, `E:\dev\harbaugh-forms`:**
  - **Branch:** `feat/signing-consent-withdrawal`, already merged via PR #56.
  - **Superseded files:** older versions of the two docs, and an older untracked copy of the backlog file.
  - **Private files:** all the private operational files (security log, environment files, audit and import evidence, exports), protected by `.gitignore` and `.vercelignore`.
  - **Size:** about 3.9 GB, of which 2.3 GB is the regenerable `.next` build cache.
- **`stash@{0}`:** contains only superseded "Gate C in progress" documentation text. It lives in the shared repository, so removing worktrees does not affect it.
- **Unique local files elsewhere:** about 10 MB of untracked evidence and scripts in six worktrees:
  - Gate D candidate and promotion logs (docs worktree).
  - R11 assessment evidence (Codex worktree).
  - Hydration and patch smoke scripts and diagnostics (hotfix worktrees).
  - One snapshot script (dupfix).

  None of it duplicates the original folder's `_audit_tmp`.
- **Environment file copies:** five worktrees carry a copy of the current development environment file. Removing those worktrees reduces how many copies of that secret exist; none is needed elsewhere.
- **Private tooling dependencies:**
  - Several private operations scripts read credentials from the primary folder by fixed path, so those files must stay where they are.
  - Five verifier scripts load packages from `harbaugh-forms-candidate-eb40577`. Repoint them to the primary folder before that worktree is removed.
- **Activity:** no development servers or editors were using any worktree. The current Cursor workspace is `harbaugh-forms-main-docs`, so the editor must be reopened on the primary folder before that worktree is removed.

**Classification.**

| Worktree | Branch / commit | Unique local files | Recommendation |
|----------|-----------------|--------------------|----------------|
| `harbaugh-forms` | `feat/signing-consent-withdrawal` `38a7579` (merged) | All private operational files; superseded doc versions | **KEEP** as the only permanent worktree, moved to `main` |
| `harbaugh-forms-main-docs` | `main` `42dd7d5` (behind 2) | R68 and audit docs (uncommitted); Gate D evidence (146 KB) | **REMOVE** after the docs merge and the evidence is preserved |
| `harbaugh-forms-candidate-eb40577` | detached `eb40577` | None (Vercel link only) | **REMOVE** after the five verifiers are repointed |
| `harbaugh-forms-candidate-eb40577-r2` | detached `eb40577` | None | **REMOVE** |
| `harbaugh-forms-docs-postlaunch-20261028` | `docs/post-launch-2026-10-28` (merged, PR #63) | None | **REMOVE** |
| `harbaugh-forms-vercelignore` | `security/vercelignore` (merged, PR #62) | None | **REMOVE** |
| `harbaugh-forms-dupfix` | `chore/duplicate-packet-forms-post-rollout-docs` (on GitHub) | 1 snapshot script; 5 regression PDFs | **REMOVE** after preserving them |
| `harbaugh-forms-hydration-prod` | `hotfix/packet-timestamps-prod` (on GitHub) | 5 smoke scripts and logs | **REMOVE** after preserving them |
| `harbaugh-forms-main-next-1641` | `security/next-16.4.1` (on GitHub) | 5 regression PDFs | **REMOVE** after preserving them |
| `harbaugh-forms-next-1641-prod` | `hotfix/next-16.4.1-prod` (on GitHub) | None | **REMOVE** |
| `harbaugh-forms-next-patch` | detached `7733493` | 24 diagnostic files; an `AGENTS.md` variant | **REMOVE** after preserving them |
| `harbaugh-forms-next-prod` | `hotfix/next-16.3.6-prod` (on GitHub) | 7 smoke and regression files; an `AGENTS.md` variant | **REMOVE** after preserving them |
| Codex `r11-runtime-coverage` | detached `23607be` | R11 evidence (102 files, 8.7 MB) | **REMOVE** after preserving them |

No worktree is archived whole: only its unique files are copied. **Recoverable space: about 7.0 GB** from the twelve worktrees. Optionally, deleting the primary folder's regenerable `.next` cache, with separate approval, recovers about 2.3 GB more.

**Procedure (Lee approved 2026-10-28; stop on any refusal or unexpected state).**
1. **Preserve unique files.** Copy, not move, every unique file listed above into a dated archive folder under the primary folder's gitignored `_audit_tmp`, one subfolder per source worktree, with a hash manifest. Verify every hash before continuing. Environment files are not copied.
   - **Done:** 209 files, 12.5 MB, every copy matched by SHA-256.
   - **Environment files:** every worktree's development environment file was a duplicate or subset of the primary's, apart from one local port override, so none was copied.
2. **Bring the docs to `main`.**
   - In `harbaugh-forms-main-docs`, move the backlog copy into the archive folder; it is identical to GitHub.
   - Create a documentation branch carrying the uncommitted R68 and audit changes, commit, and bring it up to date with `origin/main`.
   - Open a documentation-only PR and merge only with Lee's approval. This also frees `main`.
3. **Make the primary folder the `main` worktree.**
   - Commit its superseded doc versions to a local archive branch, so nothing is discarded.
   - Move its older backlog copy into the archive folder; it would block checking out `main`.
   - Switch to `main`, fast-forward to `origin/main`, and run `npm ci`.
   - The private ignored files stay in place.
4. **Repoint the five verifier scripts** to the primary folder's packages and confirm that they load.
5. **Remove worktrees** with plain `git worktree remove` (never `--force`). In `next-patch` and `next-prod`, first move the untracked `AGENTS.md`/`CLAUDE.md` into the archive. Reopen the editor on the primary folder before removing `harbaugh-forms-main-docs`.
6. **Clean up branches.** Delete local branches with `git branch -d` only, which refuses unmerged work. Keep `main`, the local archive branch and `implement-txr-1605-condo-dev`. Remote branches on GitHub are not touched. Leave `stash@{0}` as it is.
7. **Verify.**
   - `git worktree list` shows only `E:\dev\harbaugh-forms` on `main`, and `git worktree prune --dry-run` reports nothing.
   - The stash and the archive branch exist.
   - Private files, the archive manifest and the private operations tools are present, with unchanged hashes.
   - The production monitor check runs read-only.

**Not part of this plan:** encrypted production backups and their recovery note stay in their approved locations, unchanged. Older plaintext snapshot copies outside the repository are a separate security follow-up for Lee's decision. No force deletion, `git reset --hard`, `git clean` or destructive stash operation is used.

### Post-launch cleanup (2026-10-28; test-data cleanup completed)

**Cleanup outcome (Lee approved; 20:22–20:30 UTC).** Private details are in local `security.md` R68.

| Record | Before | After | Method |
|--------|--------|-------|--------|
| Signing `01713222-8006-45b7-8786-5df1aeb10a26` (Gate D) | COMPLETE, not archived | COMPLETE, archived 20:23:44 UTC | Archive Signing (application UI, as Lee); protected `SIGNING_ARCHIVED` event #16 |
| Signing `30211f2b-6fba-4514-88b1-2575b86eb898` (Gate E) | COMPLETE, not archived | COMPLETE, archived 20:23:51 UTC | Archive Signing; event #32 |
| Packet #17 "TEST PACKET FOR SIGNING ROLLOUT" | ACTIVE | DELETED (restorable) | Delete (application soft delete; the dialog named the Packet) |
| Packet form #66 (TXR-1501) | ACTIVE | DELETED | Same Delete action |
| Contact #29 "Kenneth Lee Harbaugh" | ACTIVE | DELETED | Guarded update: prechecks; exactly 2 rows asserted; owner unchanged |
| Contact #30 "Lee Test Seller" | ACTIVE | DELETED | Same update |

**Verification.**
- **Lists:** the default Signings list hides both test Signings, and Show archived lists them. The Packets list hides #17, and Show deleted lists it with Restore. The Contacts list no longer shows #29 or #30.
- **Evidence:** both Signings stay directly viewable with their completed-document controls. Event chains verify (16 and 32 protected events), prepared-document fingerprints MATCH, and all 6 artifacts read back byte-identical.
- **Storage:** unchanged, including all 10 test Signing objects and the Packet #17 PDF.
- **Data:** only the six records above changed (plus the 2 archive events and the cleanup sign-in). Packet contacts #13/#14 and the 48 field values are unchanged, and no real business record changed.
- **Live service:** no jobs or emails were generated. Native Signing is live, Cron answers `OK` on both domains, and the deployment and domains are unchanged.

**Exception (none affecting the result):** the database wrapper reported the update's success notice as an error, so its log stopped early. A read-only check confirmed the transaction committed with exactly the intended changes.

The inventory and the plan that preceded it follow.

**Documentation reconciliation.**
- The `harbaugh-forms-main-docs` worktree held the complete, current Gate A–E record. It was compared with the original worktree's modified docs and with `stash@{0}` ("Gate A-C docs before PR #58 sync"):
  - **Original worktree:** its four decision headings are short summaries of decisions already recorded here in full under retitled headings. The one record found only there, the independent R11 "INCOMPLETE" review, is now added (R11 section above and `decisions.md`).
  - **Stash:** only superseded "Gate C in progress" text.
- Stale statements (rotation "deferred to post-launch item #1", "production enablement not started", the old Next Steps list) now carry dated resolution notes rather than being deleted, so the history stays readable.
- Both worktrees and the stash are preserved unchanged.

**Post-launch backlog.** `Harbaugh_Forms_Post_Launch_Improvements.md` was added to the repository; previously it was only an untracked file in the original worktree, which is left unchanged. It has six active items:
1. Remove the "DEV QA Test Signing" default title from Create Signing.
2. Save buttons at the top and bottom of edit screens.
3. Packet lifecycle statuses (Closed, Did Not Proceed / Abandoned).
4. View and restore hidden or inactive Packets.
5. Publishing a Form with zero field mappings.
6. Scrolling to the Edit Form panel.

Credential rotation is complete and recorded historically.

**Synthetic production test data (read-only inventory, 20:00 UTC).**

| Category | Records | Exclusively test data | Real business references | Supported hide or remove path | Integrity impact | Must remain |
|----------|---------|-----------------------|--------------------------|-------------------------------|------------------|-------------|
| Gate D Signing | `01713222-8006-45b7-8786-5df1aeb10a26` (COMPLETE, ad hoc PDF, no source Packet) | Yes | None | **Archive Signing** (reversible, preserves all evidence; still viewable and downloadable by managers) | Hard deletion would destroy evidence; archive does not | Yes (evidence) |
| Gate E Signing | `30211f2b-6fba-4514-88b1-2575b86eb898` (COMPLETE, source Packet 17) | Yes | None | **Archive Signing** | Same | Yes (evidence) |
| Signing-side rows (both) | Participants 3; participant credentials 3; completed-package credentials 3; events 46 (chains 15 and 31); package revisions 2; document versions 2; fields 19; draft fields 19; placements 19; adopted marks 6; artifacts 6; work items 10 (all SUCCEEDED); delivery instructions 6 and attempts 6 (all ACCEPTED); entry, browser and package sessions; package access log 6; presence leases 3; draft source snapshots 2; Gate D prepared content 2; agent associations 2; event-chain state 2; idempotency 2 | Yes | None outside the two Signings | None needed; they follow the Signing | Any change would break chain, fingerprint or audit verification | Yes |
| Signing Storage | 10 private objects in `signing-artifacts` (Gate D 5: 43,045 bytes; Gate E 5: 1,297,033 bytes) | Yes | None | None needed | Removal would break artifact readback | Yes |
| TEST Packet | #17 "TEST PACKET FOR SIGNING ROLLOUT" (custom, no property, collection or agreement), owned by Lee | Yes | Only `signings.source_packet_id` of the Gate E Signing | **Delete Packet** (soft delete to DELETED, reversible with Restore) | None: the Signing uses frozen artifacts, not the live Packet | No |
| Packet document | Packet form #66 (TXR-1501), with its generated PDF (1 `generated-documents` object, 299,216 bytes) | Yes | Gate E `signing_documents` and `signing_document_versions` reference it as source | Set DELETED by Delete Packet; the PDF stays in Storage, as for any deleted Packet | None | The file stays |
| Fill Form values | 48 field instances on Packet 17 / form #66 | Yes | None | Left as-is under the deleted Packet (Delete Packet does not touch them) | None | Stays |
| Packet parties | Packet contacts #13 and #14 (both BUYER) | Yes | None | Left as-is under the deleted Packet; a per-contact soft delete also exists | None | Stays |
| TEST Contacts | #29 "Kenneth Lee Harbaugh" and #30 "Lee Test Seller", notes "TEST CONTACT FOR SIGNING ROLLOUT", owned by Lee | Yes | No agreements, no other Packets; only the Gate E participants' `linked_contact_id` | **No delete or archive action exists in the app.** The status column allows ACTIVE, INACTIVE or DELETED, and the Contacts list and picker show ACTIVE only | None: participants keep their own name and email snapshots | No |

- **Nothing else was created for the tests:** only Contacts 2, Packets 1, Packet Contacts 2, Packet Forms 1 and Field Instances 48, plus the Signing rows above. No Auth accounts or admin audit events reference them.
- Older smoke-test Packets (#6, #7, #8, #14, #15) were already soft-deleted earlier and need no action.
- The TEST Contacts carry Lee's own mailboxes, not client data.

**Proposed cleanup (needs Lee's approval; nothing has been changed).**
1. **Archive both completed test Signings** through the Signing page's **Archive Signing**, as Lee:
   - `01713222-8006-45b7-8786-5df1aeb10a26`
   - `30211f2b-6fba-4514-88b1-2575b86eb898`

   They leave the default Signings list but stay viewable and downloadable under "Show archived". Lifecycle stays COMPLETE, and artifacts, hashes and events are unchanged.
2. **Delete TEST Packet #17** through the Packet page's **Delete Packet**, as Lee. Packet #17 and packet form #66 become DELETED and leave the Packets list; it stays recoverable with **Restore**.
3. **Retire TEST Contacts #29 and #30** with a reviewed, asserted database update, `status = 'DELETED'` for exactly those two IDs, since no app action exists.
   - Precondition: Packet #17 already DELETED, and no other references.
   - This follows the soft-delete convention and the existing DELETED-contact precedent. It needs Lee's explicit approval as a direct database change.
4. **Keep everything else:** Signing rows, events, artifacts, Storage objects, the generated PDF, field instances and packet contacts. **No hard deletion.**
5. **Verify afterwards:**
   - Both event chains still verify, and all artifacts read back.
   - Manager download still works while archived.
   - Signings, Packets and Contacts lists no longer show the test records.
   - Native Signing controls are unchanged.

**Dependencies:** none prevent this cleanup.
- Archiving appends a protected archive event and sets `archived_at`; the chain stays verifiable.
- The Gate E Signing's `source_packet_id` link to a DELETED Packet is allowed, since deleted Packets are only ineligible for *new* Signings.
- Contacts have no supported UI path, which is why item 3 is a direct, asserted update.

### Native Signing launch (2026-10-28; LIVE)

**Status: operational for real customer transactions.** Private evidence is in local `security.md` R66.

| Item | Result |
|------|--------|
| Activation | Lee's final Gate E authorization. Access, then work, resumed at **2026-10-28 17:18:38 UTC** through the asserted database procedure. Epoch unchanged. No automatic re-suspension of any kind |
| Production | `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`) on both domains; production target the same; `autoAssignCustomDomains=false`. Database: 152 migrations; disclosure `esign-disclosure-2026-10-25-production-ready` READY; two TEST ONLY Signings COMPLETE (kept as evidence); no queued work or pending deliveries |
| Preflight | Baseline identical to the final backup; current key working; both Signings' evidence verified; DKIM correct; suspended-state checks passed; activation and emergency-suspension scripts dry-run |
| Security and participants | 35/35 per domain (headers and strict `/sign` CSP exact; invalid participant and package links refused; manager routes require login; invalid worker and Cron credentials rejected). Participant browser checks 8/8 per domain |
| Application | 85/85 authenticated smoke per domain: login and logout, Packets, Forms, Collections, Contacts, Properties, Fill Form PDF, Settings, admin, Signing management with Create Signing available (not clicked); admin controls "Work suspended No, Access suspended No"; both historical Signings open as Complete with their completed-document controls. 0 hydration, page or console errors |
| Workers | Real Cron and worker credentials: `200 OK`, 0 processed (no queue). Scheduled Cron every 2 minutes returning 200 |
| Logs and data | 0 server errors or warnings since activation. Only the controls row and sign-in rows changed; no Signing, participant, credential, job or email records created |
| Timing note | Validation ran about 2 h 18 min after activation because of a session pause. That interval had no Signing activity and no errors |

**Operating conditions (see `decisions.md` "Native Signing launch operating conditions").**
- **Accounts:** permissions unchanged; Susan's approved no-notice exception unchanged. All eligible accounts can now send under their existing permissions.
- **Recipient guidance:** recipients should expect `Harbaugh Forms <signing@send.harbaughrealestate.com>` and check Spam or Junk if needed.
- **Monitor the first real transactions closely:**
  - invitation acceptance and actual arrival;
  - bounces and failures (Resend dashboard);
  - consent and completion;
  - completed-package email;
  - Cron and worker health;
  - PDF finalization and Storage;
  - runtime errors.
- **Monitoring views:** the on-demand read-only status query (`q-launch-monitor.sql` in the private launch folder), the manager `/signings` pages, `/admin/signing-controls`, Vercel runtime logs and the Resend Emails log. No recurring monitor.
- **Backups:** maintain independent backups of newly completed Signing documents with periodic encrypted snapshots by the established procedure. The 2026-10-28 snapshot is the pre-launch recovery point.
- **Emergency:** the emergency-suspension script (work, then access) runs through the database with current credentials. It needs no deployment, and must never roll back to a pre-rotation build.
- **Post-launch work:**
  - invitation wording naming the agent and brokerage;
  - DMARC aggregate reporting;
  - legacy Supabase JWT-key retirement;
  - disclosure version on the audit certificate;
  - production use of in-person, decline and cancellation when first needed.
- **Accepted uncertainties:** E-SIGN legal review and PDF-access demonstration. These are not claims of legal certification.

### Final pre-launch backup and readiness (2026-10-28; done)

**Backup.** One new production recovery snapshot, using the established 2026-10-26 procedure (Lee approved). Private paths and hashes are in local `security.md` R65.

| Item | Result |
|------|--------|
| Archive | `harbaugh-forms-prod-snapshot-20261028T165902Z.7z`, 7-Zip AES-256 with encrypted file names, under the existing backup passphrase; in the approved local encrypted folder and the personal OneDrive folder (online-only) |
| Database | Full `pg_dump` of every schema (auth, public, storage metadata, migrations, realtime, vault, extensions); roles without passwords. 152 migrations, 3 Auth users, 0 Vault secrets; both synthetic Signings with all events, work items, deliveries and artifacts records; TEST Packet #17 and Contacts #29/#30 |
| Storage | All 101 current objects enumerated live, 37.1 MB: form templates 52, generated documents 39, Signing artifacts 10. Manifest with path, size, SHA-256, MD5 and ETag per object |
| Consistency | 111 table checksums identical before the dump, after Storage and after the restore test. Object list unchanged |
| Fingerprints | Every object matches its size and MD5 ETag. Every Signing artifact and prepared document matches the application's recorded SHA-256 |
| Isolated restore | Local localhost-only PostgreSQL 17: all 111 tables identical to production; schema identical except the usual re-deparsed CHECK constraints; only the expected Supabase-vault restore errors; cluster deleted afterwards |
| Archive verification | Integrity test, wrong passphrase rejected, names hidden, full extraction with 0 mismatches (138 files, 101 Storage objects) |
| OneDrive | Uploaded, then read back from the cloud. Same SHA-256; full extraction with 0 mismatches |
| Plaintext | This run's plaintext staging was removed after both copies verified. Earlier backups and archives untouched |
| Restoration | Instructions are in the archive's README (row-level repair, full disaster recovery, Signing restore rule). Extract to a short path; some object paths are about 190 characters |

**Readiness (read-only).**
- **Domains:** both pass 35/35 on `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`, with headers and CSP exact and participant links refused.
- **Suspension:** Cron and worker `SUSPENDED`; both suspensions active.
- **Signings:** both COMPLETE; event chains, prepared documents and all six artifacts re-verified.
- **Keys:** current production key works (Auth, REST, Storage); the exposed secret key is no longer listed by Supabase.
- **Email:** DKIM single record (active key); SPF unchanged.
- **Kill switch, queue and configuration:** the kill switch works with current credentials; no Drafts, in-progress Signings, unfinished work or pending deliveries; disclosure READY; Vercel unchanged; `autoAssignCustomDomains=false`.

**Remaining launch blockers:** none. Permanent activation is Lee's separate authorization. It uses the asserted resume procedure (access, then work); no deploy or migration is needed.

### Gate E: final two-participant production Signing (2026-10-28; passed; suspensions restored)

**Setup.**
- **Preparation:** Lee prepared everything in the manager UI while Signing was suspended:
  - TEST Contacts #29 "Kenneth Lee Harbaugh" (`leeharbaugh@yahoo.com`) and #30 "Lee Test Seller" (`leeharbaugh@gmail.com`).
  - TEST Packet #17 (custom, no property), both Contacts as Buyer.
  - **TXR-1501 Buyer/Tenant Representation Agreement – Long Form**, filled with synthetic data including a TEST ONLY provision.
- **Fields:** Draft fields were placed manually; production has no placement templates.
- **Timing:** the window opened after the DKIM cache horizon.
- **Controls:** resumed and restored with new asserted scripts, with a 3-hour auto-restore monitor.

| Item | Result |
|------|--------|
| Signing | `30211f2b-6fba-4514-88b1-2575b86eb898`, "TEST ONLY - Gate E two-party Signing 2026-10-28", source Packet 17, COMPLETE |
| Participants and fields | 2 remote Buyers. Each: Initials on pages 1 to 5, Signature and linked Date Signed on page 6 (14 fields). Each saw and could act on only their own fields; 0 cross-participant placements |
| Invitations | Resend accepted both (16:32:52 and 16:32:53 UTC). **Gmail: Inbox. Yahoo: Spam** |
| Authentication | Both providers: `dkim=pass` for `send.harbaughrealestate.com` (selector `resend`), SPF pass, DMARC pass (`p=none`). The R63 DKIM fix is confirmed |
| Ceremonies | Separate identity, disclosure and consent per participant (both bound to the production-ready disclosure). After the first Finish the Signing stayed In Progress with no finalization |
| Finalization | Started about 22 s after the last Finish (*/2 Cron), finished in about 5.5 s. Completed PDF 6 pages, 336 KB, letter size; audit certificate 2 pages; combined package 8 pages. No production limit hit |
| Integrity | Event chain verified (31/31 protected); prepared-document fingerprint MATCH; all three artifacts byte-identical to their recorded SHA-256 in the private bucket; marks inside their boxes (checked by text position and visually) |
| Completed package | Emails accepted and delivered to the **Inbox at both providers**; participant links downloaded from both mailboxes (4 access-log entries); manager View/Download of all three worked |
| Window | Resumed 16:31:39, restored 16:47:08 UTC (about 15.5 min). No other sender's activity. 0 server errors and 0 5xx inside the window |
| Data | Only Signing tables and this Signing's Storage objects changed during the window. Business data changed only through the intended TEST Contacts, Packet and Fill Form during preparation |
| After restore | Both suspended (epoch unchanged); Cron and worker `SUSPENDED`; participant and package links refused (503, no cookie) on both domains |

**Limitations and observations (not blockers).**
1. **Yahoo still files the invitation as Spam** despite full DKIM, SPF and DMARC pass, while Gmail delivers to the Inbox. The likely causes are new-domain reputation and the invitation's content, which doesn't name the agent.
2. **Tested scope:** remote signing with typed marks only. In-person, decline and cancellation remain development-proven.
3. **Broker data:** the TXR-1501 broker block printed Lee's real brokerage and associate defaults on this TEST document. The document is preserved as evidence and was sent only to Lee's mailboxes.
4. **Finalization latency:** it waits for the next Cron run, up to 2 minutes.

**Recommendation: GO for real-customer activation**, as a separate decision by Lee, with these conditions:
1. Agents tell clients to expect the email from `Harbaugh Forms <signing@send.harbaughrealestate.com>` and to check Spam or Junk. Yahoo users especially.
2. Watch the first real Signings' delivery and completion.
3. Keep the database kill switch ready.
4. Accepted standing items: the agent-account sender exception; optional legacy-key retirement; the optional invitation wording and DMARC reporting improvements.

### Signing email DKIM correction (2026-10-28; done)

**Result.** The duplicate DKIM record is removed. Private detail is in local `security.md` R63.

| Item | Result |
|------|--------|
| Defect | Two competing TXT records at `resend._domainkey.send.harbaughrealestate.com`, each a complete key; not one record split into strings |
| Authoritative value | The original Resend account, which sends the Signing emails (both test emails are in its log) and holds the Supabase Auth email domain, lists the key with fingerprint `5866fe61…` (`…KBgQDIOqiO…`). The other key (`d17e7f9a…`, `…KBgQCmJRg6…`) belonged to the unused duplicate account: stale |
| Impact before | Yahoo headers on both 2026-10-27 test emails: `dkim=perm_fail` for `send.harbaughrealestate.com`; DMARC passed only via SPF |
| Change | Lee deleted only the stale record in HostPapa after confirming it by its fragments |
| DNS after | One record (`5866fe61…`) at both HostPapa nameservers and 11 public resolvers. Any lingering caches expire by about 15:40 UTC today (4-hour TTL) |
| Unchanged | SPF, MX, return-path CNAMEs, DMARC (`p=none`), the `resend-domain-verification` TXT, and the Supabase Auth selector on the root domain |
| Resend | Domain and DKIM still Verified in the original account |

**Remaining (not launch blockers).**
1. Confirm `dkim=pass` for `send.harbaughrealestate.com` in the headers of the final Signing's emails (no test email was sent today).
2. DMARC aggregate reports (`rua`) before any future tightening.
3. New-domain reputation.
4. Optionally name the agent and brokerage in the invitation.
5. Optionally remove the domain from the duplicate Resend account.

**Optional future hardening (not a launch blocker).** Retiring the production legacy Supabase JWT API keys (`anon`, `service_role`). See "Credential rotation: complete".

**Ready for the final Signing:** yes. That is the Packet-based, two-participant production Signing, with separate approval.

### Credential rotation: complete (2026-10-28)

**Result.** Every credential exposed in the 2026-10-26 incident is replaced or revoked: development secret key, production database password, production secret key `default`, and the deployment-protection bypass. Private detail is in local `security.md` R58 to R62.

| Check | Result |
|-------|--------|
| Preflight | Live `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` (`eb40577`) on both domains; flag on; work and access suspended; disclosure READY; replacement key working; promoted deployment's Cron `SUSPENDED` |
| Revocation | Lee deleted the production secret key `default` (about 11:09 UTC). Supabase's key listing now shows the secret key `rotation_20261028` only, plus the publishable key (also named `default`, a different key, still working) and the legacy `anon` and `service_role` keys (enabled; never exposed) |
| Replacement key | Auth, REST and Storage 200; both domains' real Cron 503 `SUSPENDED`, 0 processed |
| Suites, both domains | 35/35 security and fail-closed; 8/8 participant; 82/82 authenticated smoke (login and logout, Packets, Forms, Collections, Properties, Contacts, Fill Form, Settings, admin, Signing management with controls enabled and work and access suspended); 0 hydration, page or console errors |
| Logs | 0 error, warning or fatal since revocation; all 5xx are 503 on designed suspended or unavailable paths; scheduled Cron `SUSPENDED` every 2 minutes |
| Data and configuration | Only smoke sign-in rows changed; no Signing activity; Vercel and all env rows unchanged; `autoAssignCustomDomains=false` |
| Kill switch | The suspension script connects with the new database password and reaches its write step (refused only because the test session was read-only) |

**Unexpected finding.** The previous deployment's key-dependent operations did **not** fail after revocation; its Cron kept returning `SUSPENDED`.
- Diagnosis: pre-rotation builds used Vercel's old `SUPABASE_SECRET_KEY`, which must be the legacy `service_role` key. That is the only other service credential still valid. It is not `default`, as the incident analysis had inferred.
- So the exposed `default` key was only ever used by local operations tooling, never by the live app.
- Revocation is proven by Supabase's own key listing and the dashboard. A direct refusal test was impossible because no copy of the old value was kept.

**Recovery procedure (from now on).**
- **No earlier deployment is a rollback target.** All are built before 2026-10-28 10:41:30 UTC: `dpl_8XsS…`, `dpl_G7Ww…` and older. They still function only through the legacy `service_role` key, and the recovery path must not depend on that or on any pre-rotation build.
- **Signing kill switch:** the database suspensions (`controls-restore.sql` via `prod-psql.ps1 -Write`), with no deployment.
- **Application rollback:**
  1. Fresh clean detached checkout of a pinned commit.
  2. `deploy-candidate-v2.ps1` dry run, then execute (picks up `rotation_20261028`).
  3. Candidate validation.
  4. Separate approval, then `promote-candidate.ps1` (without `-AllowOldKeyRollback`).
  5. Post-promotion validation.
- **Do not delete** historical deployments, backups or incident evidence.

**Open (Lee's decision; not done).** Optionally disable the production legacy JWT API keys (`anon`, `service_role`). The live app doesn't use them, and they were never exposed. Disabling them would make every pre-rotation deployment stop working server-side and confirm the diagnosis.

**Next launch tasks.**
1. Correct the duplicate DKIM record on `send.harbaughrealestate.com`.
2. One Packet-based, two-participant production Signing (separate approval).

### Credential rotation: replacement deployment promoted (2026-10-28; validated; old key still active)

**Authorized scope.** Promotion of `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ` and validation; **no revocation**. Private detail is in local `security.md` R61.

| Item | Result |
|------|--------|
| Pre-checks | All ten conditions matched: candidate READY at `eb40577`, built after the key update; Production `SUPABASE_SECRET_KEY` Sensitive and updated; no other variable changed; flag on; work and access suspended; disclosure READY; both domains on `dpl_8XsS…`; `autoAssignCustomDomains=false`; no Signing activity |
| Promotion | Guarded `promote-candidate.ps1` (dry run, then execute) running the fixed `vercel promote dpl_6FVk… --yes --timeout 5m` from the empty neutral directory; 10:57:05–10:57:11 UTC. No new build |
| Targets | `forms.harbaughrealestate.com`, `harbaugh-forms.vercel.app` and the production target all on `dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`; `autoAssignCustomDomains=false` |
| Security and fail-closed | 35/35 per domain: headers and strict `/sign` CSP exact; participant and package links refused; manager login gates; Cron and worker `SUSPENDED`, 0 processed |
| Participants | 8/8 per domain |
| App and auth | 82/82 per domain: login and logout, Packets, Forms, Contacts, Properties, Collections, Fill Form PDF, Settings, admin, Signing management visible with controls enabled and work and access suspended. 0 hydration, page or console errors |
| Logs | 0 error, warning or fatal. All 5xx are 503 on designed suspended or unavailable paths. Scheduled Cron at 10:58, 11:00 and 11:02 UTC returned `SUSPENDED` |
| Data | Only smoke sign-in rows changed; no Signing, credential, job or email activity; disclosure READY |
| Keys | Replacement `rotation_20261028` works (Auth, REST, Storage 200; promoted deployment's Cron `SUSPENDED`). Old `default` **still active** (the previous deployment's Cron also returns `SUSPENDED`) |

**Ready for revocation: yes.** No regression; no rollback needed.

**Revocation (separate approval).**
1. In production project `eetonalyyyssvkyfdoxh`, Settings, API Keys, Secret keys: delete **`default`** (the exposed key) and **keep `rotation_20261028`**.
2. **Immediate checks.**
   - Real Cron on both domains must still return 503 `SUSPENDED` (replacement key works server-side).
   - Real Cron on the previous deployment's unique URL must now fail. That proves the old key is revoked and that the live site never depended on it.
   - The replacement key still gets 200 on Auth, REST and Storage.
3. **Then re-run the suites:** 35, 8 and 82 per domain, plus runtime logs and data checksums.
4. **Reminder:** every deployment built before 2026-10-28 10:41:30 UTC, including `dpl_8XsS…` and `dpl_G7Ww…`, then stops working server-side and is no longer a rollback option. Rollback after revocation uses the database suspensions, or a guarded rebuild and promotion that picks up the replacement key.

### Credential rotation: production secret key (2026-10-28; candidate validated, not promoted)

**Authorized scope.** Create and install the replacement key; build and validate a candidate. Promotion and revocation of the old key were **not** authorized. Private detail is in local `security.md` R60.

| Item | Result |
|------|--------|
| State before | Matched the expected baseline exactly; intake byte-identical to the safety-tested version; clipboard history off |
| New key | `rotation_20261028`, created by Lee in production. Validated read-only before any write: Auth admin list, REST read, Storage bucket list all 200; development refuses it. Not the exposed key |
| Old key | `default` (exposed) **still active**, as required; the live deployment uses it |
| Ops file | Only `TARGET_SUPABASE_SECRET_KEY` changed (other 6 lines identical) |
| Vercel | Production `SUPABASE_SECRET_KEY` updated (value via stdin), read back Sensitive and Production-only; the other 24 variables unchanged. Clipboard cleared; no value printed |
| Build | Fresh clean detached worktree `E:\dev\harbaugh-forms-candidate-eb40577-r2` at `eb40577`. Guarded `deploy-candidate-v2.ps1`: 29 guards, upload set equal to the 933 tracked files, `--prod --skip-domain` from the empty neutral directory |
| Candidate | **`dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ`**, `https://harbaugh-forms-a02xz36fa-lee-harbaugh-s-projects.vercel.app`. READY, production target, created after the key update |
| Security and suspension | 35/35: headers and strict `/sign` CSP exact; participant and package links refused (503, no cookie); manager routes require login; Cron and worker `SUSPENDED`, 0 processed; bad secrets 401 |
| Participants | 8/8 browser checks: unavailable notice, no Signing cookie |
| App and auth | 82/82 smoke: sign-in and sign-out, Packets, Contacts, Properties, Collections, Forms, Fill Form PDF, Settings, admin, `/signings`, Create Signing visible (not clicked), Signing controls enabled, work and access suspended. 0 hydration, page or console errors |
| Logs and data | Candidate runtime logs: 0 errors, warnings or 5xx. Data: only smoke sign-in rows (`auth.users`, `user_preferences`); no Signing, credential, delivery or email activity. Disclosure READY |
| Live domains | Both on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY` throughout (35/35 rechecked after validation); `autoAssignCustomDomains=false` |

**Concerns.**
1. **Proof of key is indirect until revocation.** While both keys are valid, no runtime test can show which key the candidate uses. The evidence is ordering: the variable was updated and read back before the candidate was built, and Vercel injects env at build time. The definitive check comes right after revocation (step 6 below).
2. **Team URL moved.** The build also moved the team production URL `harbaugh-forms-lee-harbaugh-s-projects.vercel.app` to the candidate. It is login-protected, not a live domain, and moves with promotion anyway.
3. **Old deployments will stop working.** Every deployment built before 10:41:30Z UTC, including the live `dpl_8XsS…` and the earlier `dpl_G7Ww…`, carries the exposed key and stops working server-side once it is revoked.

**Next steps (each needs Lee's approval where noted).**
1. **Promote (approval).** Run `promote-candidate.ps1 -Candidate dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ -ExpectedLive dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY -ExpectedCommit eb40577ec25cdd83db2dc335680c60af45a693a8 -Execute`. Guards re-check everything first.
2. **Verify on both domains.** 35 checks, 8 participant checks, 82 smoke, scheduled Cron returning 503 `SUSPENDED`, runtime logs, data checksums.
3. **Rollback while the old key is active.** Run the same script with `-Candidate dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY -ExpectedLive dpl_6FVkEWE3G4ZfWQXMsFvKPJKZbVmJ -AllowOldKeyRollback -Execute`.
4. **Revoke (approval).** Lee deletes `default` in production API Keys, keeping `rotation_20261028`.
5. **Immediate re-check.** Repeat the domain checks and smoke.
6. **Definitive proof.** The promoted deployment still returns `SUSPENDED` from real Cron, which needs a server-side database read with its key. The old `dpl_8XsS…` unique URL, which has the old key, must now fail that same call.
7. **Rollback after revocation (no revoked credentials).**
   - Signing kill switch: the database suspensions via `controls-restore.sql` and the new database password, with no deployment.
   - App fault: fresh checkout of a pinned commit, `deploy-candidate-v2.ps1` (picks up the new key), validate, then `promote-candidate.ps1` without the rollback switch.
   - If the new key itself were at fault: Lee copies `rotation_20261028` again (or a new key), then the intake with `-UpdateVercelProduction`, rebuild and promote.

### Credential rotation: production database password (2026-10-28; done)

**Result.** The production `postgres` password is reset, installed and verified. Private detail is in local `security.md` R59.

| Item | Result |
|------|--------|
| Dependency preflight | Only the private ops file holds it, read at run time by the admin tools (psql wrapper, backup, migration dry run and push). Not used by Vercel (no database variable), the deployed app (the only code reference is migration tooling, not imported by the app) or Supabase Auth, Storage and PostgREST (their own platform roles). No stored connection credentials, Vault secrets or scheduled jobs in the database. No unexpected dependent |
| Tool | `rotate-intake-v2.ps1`, unchanged from the safety-tested version; isolated Windows PowerShell 5.1 process; clipboard history off |
| Reset | Lee, once, in Database Settings for `eetonalyyyssvkyfdoxh`; generated password saved in his password manager; never displayed or logged |
| Validation | Read-only production session with the new password before any write. Accepted on the fourth attempt, after about 60 s of pooler propagation; no second reset |
| Updated | Only `TARGET_DB_PASSWORD` in the private ops file (6 other lines unchanged, including both API keys); clipboard cleared |
| Admin tooling | `prod-psql.ps1` works read-only with the new password; the database kill switch (controls scripts) uses the same path |
| Production | Both domains on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`. 35/35 unauthenticated checks per domain, including Cron and worker `SUSPENDED`. 82/82 authenticated smoke per domain: sign-in, app pages, Fill Form PDF, Signing pages; 0 console or page errors. Native Signing on; work and access suspended; `autoAssignCustomDomains=false`. Vercel project and every env row identical. Data changed only in `auth.users` and `user_preferences` (smoke sign-ins) |

**Notes.**
- The old exposed password no longer works.
- The generated password is 16 characters, the dashboard default. It is acceptable; a longer one is optional at a future reset.
- The migration dry-run and push wrappers put the password in a `--db-url` process argument while they run. This predates the rotation; improve it before the next migration.

**Next (step 3, separately authorized).** The coordinated production secret API key replacement:
1. Lee creates a new production secret key and keeps the old one.
2. `rotate-intake-v2.ps1 -Credential ProdSecret -UpdateVercelProduction`.
3. A fresh detached checkout of `eb40577` and a guarded build with `deploy-candidate-v2.ps1`.
4. Validation, then stop for promotion approval.

### Credential rotation: development secret key (2026-10-28; done)

**Result.** The development Supabase secret key is replaced and the old exposed key `default` is revoked. Private detail is in local `security.md` R58.

| Item | Result |
|------|--------|
| Tool | `rotate-intake-v2.ps1`, byte-identical to the version that passed the 78-check safety suite; isolated Windows PowerShell 5.1 process; clipboard history off |
| Validation | New key accepted by development (Auth admin list, read-only) before anything was written |
| Updated | Ops file development entry; `SUPABASE_SECRET_KEY` in the `.env.local` of `harbaugh-forms`, `-dupfix`, `-hydration-prod`, `-main-next-1641`, `-next-patch` and `-next-prod`; Vercel Preview `SUPABASE_SECRET_KEY` (Sensitive, Preview-only, read back; 24 other variables unchanged) |
| Independent check | Exactly those 7 local files changed; all copies identical; no local file still holds the exposed key; production entries in the ops file untouched; installed key reads development Auth, REST and Storage (200); Vercel diff is the one Preview row |
| Revocation | Lee deleted `default`, keeping `rotation_20261027`. The old key is refused by Auth and REST (401 "Unregistered API key") and Storage (400); the new key still gets 200. The temporary sealed copy used for this proof is destroyed |
| Production | Unchanged: both domains on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`, `autoAssignCustomDomains=false`, Native Signing on, work and access suspended, disclosure READY, table checksums and all Production variables identical |
| Output | No credential value in any output, log or evidence file (scanned) |

**Notes.**
- The first clipboard reads held other text from the same dashboard page, not the key. The intake refused it and nothing changed; Lee then copied the revealed `sb_secret_` value.
- Existing Preview deployments, built before the change, carry the revoked key and can no longer reach the development database server-side. New Preview builds use the new key.
- Vercel Development uses a legacy JWT and is unaffected.

**Next (step 2, needs Lee's go-ahead).** Reset the production database password. Lee resets it in the production dashboard and copies it, then runs `rotate-intake-v2.ps1 -Credential ProdDbPassword`. That checks a read-only session through the pooler and then updates only the ops file's `TARGET_DB_PASSWORD`. Verify `prod-psql.ps1` read-only and the controls scripts' connectivity. No app or Vercel impact.

### Credential rotation: development secret key (2026-10-27; paused before key creation)

**Status.** Lee approved the development key only and chose to stop at the key-creation step. No key was created, read or installed; no local file, Vercel variable or Supabase setting changed. Private detail is in local `security.md` R57.

**Safety validation of `rotate-intake-v2.ps1`: 78 of 78 checks pass.** The test copy differed from the real script only in constant paths and endpoints. It used random dummy values and mocked Vercel CLI, Supabase Auth and psql, and was shown unable to reach real configuration. Proven:
- No value appears in output, exception text, logs or PowerShell history.
- Every Vercel process runs from the empty neutral directory with an exactly whitelisted argument string. No bare `vercel` command exists in the script.
- Only the ops file's development-key line and the six matching `.env.local` lines change, plus only the Vercel Preview row.
- Refusals, Vercel failures, hangs, missing read-backs and other-row changes all fail closed, with no deployment possible.
- The clipboard is cleared on every path.

**Defects fixed before use.**
1. The Vercel argument whitelist was case-insensitive and accepted a trailing newline. It is now exact.
2. Supabase answers "Forbidden use of secret API key in browser" to PowerShell's default `Mozilla/5.0` user agent, so key validation would have rejected every genuine key. It failed closed, but rotation could never finish. It now sends a non-browser user agent, confirmed live and read-only against development.

**Dependents found (read-only).**
- The ops file's development entry and six worktree `.env.local` files (unchanged from R52).
- Vercel Preview `SUPABASE_SECRET_KEY`, one Sensitive row.
- Vercel Development uses a legacy JWT, not the exposed key, so it is not affected.
- 100 or more existing Preview deployments were built with the old Preview value and lose development database access once the old key is revoked. They are SSO-protected previews; rebuild one only if needed.
- No local dev server is running.

**Production unchanged (verified at stop).** Both domains serve `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`; `autoAssignCustomDomains=false`; Native Signing on; work and access suspended; disclosure READY. Production table checksums and the full Vercel env listing are identical to the start.

**To resume (development key only).**
1. Lee turns off Windows Clipboard history (Settings, System, Clipboard). The intake refuses while it is on.
2. In project `ewxsxwzezhkeawnjvigx`, under Settings, API Keys, Secret keys: create `rotation_20261027`, keep `default`, and copy the new key.
3. Run `rotate-intake-v2.ps1 -Credential DevSecret -UpdateVercelPreview` in an isolated Windows PowerShell 5.1 process. Expected: HTTP 200, seven local updates, a Preview read-back, the clipboard cleared.
4. Read-only development check with the new key from the files.
5. Lee deletes `default`.
6. Prove the old key now gets 401 using the DPAPI-sealed copy, then delete that copy.
7. Re-verify production.

Then the production database password, then the coordinated production secret key and deployment.

### Gate D: launch-readiness review (2026-10-27; done; GO for rotation)

**Scope.** A read-only review: no deploy, migration, unsuspension, Signing, email, account, DNS, Resend or credential change. Private evidence is in local `security.md` R56.

**Baseline confirmed (18:33 UTC).**
- **Deployment:** both domains and the production target are on `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY` (`eb40577`, also `origin/main`); `autoAssignCustomDomains=false`.
- **Signing:** feature flag on; work and access suspended (epoch unchanged); disclosure `esign-disclosure-2026-10-25-production-ready` READY; the synthetic Signing COMPLETE with verified artifacts.
- **Accounts:** only the three preserved accounts, with the agent-account exception unchanged.
- **Credentials:** rotation outstanding; no new evidence of misuse.

**Deliverability.**

| Check | Finding |
|-------|---------|
| DKIM | **Defect.** `resend._domainkey.send.harbaughrealestate.com` publishes two different public keys (authoritative HostPapa DNS and public resolvers, order varies). One is almost certainly stale from the duplicate Resend account. A receiver that picks the stale key fails DKIM, which plausibly explains one email in spam and the other in the inbox. The Auth-email selector on the root domain has one key |
| SPF and return path | Correct: `send.send.harbaughrealestate.com`, CNAME to Resend's `send.forge.rmta.net`; aligned (relaxed) with the From domain |
| DMARC | `p=none` on `harbaughrealestate.com`, no reports (`rua`), inherited by `send.`. Not the cause: with SPF aligned, DMARC can pass regardless of the DKIM problem. Do not tighten: the root domain also sends through the web host's servers and Resend (Auth email), and there are no reports to prove all sources |
| Sender and content | From `Harbaugh Forms <signing@send.harbaughrealestate.com>`, Reply-To `lee@harbaughbrothers.com`, plain text, link on `forms.harbaughrealestate.com` (same organizational domain). The invitation never names the sending agent or brokerage, unlike the completed-package email. "Documents ready to sign" plus one tokenized link from an unfamiliar sender is a phishing-like pattern. Optional improvement |
| Tracking | The app sends text only and sets no tracking; there is no tracking-domain DNS. Open tracking cannot apply to text mail. Click tracking is a Resend domain setting; Lee confirms it is off |
| Reputation | The invitation was the first message from this domain to Yahoo; new-domain reputation is a likely contributor and improves with normal volume |
| Resend events and Insights | Not readable: the installed key is send-only by design. Lee checks the dashboard |

**Conclusion.** There is one specific defect: the duplicate DKIM record. Fix it, then launch with delivery monitoring and a "check spam or junk" line in the agent's own message to clients. No DMARC change. Lee's checks, none sending email:
1. In Yahoo, **View raw message** for both emails and read `Authentication-Results` (`dkim=`, `spf=`, `dmarc=`).
2. In Resend, Domains, `send.harbaughrealestate.com`: note which DKIM value is listed (it starts `…KBgQCmJRg6…` or `…KBgQDIOqiO…`). Confirm both emails show Delivered, read Deliverability Insights, and confirm click and open tracking are off.
3. At HostPapa, delete only the DKIM TXT value that Resend does not list.

**Minimum Gmail or Outlook test.** Make it part of the post-rotation synthetic Signing below: one participant at a Gmail or Outlook.com mailbox Lee controls and authorizes. No separate email.

**Functional coverage.**

| Capability | Production | Development |
|-----------|------------|-------------|
| Remote signing, consent, typed marks, Finish | **Proven** (synthetic, 1 participant) | Ceremony QA 83/83 |
| Finalization, completed PDF, certificate, combined package, delivery, participant download | **Proven** (chain 15/15, fingerprints, rendered pages) | Stage 6 and completion-delivery validators |
| Prepared content (Printed Name, Checkmark), ad hoc PDF | **Proven** | Draft-prep validators |
| Signing from a real Packet (TXR forms) | Not exercised | Draft-prep and Stage 4 validators; Prepare QA 90 |
| Multiple participants, isolation, parallel completion | Not exercised | Ceremony QA (2 participants plus copy recipient) |
| Sequential signing | Not supported by design: all participants sign in parallel | — |
| In person | Not exercised | Ceremony QA, device lock and unlock |
| Decline, cancellation, cancellation email | Not exercised | Ceremony QA decline; cancellation QA 31; validators |
| Manager view and download of completed documents | Not checked | Manager artifact access validator |
| Link resend, replace, revoke; consent withdrawal | Not exercised | Link-ops 28; withdrawal QA 7/7 |

No production failures and no untested core path. The material confidence gap is the **ordinary transaction shape**: Packet-sourced TXR forms at real size, with two signers, on Vercel's production limits. The synthetic used a 3 KB two-page PDF. Rotation also replaces the credential every Signing write uses, and suspended smoke checks cannot exercise those writes.

**Recommended test, after rotation and before real customers (separate approval; not a development phase).** One Lee-owned synthetic Signing:
- Source: a TEST Packet with a real TXR form.
- Participants: two remote, `leeharbaugh@yahoo.com` plus one authorized Gmail or Outlook address.
- Check: both complete, the manager downloads the completed documents, and delivery results are recorded.
- In person, decline and cancellation stay development-proven. Add an in-person participant only if Lee plans in-person use at launch.

**Final document review.** The stored combined package was rendered from a copy (evidence hash unchanged). Page 1 shows ✓ inside the Checkmark box. Lee's simple check: open the local evidence copy of the combined package (SHA-256 `a9d3021a…e6e9`, the same bytes as the stored artifact; location in local `security.md` R56), or the copy he downloaded, in Edge, and look at page 1, Section B. Rendered page images are kept with that evidence.

**Optional improvements (not blockers).**
- The invitation could name the agent and brokerage.
- The audit certificate could print the accepted disclosure version and fingerprint.
- DMARC aggregate reports (`rua`) before any future tightening.

**Rotation handoff.**
- **Inventory (unchanged from R52):**
  - Production secret API key: the ops file and Vercel Production `SUPABASE_SECRET_KEY`.
  - Production database password: the ops file only.
  - Development secret key: the ops file, six worktree `.env.local` files and Vercel Preview `SUPABASE_SECRET_KEY`.
  - The bypass secret is already rotated, and the publishable key is public by design.
- **Tools:**
  - `rotate-intake-v2.ps1` fixes the PowerShell hazards in the original. Vercel runs only from the empty neutral directory with whitelisted arguments, output is read asynchronously, the Vercel row is read back, psql stderr is handled, and STA and clipboard history are checked.
  - `deploy-candidate-v2.ps1` adds asynchronous reads.
- **Safeguards:** `.vercelignore` is in `eb40577` and the clean-checkout procedure stands. The rotation build needs a fresh detached checkout, because the existing one has `node_modules`.
- **Rollback:** after the old production key is revoked, no existing deployment is a usable rollback target. See the decision "Credential rotation runs before launch; rollback never relies on revoked credentials".

### Gate D: synthetic production Signing (2026-10-27; done)

**Setup.**
- **Recipient:** Lee confirmed the participant mailbox `leeharbaugh@yahoo.com`.
- **Document:** a generated two-page TEST ONLY PDF with fictional placeholders, uploaded directly to the Signing. It created no Packet, Contact or Form records.
- **Roles:** Lee performed the manager steps in his own browser, and personally performed the participant steps, including consent.
- **Controls:** access, then work, were resumed by an asserted database procedure with the access epoch unchanged, and restored the same way.

| Item | Result |
|------|--------|
| Signing | `01713222-8006-45b7-8786-5df1aeb10a26`, "TEST ONLY - Gate D synthetic Signing 2026-10-27", sender Lee, no source Packet. Draft 11:53, Sent 11:57, Complete 12:00:32 CDT |
| Invitation | Accepted by Resend (provider message id recorded); arrived in **Yahoo spam** |
| Ceremony | Identity affirmed, then the E-SIGN disclosure shown and consent given by Lee (bound to `esign-disclosure-2026-10-25-production-ready`, `802ad621…`), then typed signature and initials adopted, 3 marks placed, Finish |
| Completed PDF | 2 pages, valid PDF, TEST ONLY on every page. "LH" in both Initials boxes; "Lee Harbaugh" in Signature and Printed Name; "2026-10-27" in both Date Signed boxes; Checkmark placed on page 1 (vector; Lee to confirm visually) |
| Evidence | Audit certificate (2 pages): sender, brokerage, participant, prepared and completed SHA-256, and the 13-event chronology through the certificate boundary. Combined package (4 pages: document plus certificate). Event chain verified, 15 of 15 protected events. Prepared-document and all artifact fingerprints re-verified |
| Storage | 5 objects in the private `signing-artifacts` bucket under `signings/<id>/` only; other buckets unchanged |
| Completed package | Email accepted by Resend and delivered to the inbox; Lee downloaded the combined package from its link |
| Isolation | Only `leeharbaugh@yahoo.com` ever received Signing email. All 34 non-Signing application tables byte-identical; no other sender's Signings |
| Suspensions | Restored at 17:03:51 UTC; Cron `SUSPENDED` on both domains afterwards. Feature flag stays on |

**Unexpected behavior.**
- The invitation was filtered as spam.
- A monitoring-script deadline bug briefly restored the suspensions at 16:49:25, before the test began. Nothing was lost, and the controls were resumed again at 16:49:44.

**Before real transactions.**
1. **Deliverability:** improve inbox placement. Check the domain's reputation and authentication results in Resend, consider a stricter DMARC policy, and test Gmail and Outlook. Until then, tell participants to check spam.
2. **Audit certificate:** optionally print the accepted disclosure version and fingerprint. The binding is already stored.
3. **Lee confirms** the Checkmark and overall appearance in the downloaded package.

**Tested scope.** One remote participant, typed marks, ad hoc PDF. Not tested here: Packet-sourced documents, multiple participants, in-person signing, representative capacity, cancellation, decline and copy recipients. Those have development QA coverage. No claim of legal compliance certification is made.

### Gate D: feature-on promotion (2026-10-27; done)

**Promotion.** Lee approved promotion and validation only.
- `vercel promote dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`, 14:28:31–14:28:36 UTC, run as a fixed, guarded command from the neutral directory. No rebuild, variable, migration, account or credential change.
- Pre-checks all matched the approved baseline:
  - Candidate Ready and staged from `eb40577`, with the flag reading exactly `true`.
  - Domains on the previous build; `autoAssignCustomDomains=false`.
  - Work and access suspended; 152 migrations with the dry run up to date; disclosure READY.
  - Data identical to the end of candidate validation.

| Check (each domain) | Result |
|---------------------|--------|
| Domains | Both serve `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY` (login pages embed it); production target is the same; `autoAssignCustomDomains=false` after promotion |
| App and auth | 82/82 smoke: login, cleared-session logout, Packets (Chicago and Tokyo), Contacts, Properties, Collections, Forms, Settings, admin pages, Fill Form PDF, client navigation. 0 console, hydration or page errors; 0 5xx. Download PDF valid |
| Signing management | `/signings` renders, Signings nav link shown, Packet page offers Create Signing (not clicked). Admin controls: enabled Yes, work suspended Yes, access suspended Yes. Manager pages require login |
| Participants | Landings render the live bootstrap. Random well-formed links get 503 with no cookie, and the browser shows the unavailable notice. Session pages go to `/sign/unavailable`; random in-person token 503; no Signing cookie issued |
| Workers and Cron | Real secrets get `503 SUSPENDED`, 0 processed; bad credentials 401. Scheduled `*/2` Cron at 14:30:26, 14:32:26 and 14:34:26 UTC returned 503 (suspended) |
| Send and email | Blocked by access suspension at credential issuance, and email parks on suspension. Proven by the candidate's 242 unit tests; no Draft was created |
| Headers | `nosniff`, `DENY`, `frame-ancestors 'none'`; strict `/sign` CSP unchanged |
| Data | Only `auth.users` (smoke sign-ins) and `user_preferences` changed. All 40 Signing tables byte-identical: controls, epoch history and 7 disclosures only. 152 migrations; disclosure READY |
| Logs | 0 error, warning or fatal; 0 HTTP 403, 500, 502 or 504 since promotion |

**Who can do what now.** Every eligible account can open Signings and prepare Drafts under the existing permissions: Lee's two accounts, and the excepted agent account (no notice, Lee's approved exception). Nobody can send, issue participant links or send email while work and access are suspended.

**Rollback.** Feature-off `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` is Ready and works against the same 152-migration database: `vercel promote dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` with a fixed command from the neutral directory, then recheck `autoAssignCustomDomains`. Not needed.

**Next (separate approval).** The controlled activation for one Lee-owned synthetic Signing:
- Resume access and then, immediately, work.
- Prepare, Send and complete it.
- Verify the invitation and completed-package email: key, domain, From, Reply-To.

Accepted risks remain: the exposed credentials (post-launch item #1) and the no-notice exception. *Update 2026-10-28: the credentials were rotated or revoked before launch; the no-notice exception remains.*

### Gate D: feature-on candidate (2026-10-27; validated, promoted the same day)

**Safeguard.**
- [PR #62](https://github.com/leeharbaugh/harbaugh-forms/pull/62) adds only `.vercelignore`, squash-merged as `eb40577` with a tree identical to the validated head `5d8da6f`.
- It excludes local env and credential files, key stores, `security.md`, `_audit_tmp/`, `_import_tmp/`, `exports/`, `tmp/`, Supabase CLI state, root SQL dumps, dumps, archives, backups, session logs and build-info files.
- Tested with the Vercel CLI's own upload-selection code:
  - All 933 tracked files are still uploaded.
  - 29 dummy sensitive files were excluded.
  - A replay of the 2026-10-26 accidental upload excludes every private file.
- The PR's Vercel Preview built. The automatic production build of `main` (`dpl_3YW6rYL3fBV7uo2Skboxu7thpEPR`, feature-off) took no domain.

**Configuration.** `NATIVE_SIGNING_ENABLED=true` was added to Vercel Production as a readable Config value and read back exactly `true`. No other variable changed, and nothing in Signing work or access was unsuspended. Variable changes reach only new builds: the live deployment still answers Cron with `FEATURE_DISABLED`. Any later automatic build of `main` will also be feature-on, but not live.

**Candidate.** `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY`, `https://harbaugh-forms-mosqxegl9-lee-harbaugh-s-projects.vercel.app`.
- Built with the guarded `vercel deploy --prod --skip-domain` from a neutral directory against a clean detached checkout of `eb40577`.
- Uploaded files are identical to the commit (933 of 933). Production target, Ready, not promoted.
- Its `*/2` Signing Cron activates only on promotion.

| Check | Result |
|-------|--------|
| Auth and app | 82/82 feature-on smoke: login, cleared-session logout, Contacts, Properties, Collections, Packets (Chicago and Tokyo), Forms, Settings, admin users, organizations and audit, Fill Form PDF, client navigation. 0 console, hydration or page errors; 0 5xx |
| Signing management | `/signings` renders for the manager, and the Signings nav link appears. The Packet page shows Create Signing (not clicked). Admin Signing controls: Signings enabled Yes, Work suspended Yes, Access suspended Yes. Manager pages require login |
| Participants | Participant and package landings render the live link bootstrap. Random well-formed links are refused (exchange 503, no cookie), and the browser shows the unavailable notice. Ceremony, continue and package without a session go to `/sign/unavailable`; a random in-person token gets 503. No Signing cookie was issued |
| Send and issuance | Not exercisable without a Draft (out of scope). The activation-boundary and recovery-access suites on `eb40577` pass, including "wires issuance to requireIssuanceAccessEpoch", which refuses while access is suspended |
| Workers and email | Real Cron and worker secrets: `503 SUSPENDED`, 0 processed. Bad credentials get 401. Delivery and cancellation suites pass "parks invitation and completed-package email on access suspension" and "blocks invitation and finalization when work is suspended" |
| Unit | 242/242 across stage2 (feature gate, authority), stage4, recovery access, production readiness (worker routes and feature), completion delivery, cancellation notices |
| Headers | `nosniff`, `X-Frame-Options: DENY`, `frame-ancestors 'none'`; the strict `/sign` CSP is unchanged |
| Disclosure, data | 152 migrations; disclosure READY (`802ad621…da98`). Only `auth.users` (smoke sign-in) and `user_preferences` changed. Signing tables hold only baseline rows; 0 Signings, participants, credentials, work items and delivery instructions |
| Logs | 0 error, warning or fatal; 0 HTTP 500, 502 or 504 |
| Live | Both domains and the production target on `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`; Cron `FEATURE_DISABLED`; participant routes show the feature-off notice; `autoAssignCustomDomains=false` |

**Promotion effect (separate approval).** Signing management and Draft preparation become available to every eligible account under the existing permissions, including the excepted agent account. Sending, participant access, workers and email stay blocked until work and access are resumed (later approval). Rollback target: `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`.

**Accepted risks at promotion.** The exposed credentials stay active until post-launch item #1. The excepted agent account has had no sender notice. *Update 2026-10-28: the credentials were rotated or revoked before launch.*

### Credential-exposure remediation (R51/R52) (2026-10-26; resolved 2026-10-28)

*Resolved 2026-10-28.* Every exposed credential was replaced or revoked before Native Signing launched: the development secret key, the production database password and the production secret key `default`; the bypass secret had already been rotated. See "Credential rotation: complete (2026-10-28)". The record below is kept as the incident history. Its "deferred to post-launch item #1" status (Lee's decision of 2026-10-27) was superseded when Lee moved rotation ahead of launch.

**Gate D is paused** until rotation completes. Private detail is in local `security.md` R51–R52; no credential value is recorded anywhere.

| Credential | Exposed | Consumers | Action |
|------------|---------|-----------|--------|
| Production Supabase secret API key (`default`) | Yes; also printed in this session's tool output | Ops file; Vercel Production `SUPABASE_SECRET_KEY` (live, most likely) | Lee creates a new key. Install in the ops file now. Install in Vercel Production, then rebuild and promote (separate approval). Revoke the old key only after the live deployment runs the new key |
| Production database password | Yes | Ops file only (no app or Vercel use) | Lee resets it in the dashboard; intake verifies a read-only session, then updates the ops file. No live impact |
| Development Supabase secret API key (`default`) | Yes | Ops file, six worktree `.env.local` files, one local Codex transcript | Lee creates a new key; intake updates every copy, optionally Vercel Preview; then revoke the old one |
| Vercel deployment-protection bypass | Yes (19 audit JSON dumps) | Smoke tools read it from the API | **Rotated** (revoke plus regenerate); custom domains unaffected |
| Production publishable key | Yes | Browser clients | Public by design; not rotated |
| Signing keys, Cron and worker secrets, Resend key, backup passphrase, legacy JWT keys | No | — | Not rotated |

- **Access evidence.** No sign of use in the database: no new sessions, tokens, Auth audit entries, Storage writes or events, and checksums unchanged. Vercel exposes no team access log on this plan. Lee should review the Supabase Logs Explorer (secret-key API requests and `postgres` connections since 22:56 UTC).
- **Flag.** `NATIVE_SIGNING_ENABLED` removed from Production; the 16 original variables are unchanged. Live Cron returns `FEATURE_DISABLED`; work and access suspended.
- **Safeguard.** A `.vercelignore` excludes `.env*`, key files, `security.md`, `_audit_tmp/`, `_import_tmp/`, `exports/`, `tmp/`, `supabase/.temp/`, dumps and build-info files. It excludes 0 tracked files, so builds are unaffected, and it would have excluded every private file in the accidental upload. It is prepared on branch `security/vercelignore`, uncommitted, and needs a PR.
- **Deploy rule.** All later Vercel CLI deployments run from a neutral directory with `--cwd` pointing to a clean detached checkout, never the development worktree. No bare `vercel` command.

### Gate D: feature-on preparation stopped (incident) (2026-10-26)

**Sender policy.** Lee approved an initial-rollout exception for the one remaining agent account. No email was sent and no acknowledgment is claimed. The account is unchanged and will have Signing access when the flag is live. Lee's two accounts need no separate acknowledgment. See decision "Initial-rollout sender-policy exception for the remaining agent account".

**Preflight (code on `42dd7d5`, plus a live check).**

| Control | Effect with `NATIVE_SIGNING_ENABLED=true`, work and access suspended |
|---------|--------------------------------------------------------------|
| Flag | Read per request on the server (`=== "true"`). Vercel applies variable changes only to new deployments, so the live build is unaffected until a rebuilt deployment is promoted. Verified: Cron returns `FEATURE_DISABLED` on both domains after the variable was added |
| Managers | `/signings`, Create Signing, Draft preparation and uploads under the existing permissions: own Signings, organization admins for their brokerage, delegated Transaction Coordinators. Any active account, including the excepted one, can create Drafts once a feature-on build is live |
| Send and in person | Activation issues participant credentials through the access-epoch check, which throws while access is suspended. Send fails before any credential, link or invitation exists. In-person handoff, entry, ceremony and package sessions refuse in the same way |
| Participants | Every bearer and session validation denies while suspended (generic unavailable message) |
| Workers and email | The worker batch returns `SUSPENDED` without claiming work. Invitation, completed-package and cancellation handlers check work and then access suspension before `sendSigningEmail`, and park |
| Epoch | The Gate B epoch (hash `c91184fc`) is unchanged. Credentials are epoch-bound; none exist |

**Incident.**
- A scripting error in a re-add of the flag started a bare `vercel` in the original worktree. That created Preview deployment `dpl_CWQarGYFtEVrioYmdihqaeap52pv`.
- The upload included the worktree's ignored private files: the production ops credentials file, `security.md` and `_audit_tmp/`.
- The deployment was private, SSO-protected and unaliased, with no logged requests. Lee is the only Vercel team member.
- Deleted at 23:03 UTC. Production domains, data and other variables unchanged.
- **Lee to decide:** rotate the production database password and the production secret API key (the latter also requires updating Vercel's `SUPABASE_SECRET_KEY` and rebuilding), and optionally the development secret key.
- **Prevention:** run the Vercel CLI only from a neutral directory, against a clean detached worktree; consider a `.vercelignore`.

**Not done:** no feature-on candidate was built or validated. No unsuspension, email or Signing.

**Before resuming:**
1. Lee's rotation decision.
2. Replace the Sensitive `NATIVE_SIGNING_ENABLED` row with a readable Config row and verify it is exactly `true`, or remove it if not resuming.
3. Build the candidate with `vercel deploy --prod --skip-domain` from a clean detached checkout of `42dd7d5`, with a neutral working directory.
4. Run the established unique-URL validation with feature-on expectations.

### Production recovery snapshot (2026-10-26)

**Status:** done and verified. Lee approved one backup plus the OneDrive copy. The procedure is the Gate A one. The database was read only, nothing was relinked, and no ACL, Codex setting or existing backup file changed. Private paths, connection handling and hashes are in local `security.md` R50.

| Item | Result |
|------|--------|
| Captured | 2026-10-26, `pg_dump` 22:39:41–22:40:01 UTC; Storage 22:40:33–22:41:23 UTC. Production on `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`, Native Signing off, work and access suspended |
| Database | Full `pg_dump -Fc` of every schema: data, Auth, Storage metadata, `supabase_migrations` with 152 migrations. 115 tables, 6,736 rows; 2,135 TOC entries; 0 dump errors. Roles dump: 16 roles, no passwords. 0 Vault secrets |
| Storage | All 90 current objects, enumerated fresh, at their bucket paths: `form-templates` 52 (13,376,302 bytes), `generated-documents` 38 (22,130,543), `signing-artifacts` 0. Every size matches, and every MD5 matches its ETag |
| Consistency | Per-table checksums identical before the dump, after Storage and after the restore test; the object list was identical before and after the download. One consistent point in time |
| Isolated restore | Postgres 17.9, localhost only, removed afterwards. The only errors were the expected local role differences and the 8 `supabase_vault` errors, as at Gate A. All 115 tables identical row for row. Catalog identical except 53 re-deparsed CHECK definitions (same names and values). Restored: 152 migrations, 3 users, 90 object rows, controls suspended, disclosure ready with matching fingerprint, 0 Signings |
| Archive | 7-Zip AES-256 with encrypted file names, 17,299,130 bytes, under the existing backup passphrase. Inner manifest 125 files with README and recovery steps. Integrity passed; wrong passphrase rejected; names hidden without the passphrase; full extraction matched all 125 files and all 90 objects |
| OneDrive | Copied next to the existing backups. OneDrive uploaded it and freed the local copy. It was then retrieved from the cloud and re-verified with the same SHA-256 and the same full results. Online-only again. The October 24 archive, the Signing-key bundle and the recovery note are unchanged |
| Plaintext | One staged plaintext copy remains in an owner-only folder outside the backups folder and every Git worktree. It is not sandbox-readable, and no ACL was changed. Verification extractions were deleted. Removing the staged copy waits for Lee's cleanup approval |

**Remaining gaps.**
- Supabase project configuration (Auth URLs, templates, SMTP) and Vercel settings are not in any backup.
- There are no managed Supabase backups (plan to be confirmed).
- Recurring snapshots and restore tests are not scheduled.
- Laptop disk encryption is off.
- The staged plaintext copy and the Gate A plaintext folder remain until cleanup is approved.

**Recommended minimal recurring schedule (needs Lee's approval; nothing scheduled).**
- **Weekly:** one encrypted snapshot by this procedure, verified, copied to OneDrive and verified by cloud read-back.
- **Before every production change:** a snapshot before every production migration, Gate step, account deletion and Native Signing activation.
- **Quarterly:** a full isolated restore test.
- **Retention:** the last 4 weekly snapshots, one per month for 12 months, and the latest before-change snapshot. Prune only with approval.

### Backup and recovery review (2026-10-26)

Read-only. No backup file, ACL, Git state or production setting was changed, and nothing was decrypted or downloaded. Private locations and recovery details stay in local `security.md` and the backups folder's README.

**1. Supabase production (`eetonalyyyssvkyfdoxh`).**

| Item | Finding |
|------|---------|
| Managed backups | Supabase lists none (`backups: null`). PITR is off. WAL-G is reported enabled, but it is platform-internal and offers nothing to restore from. Same as Gate A |
| Plan | Not readable with the CLI. No daily backups suggests the Free plan; Pro keeps daily backups for 7 days. **Lee to confirm** in the dashboard (Organization → Billing, and Project → Database → Backups). If Free, the project can also be paused after inactivity |
| What managed backups would cover | Database only: data, Auth tables and Storage *metadata*. Never the Storage files, Edge config, or project settings such as Auth URLs, email templates, SMTP and API keys |
| Database | 23 MB; 152 migrations |
| Storage | 3 private PDF buckets, about 34 MB: `form-templates` 52 objects (13 MB), `generated-documents` 38 (21 MB), `signing-artifacts` 0 |
| PDFs | No independent protection apart from the Gate A copy. Of today's 90 objects, 85 are in that copy; 5 newer ones (1 template, 4 generated) are in no backup |

**2. GitHub.**
- **Pushed:** `origin/main` equals local `main`, `42dd7d5`. Every application code and migration commit is pushed. The one local-only branch, `implement-txr-1605-condo-dev` (`e0f38d2`), has identical content on `main` (PR #17).
- **Not in Git:**
  - This worktree's Gate A–D documentation: `project_status.md` and `decisions.md`, about 1,100 added lines.
  - The original worktree's `Harbaugh_Forms_Post_Launch_Improvements.md`: 5 items, no secrets or email addresses.
  - The original worktree's condensed entries in `decisions.md` and `project_status.md`, including the historical R11 INCOMPLETE entry that exists only there.
  - Stash `stash@{0}` ("Gate A-C docs before PR #58 sync"). It is mostly carried into these docs; 16 superseded interim lines are not.
- **Worktrees:** 9 (one under the Codex folder). All others are clean, apart from generated `AGENTS.md` / `CLAUDE.md` files.
- **Should eventually be committed:** these docs, the improvements backlog, and the reconciled original-worktree entries.
- **Must stay out of Git:** `.env.local`, `.env.ops.production`, `security.md`, `_audit_tmp/` (about 956 MB in the original worktree), `exports/`, `_import_tmp/`, `tmp/`, the generated agent files, and everything in the local backups folder: dumps, PDFs, DPAPI blobs, recovery records, trackers.

**3. Existing backup.**
- **Gate A snapshot (2026-10-24 02:28 UTC):**
  - Full `pg_dump` of every schema: Auth, Storage metadata, migration history.
  - A roles dump without passwords.
  - All 85 Storage objects at their paths.
  - A SHA-256 manifest (127 files, 37 MB) and a README with the restore steps.
  - Verified by an isolated restore (row-for-row match) and object hashes.
- **Encrypted copy:** a 7-Zip AES-256 archive with encrypted headers, 17.4 MB. One copy is local and one is on OneDrive, online-only and not hydrated here. The passphrase is in Lee's password manager (MATCH-verified at Gate C). A separate encrypted bundle holds the production Signing keys.
- **Not in the snapshot:** Supabase project configuration, and anything created after it, including the migrations from Gates B–D.
- **Reusable:** yes. The Gate A connection wrapper, the read-only `pg_dump` and Storage-copy procedure, the manifest, and `encrypt-and-verify.ps1` all apply to new snapshots.
- **Plaintext:** the current method leaves a plaintext folder until it is deleted, and verification extracts to a temporary folder, deleted afterwards. With BitLocker off (Gate A, R41), deleted plaintext may stay recoverable on disk. A plaintext-minimal variant: pipe `pg_dump` into 7-Zip, stage PDFs in a temporary folder, encrypt, verify by hash, then delete the staging.

**4. Proposed plan (pending Lee's approval; nothing implemented).**
1. **Managed backups:** confirm the plan. Moving production to Pro gives daily 7-day database backups and no inactivity pausing. PITR is an optional paid add-on, useful once real Signings exist.
2. **Own encrypted snapshot (database plus Storage):**
   - **Cadence:** weekly; before every production migration, gate or deletion; and within a day of creating important documents.
   - **Method:** reuse the Gate A procedure, encrypt with the same scheme, verify, then copy to OneDrive.
   - **Retention:** 4 weekly snapshots, plus the latest before-change snapshot, plus 12 monthly snapshots.
   - **First one:** take it now, after Gate D's feature-off promotion. It covers the 5 unprotected PDFs and the Gate B–D schema.
3. **Restore test:** quarterly and after any procedure change. Restore into an isolated local Postgres, compare row counts, and check object hashes.
4. **Configuration record:** a private, non-secret list of Supabase Auth URLs, templates and SMTP sender, plus Vercel variable names. Secrets are regenerated, not exported; the Signing keys keep their encrypted escrow.
5. **Git:** commit this documentation and the backlog through a docs-only PR. Reconcile the original worktree's entries and the stash first, without dropping either.
6. **Laptop:** BitLocker or Device Encryption reduces the plaintext risk. It is Lee's choice and outside this review; status needs an elevated check.

### Gate D: unused production account cleanup (2026-10-26; done)

**Decision and scope.** Lee preserved three accounts: his Global Admin account, his second account and one other agent account. He authorized permanent removal of the six unused accounts. Each was identified by its production Auth UUID and email. Names, addresses, UUIDs and the recovery record are kept privately, outside Git.

| Check | Result |
|-------|--------|
| Identity | All 9 Auth users matched one profile each with equal emails. The six target UUIDs were pinned in the run and re-verified before each deletion |
| Dependency map (read-only) | Every foreign key to `auth.users` or `profiles` (40 columns, including all Signing tables), plus 20 user-id columns without foreign keys, plus storage. Each target had only its profile, 1 brokerage membership, 1 agent-settings row and Auth-side rows. Contacts, Properties, Packets, Packet forms, Forms, Collections, Fields, defaults, representation agreements, annotations, Signing rows and storage: 0, counting soft-deleted rows. Three targets were the subject of historical invitation audit events, which are retained |
| Brokerage identity | The organization and brokerage-settings records hold the broker's name, license and email as their own text columns, with no user link. One deleted account was the named broker. Its email also appears as a text value in those records. Both records remain, unchanged |
| Workflow guards | No Global Admin among the targets; no self-deletion; the final active Global Admin is untouched. The workflow refuses non-test accounts, so each target was first marked as a test user in the same run, as a procedural step |
| Backups before export | The `CodexSandboxUsers` read grant has recurred on the backups parent, so 269 of 307 items are readable by that group again. The recovery record was written only to a new folder with inheritance removed (owner, SYSTEM and Administrators only). The parent was not changed; Lee's decision |
| Recovery record | Auth users without password or token fields, identities, profiles, memberships, agent settings and the targeting audit references for all six. Kept with checksums and a 116-table baseline in that protected folder |
| Deletion (21:36:48–21:38:31 UTC) | `/admin/users` on `forms.harbaughrealestate.com`, signed in as the Global Admin with a one-time link, session revoked afterwards. Per account: Mark test user, then the dependency preview (Profile 1, Organization memberships 1, Agent settings 1, three blocking categories at 0), then exact-email confirmation, then Delete permanently. Each was verified in the database before the next started: Auth user, profile, membership and agent settings gone; one deletion snapshot and one `test_user_permanently_deleted` audit event; preserved accounts present. 6 of 6 succeeded, no failure or retry |
| After | 3 Auth users, 3 profiles, 3 memberships, 3 agent-settings rows, 3 identities. 0 orphan user references across every foreign-key column. Preserved accounts: profile, membership, agent settings and owned-data counts identical. The two non-Global-Admin Auth rows are identical. The Global Admin Auth row changed only `recovery_sent_at`, `last_sign_in_at` and `updated_at` from the one-time link |
| Table checksums | Changed only for the deleted accounts' Auth rows, profiles, memberships and agent settings, plus 6 deletion snapshots and 6 audit events. Every business table, storage object (52 + 38 objects, same bytes), brokerage record and Signing table is byte-identical |
| Signing and platform | 152 migrations; disclosure `esign-disclosure-2026-10-25-production-ready` READY (`802ad621…da98`); work and access suspended (Gate B epoch); 0 Signings, work items and delivery instructions. Vercel unchanged: both domains on `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`, `autoAssignCustomDomains=false`, 16 Production variables, no `NATIVE_SIGNING_ENABLED`. No email or invitation sent; no code or migration |

**Signing exception (open).** The remaining agent account meets every Signing eligibility rule: ACTIVE, onboarding ACTIVE, active brokerage membership. It can create and manage its own Signings as soon as `NATIVE_SIGNING_ENABLED` is set. By Lee's decision, it receives no sender notice now. The all-sender acknowledgment is therefore **not** satisfied. Before activation, Lee must either obtain that acknowledgment or record an explicit decision covering this account. No Lee-only gating is built, and the account is unchanged.

### Gate D: sender notice (prepared; not sent by Lee's decision)

**Update 2026-10-26, 16:45 Chicago:** not sent. Lee deleted the six unused accounts, and at this stage he chose not to notify the remaining agent account (see "Gate D: unused production account cleanup"). The text below stays prepared for later use. The acknowledgment requirement remains open.

**Status (2026-10-26, 16:30 Chicago):** recipient list and notice text prepared, not sent. Lee approves both before sending. This is "Remaining Gate D steps" item 2 and must be complete before `NATIVE_SIGNING_ENABLED` is set.

**Who can send (code on `42dd7d5`).** Every Signing action requires `NATIVE_SIGNING_ENABLED`, then `requireSigningActor`.
- **Account:** profile `ACTIVE`, onboarding `ACTIVE` or `INVITED`, no forced password change (`hasSigningAccountAccess`).
- **Brokerage:** creating a Signing needs an active membership in an active organization, from the primary organization or the only active one.
- **What a member can do:** any such member can create a Draft and manage their own Signings as Primary agent. A Packet is optional: the Packet source must be owned by the sender, but an ad hoc upload needs no Packet.
- **Organization administrators** can also manage every unfinished Signing in their brokerage.
- **Transaction Coordinators** need an active delegation.
- **Global Admin** (`app_role = ADMIN`) adds no Signing authority on its own.

**Production accounts (read-only, 21:18 UTC).** 9 profiles, all `ACTIVE`, none test-flagged, none with a forced password change or ban. Each has one active membership in the single active brokerage and a primary organization. 0 Transaction Coordinator delegations, 0 Signings, no orphan Auth users.

| Category | Count | Signing authority once enabled |
|----------|-------|--------------------------------|
| Lee (`lee@`): Global Admin and organization administrator | 1 | Create own; manage every unfinished brokerage Signing. Not a recipient |
| Ordinary members, onboarding `ACTIVE` | 2 | Create and manage own |
| Ordinary members, onboarding `INVITED`, signed in before | 2 | Same; `INVITED` is eligible |
| Ordinary members, onboarding `INVITED`, never accepted the invitation | 3 | Same, as soon as they accept |
| Lee's second ordinary account (onboarding `ACTIVE`) | 1 | Create and manage own |
| Disabled, deleted, test, Transaction Coordinator, other admins | 0 | — |

**Recipients:** 7 people, plus Lee's second account if Lee chooses to treat it as a separate sender. Names and addresses are in the private tracker only.

**Special handling.**
- **Lee's second account:** an authorized sender in its own right. Lee decides whether it needs no notice (his own account) or should be handled separately. Not changed.
- **Three never-accepted invitations:** they can send as soon as they accept. Notify them now. One address is on a non-brokerage domain; Lee confirms that address and that the access is intended.
- **Only Lee is an organization administrator.** No other member can see or manage another agent's Signings.

**Notice text (version `2026-10-26-v1`; replaces the 2026-10-25 draft in "Gate D: production-ready disclosure", which is kept for history).** Lee sends it from his own mailbox, one email per recipient (no shared recipient list).

> Subject: Action needed: Harbaugh Forms electronic signing rules (reply "I agree")
>
> Hi [First name],
>
> Harbaugh Forms is adding electronic signing ("Signings"). It is not turned on yet, so there is nothing to do in the app today. Before it is turned on for your account, please read the three rules below and reply to this email with "I agree."
>
> 1. Paper copies are free. If a participant asks for paper copies of their completed documents, give them paper copies at no charge. Download the documents from the Signing's "Completed documents" section and print them. Harbaugh Forms does not mail paper copies.
>
> 2. Withdrawal of consent. If a participant asks to withdraw their consent to electronic records, record it promptly on the Signing with "Record consent withdrawal." There is no fee. If they later want to sign electronically again, send them a new Signing.
>
> 3. Technical-change notices. If I tell you that a Harbaugh Forms change affects one of your Signings, contact each participant I list, as instructed, before the change. Offer free paper copies and free withdrawal of consent, and tell me the date and method of each contact.
>
> Please do not send any Signings until you have replied "I agree."
>
> Thank you,
> Lee

**Acknowledgment tracking (manual, existing workflow; no feature).**
- **Tracker:** a private CSV outside Git, with one row per recipient. Columns: name, email, category, notice version, date sent, sending mailbox, send result, reply date, reply text, reply saved, notes. Pre-filled, awaiting Lee's approval.
- **Replies:** keep each reply email in a dedicated folder or label in the sending mailbox. The tracker row points to it.
- **Here:** record counts and dates only, for example "7 sent 2026-10-27; 7 of 7 agreed by 2026-10-29."
- **Activation gate:** `NATIVE_SIGNING_ENABLED` is set only after Lee records that every included recipient replied "I agree", or that he excluded a non-responder in writing. This is a procedure, not a technical restriction.

Production unchanged: no email sent, no permission, account, data, configuration or deployment change.

### Gate D: feature-off production promotion (2026-10-26; done)

**Status:** `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` (`main` `42dd7d5bc764928a53a64bc0954b9cc3084a00f2`) is live on both production domains, with Lee's explicit approval for this deployment only. Native Signing stays off, and work and access stay suspended. Evidence: `_audit_tmp/gate-d-promotion-20261026/` in this checkout.

| Check | Result |
|-------|--------|
| Pre-promotion (21:03 UTC) | Candidate Ready (`STAGED`), `source=git`, verified commit `42dd7d5`, unchanged creation time. Both domains and the production target on `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`. `autoAssignCustomDomains=false`. 16 Production variables, none changed since the build; `NATIVE_SIGNING_ENABLED` absent in every target. Read-only database: 152 migrations, dry run up to date, current disclosure `esign-disclosure-2026-10-25-production-ready` ready with `802ad621…da98`, work and access suspended with the Gate B epoch, 0 Signings, participants, consent records, events, work items and delivery instructions. Fresh 116-table checksum baseline, identical to the candidate post-check |
| Promotion | `vercel promote dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`, 21:05:09–21:05:15 UTC, CLI exit 0. No rebuild, env, migration or database change |
| Domains | `forms.harbaughrealestate.com`, `harbaugh-forms.vercel.app` and the project production target are `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` (`PROMOTED`). Each login page embeds that id; HTTPS 200 with HSTS. `autoAssignCustomDomains=false`. 16 Production variables, no `NATIVE_SIGNING_ENABLED` |
| Headers and fail-closed | 50/50 on each domain. Login, workspace redirects, pdf.js worker, worker and exchange APIs carry `nosniff`, `DENY` and `frame-ancestors 'none'`. `/sign` pages carry the strict pre-promotion CSP byte for byte plus `nosniff` and `DENY`. Participant routes show the unavailable notice (200 or 503); both exchange APIs 503; `/signings`, `/admin/signing-controls` and near-miss internal paths redirect to login. A browser open of `/sign/ceremony`, `/continue`, `/package` and `/return-to-agent` lands on `/sign/unavailable` on each domain |
| Workers | Missing, wrong, swapped and malformed credentials 401; wrong methods 405. Real `CRON_SECRET` and real worker secret: `503 FEATURE_DISABLED`, 0 processed |
| Scheduled Cron | `*/2` `/api/internal/cron/signing-worker` now runs on this deployment: 21:06:26, 21:08:26 and 21:10:26 UTC each returned 503 (the post-authentication `FEATURE_DISABLED` path). Signing tables unchanged |
| Smoke | 81/81 on each domain, sequential: login, cleared-session logout, Contacts, Properties, Collections, Packets (Chicago and Tokyo browsers, Central timestamps), Forms, Settings, admin users, organizations and audit, Fill Form PDF on FINAL packet form #57, client navigation, back and forward. Admin Signing controls: Signings enabled No, Work suspended Yes, Access suspended Yes. 0 console, hydration (#418) or page errors; 0 5xx; sessions revoked (local scope) |
| PDF download | Separate read-only check on each domain: Fill Form 57 Download PDF saved a valid 144,552-byte PDF (`%PDF-` header, `%%EOF`), 0 page errors, session revoked. Download fills the PDF in the browser and writes nothing |
| Logs since promotion | 0 error, warning or fatal; 0 HTTP 500, 502 or 504. 503s and 401s are the designed checks and scheduled Cron |
| Production data | 116-table checksums before promotion and after all checks: only `auth.users` (smoke sign-in timestamps; still 9 users) and `user_preferences` changed. Sessions, refresh tokens, Packets, forms, Packet forms, contacts, storage and every Signing table are byte-identical. No Signing, participant email or delivery instruction |
| Rollback | `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` (`23607be`) retained and Ready: `vercel promote dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, then recheck `autoAssignCustomDomains`. Not needed |

### Gate D: feature-off production candidate (validated 2026-10-26; promoted the same day)

**Candidate:** `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh`, unique URL `https://harbaugh-forms-n8hmd37m1-lee-harbaugh-s-projects.vercel.app`. Vercel's automatic Git build of `main` `42dd7d5bc764928a53a64bc0954b9cc3084a00f2`. Reused. No second build was uploaded.

| Check | Result |
|-------|--------|
| Build identity | `source=git`, GitHub commit verification verified, `gitSource.sha` and `githubCommitSha` are `42dd7d5bc764928a53a64bc0954b9cc3084a00f2` on `main`. Created 20:14:33 UTC, three seconds after the push. `buildSkipped=false`. Ready, `readySubstate=STAGED`. The client reports Next.js 16.4.1 |
| Contents | The commit is the squash merge of PR #61 (H-1 headers) on top of `b0f8fbd` (Signing manager hydration #418). Built responses send `nosniff`, `X-Frame-Options: DENY`, and `frame-ancestors 'none'`. The `/sign` CSP value is byte-identical to the CSP `forms.harbaughrealestate.com` serves today. `/sign` responses also carry `nosniff` and `X-Frame-Options: DENY` |
| Environment | Production target. The deployment's env key list contains the 16 Production variables, including `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `NEXT_PUBLIC_SITE_URL`, the Signing key ids and keys, `CRON_SECRET`, `SIGNING_WORKER_SECRET`, `RESEND_API_KEY`, `SIGNING_EMAIL_FROM`, and `SIGNING_EMAIL_REPLY_TO`. Every variable's created and updated time is before the build. `NEXT_PUBLIC_SITE_URL` is `https://forms.harbaughrealestate.com`. The Supabase URL is the production project `eetonalyyyssvkyfdoxh`. From and Reply-To match the Gate C values. `NATIVE_SIGNING_ENABLED`, `SIGNING_EMAIL_SANDBOX`, `SIGNING_WORK_SUSPENDED`, and `SIGNING_ACCESS_SUSPENDED` are absent |
| Domains | Before and after the checks, both production domains and the project production target are `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`. `autoAssignCustomDomains=false`. Each production login page lacks the new headers and embeds the live deployment id. The SSO team alias and the git-main alias point at the candidate |
| Migrations | Read-only session. 152 applied, latest `20261025130000`. `supabase db push --dry-run` with an explicit production URL, from `42dd7d5`, no relink and no `--include-all`: "Remote database is up to date." Development stayed linked |
| Disclosure and controls | Current `esign-disclosure-2026-10-25-production-ready`, ready, SHA-256 `802ad621…da98`, body hash matches. Work and access suspended, nothing resumed, Gate B epoch unchanged (`c91184fc`). 0 Signings, participants, consent records, events, work items, and delivery instructions, before and after |
| Headers | Login, workspace redirect, pdf.js worker, auth redirects, worker 401s, and `/sign` responses carry `nosniff`, `DENY`, and the expected CSP, with no duplicates |
| Feature off | `/sign/<id>`, `/sign/done`, and `/sign/completed/<id>` render the unavailable notice. `/sign/unavailable` and `/sign/in-person/<token>` return 503 with that notice. Both exchange APIs return 503. `/signings` and `/admin/signing-controls` redirect to login. A browser open of `/sign/ceremony`, `/sign/continue`, `/sign/package`, and `/sign/return-to-agent` lands on `/sign/unavailable`. Their first response is a Next.js prerender shell (`x-nextjs-prerender`); the document request is HTTP 200 and the completed navigation shows the unavailable notice |
| Workers | Missing, wrong, swapped, and malformed credentials get 401. Wrong methods get 405. Near-miss internal paths redirect to login. The real `CRON_SECRET` and the real worker secret each get `503` `FEATURE_DISABLED`, `processed` 0, queue unchanged. No email |
| Smoke | 81/81 on the unique URL, one-time admin sign-in, session revoked locally. Login, logout, Contacts, Properties, Collections, Packets, Forms, Settings, admin users, organizations, and audit, Fill Form PDF on FINAL packet form #57 (1 page, 1 canvas). Chicago and Tokyo browsers show Central timestamps. Client navigation, back, and forward. 0 console, hydration, or page errors. 0 unexpected 5xx. `/signings` unavailable, no Signings link. Admin Signing controls: Signings enabled No, Work suspended Yes, Access suspended Yes |
| Hydration limit | The Signing manager page is not rendered while the feature is off, so this smoke does not reopen that screen. Packet, contact, and admin timestamps rendered from the UTC deployment to Chicago and Tokyo browsers with 0 `#418` |
| Logs | 0 error, warning, or fatal. 0 HTTP 500. The 23 HTTP 503s and 18 HTTP 401s are the designed fail-closed and worker checks above. A 50-line info sample also includes ordinary workspace GETs on the candidate host, including packet edit and forgot-password. Business checksums did not change during the check |
| Data during the check | All table checksums around the smoke: only `auth.users` (sign-in timestamp; still 9 users) and `user_preferences` changed. Packets, forms, storage, and every Signing table are unchanged from the pre-check snapshot |
| Data since the Gate D publication snapshot | Before this check, production use had already changed business tables relative to the 15:14 UTC publication checksums: packets 12 to 13 (8 active, 5 deleted), forms 53 to 54, packet forms 42 to 46, contacts 25 to 26, packet contacts 10 to 12, mappings 2462 to 2465, form-state events 86 to 88, storage objects 85 to 90. Storage object updates are 17:14 and 17:20 UTC, before this deployment existed. Signing tables were already 0 |

Promotion would assign both production domains and register the candidate's `*/2` Signing Cron. The manual authenticated Cron call on this build returns `FEATURE_DISABLED` and processes nothing. Promotion does not set `NATIVE_SIGNING_ENABLED`. It needs Lee's separate approval.

### Gate D: production-ready disclosure (pending Lee's approval)

**Status (2026-10-26, 10:17 Chicago):** **Published in production** at 15:14 UTC (`esign-disclosure-2026-10-25-production-ready`, readiness READY). See "Production publication" under the merge-boundary validation below. Earlier status (10:00): PR #59 merged as `6f0c041`, not yet published.

**Earlier status (2026-10-25, 22:55 Chicago):** Lee approved the 2026-10-25 wording, with no further text or checkbox changes. Both remaining publication blockers are resolved by documents and code in [PR #59](https://github.com/leeharbaugh/harbaugh-forms/pull/59) (commits `476eeab`, `85fa553`; not merged).
- **Technical changes:** a manual release procedure, in the decision "Material technical changes affecting Native Signing participants follow a manual release procedure".
- **Publication method:** a second immutable, production-ready row with the identical text, in the decision "A production-ready disclosure is published as a new row that republishes reviewed text".

PR #59 is ready for merge-boundary validation. Production publication (applying both migrations to production) needs Lee's separate approval. No production change, deployment, flag, unsuspension or email.

**Production-ready version (development only).**

| Item | Value |
|------|-------|
| Version key | `esign-disclosure-2026-10-25-production-ready`, `is_production_ready = true` |
| Source | `supabase/migrations/20261025130000_native_signing_esign_disclosure_2026_10_25_production_ready.sql`, inventory 39 |
| Body | Byte-identical to the reviewed `esign-disclosure-2026-10-25` (generated from it and compared); SHA-256 `802ad62180563777d229749ec6988036a42ee92824dbf41f07033e43a672da98` |
| Guards | Pinned fingerprint; the reviewed version must be current with the same text and fingerprint; no-op if the key exists; only `superseded_at` of the current row is updated; post-checks: one current version, which is production-ready, and every fingerprint verifies. No environment branch |
| Development | Applied 2026-10-26 03:36 UTC (dry run listed only this migration). Current. Disclosures 6 → 7; 251/251 consent rows and 26/26 `CONSENT_ACCEPTED` events identical; only the 2026-10-25 row's `superseded_at` set; 1 production-ready |
| Related code | `evaluateDisclosure` reports READY only when the current version is production-ready. The development ceremony validator handles a ready or non-ready current version instead of requiring non-ready. Ceremony QA fails if a production-ready version shows the development badge |

**Validation of `85fa553`.**

| Check | Result |
|-------|--------|
| Scratch Postgres 17 (localhost, throwaway, removed) running the real 2026-10-22, 2026-10-25 and production-ready migrations | Success path leaves `-production-ready` current and ready, with the same SHA as the reviewed row; a re-run is a no-op; it aborts without the reviewed version, with a tampered body, or with altered stored reviewed text |
| Unit | `test:native-signing-ceremony` 198/198; `test:native-signing-production-readiness` 73/73 (READY requires the current version to be ready; inventory 39); `test:native-signing-cancellation-notices` 27/27; `test:native-signing-stage1` 16/16 |
| Validators (development, production-ready current) | `validate:native-signing-ceremony-dev` 58 OK, 0 failures. Production loads the ready current version; non-ready `esign-disclosure-2026-10-25` is refused as current; its acceptance is `ACCEPTANCE_NOT_ELIGIBLE`; evidence unchanged. `validate:native-signing-production-readiness -- --target=dev` pass, inventory 39 |
| Browser QA | Ceremony 83 OK, 0 failures, 0 dev-server issues ("production-ready, no dev copy badge"; every line renders). Consent withdrawal 7/7 |
| Static | `tsc --noEmit`, ESLint `--max-warnings=0` on the 8 changed files, `git diff --check` clean |

Side effect: `main`'s unmodified ceremony validator (`23607be`) fails against development until PR #59 merges, because it requires a non-ready development disclosure.

**Merge-boundary validation (2026-10-25 23:05 to 2026-10-26 00:05 Chicago, on `85fa553` against `main` `23607be`).** Lee approved the wording; no text, checkbox, fingerprint or migration change. PR head and `main` were unchanged throughout. Evidence: `_audit_tmp/merge-2026-10-25-pr59/` in the `E:\dev\harbaugh-forms` checkout.

| Item | Result |
|------|--------|
| Review | Diff limited to the 10 intended files: two new disclosure migrations, registry, readiness evaluator and validator, ceremony validator, ceremony QA, three test files. No historical migration edited. The 2026-10-25 body is the 2026-10-22 body plus exactly the two approved lines; the production-ready body is byte-identical (both SHA-256 `802ad621…da98`). Neither migration branches on environment. Readiness enforcement in runtime unchanged; the readiness report is stricter |
| Unit suites | All 58 `test:*` pass: 1,667 tests, 0 failures (PR #58 boundary 1,647 plus the 20 added here) |
| Dev validators | All 21 `validate:*-dev` pass on a fresh dev server (649 OK lines; ceremony 58 OK against the production-ready current version) |
| Browser QA (dev server from the PR worktree) | Consent withdrawal 7, ceremony 84, archive 39, cancellation 31, link-ops 28, account switch 10, placement templates 44, Prepare Documents 90, Packet edit navigation 19, all first run with 0 dev-server issues. **Combined refresh** first failed 7/10 at "the revealed tab did not show the ready combined package". The dev-server log shows that reveal's dashboard refresh `POST` took 10.0 s (9.9 s application code, typically ~0.5 s), the same dev-Supabase latency pattern as the PR #55 boundary, in code this PR does not touch. One rerun passed 10/10 (reveal caught up in 1.9 s). Both runs retained |
| Admin hydration | 16/16 on a clean `TZ=UTC` production build with `NATIVE_SIGNING_ENABLED=false` (`next start -p 3300`), 0 server-log issues |
| Build | `build:validate` passes with the feature on and with it off (clean `.next`), 53 pages each. Only the pre-existing `partialPrefetching` and module-type notices |
| Static | `tsc --noEmit` clean; ESLint `--max-warnings=0` clean on the 8 changed TypeScript files plus the 5 consent runtime and UI files; `git diff --check` clean |
| Audit / scans | `npm audit --omit=dev` 0; full audit 3 moderate (pre-existing Tailwind 3 chain); 0 secret-pattern hits in the PR diff; no tracked env files |
| Evidence | Disclosures 7/7 with every stored fingerprint reproducing its body and its pinned value; only `esign-disclosure-2026-10-25-production-ready` is ready and current. Against the pre-PR baseline, the 249 consent records and 26 `CONSENT_ACCEPTED` events are identical, and earlier versions are unchanged except the outgoing 2026-10-22 `superseded_at`. During this run 253/253 records and 26/26 events stayed identical; 3 fixture participants were added |

**Merge readiness:** ready for Lee's merge approval. Merging changes no production state. Applying the two migrations to production is the separately approved publication step.

**Merged (2026-10-26 14:55:48 UTC, Lee approved).** `6f0c041` on `main` (parent `23607be`), pinned to `85fa553`; squash tree `71b339c` identical to the validated head, so no rerun. Both migrations, the registry entries and the stricter readiness check are present on `main`. Development already holds both migrations from validation. No app route imports `production-readiness` or the migration registry; runtime disclosure enforcement in the live `23607be` build is unchanged. Publication is therefore data-only and needs no redeploy.

**Production publication (2026-10-26, Lee approved exactly these two migrations).**

| Check | Result |
|-------|--------|
| Preflight (read-only, 15:12 UTC) | Read-only production session; 150 applied, latest `20261022130000`; work and access suspended, nothing resumed, Gate B epoch; 0 Signings, participants, events, consent records, work items and delivery instructions; 5 disclosures, none ready, current `esign-disclosure-2026-10-22` `902d216b…1617`, all fingerprints reproduce; Packets 7 active and 5 deleted; Storage counts and bytes as at Gate A; both domains and the production target on `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, `autoAssignCustomDomains=false`, `NATIVE_SIGNING_ENABLED` absent |
| Dry run | Explicit production `--db-url` from `main` `6f0c041`, no relink, no `--include-all`: exactly the two approved migrations, in order |
| Backup | All 111 table checksums identical to the Gate C post-promotion snapshot. Against the Gate A backup, only the documented Gate B and C changes differ, so no fresh backup was needed. The Gate A backup re-verified 127/127, and the encrypted copy is present. The disclosure table was exported before the push |
| Apply (15:14:44–15:14:47 UTC) | An exact read-only precheck matched, then `supabase db push` applied exactly `20261025120000` and `20261025130000` (CLI exit 0). A follow-up dry run reported up to date |
| Postflight | 152 applied. Current `esign-disclosure-2026-10-25-production-ready`, ready, SHA-256 `802ad621…da98`. `esign-disclosure-2026-10-25` non-ready and superseded. Both bodies byte-identical to the repository text. Four earlier rows unchanged in every column; 2026-10-22 changed only `superseded_at`. Of 111 tables, only the disclosure table (5 → 7) and migration history (150 → 152) changed. Controls, consent and business tables byte-identical |
| Readiness | `validate-native-signing-production-readiness --target=prod` from `6f0c041`, read-only: disclosure READY; project ref, feature off, suspensions, epoch, no queued work, private bucket, Cron and worker posture all READY. The only BLOCKED row, `site_url`, reflects the local process without `NEXT_PUBLIC_SITE_URL`; production's value is set in Vercel |
| Vercel after | Both domains and the production target unchanged, `autoAssignCustomDomains=false`, 16 Production variables, no `NATIVE_SIGNING_ENABLED` |

Private execution details and the local backup-ACL discrepancy are in `security.md` R48.

**Remaining Gate D steps (each needs Lee's separate approval).**
1. **Done 2026-10-26: published the disclosure via the controlled production migration** (above). Plan as approved, kept for the record:
   - Read-only preflight: production identity; 150 applied; a `supabase db push --dry-run` with an explicit production `--db-url` (no relink) lists exactly the two migrations above; work and access suspended; 0 Signings; 0 production-ready disclosures; a fresh backup if business data changed since Gate C.
   - Then `supabase db push`.
   - Post-checks: 152 applied; `esign-disclosure-2026-10-25-production-ready` current and ready with SHA-256 `802ad621…da98`; `esign-disclosure-2026-10-25` non-ready and superseded; the five earlier rows unchanged apart from the outgoing 2026-10-22 `superseded_at`; readiness validator from `main` reports the disclosure READY; feature still off and suspended.
2. **Send the sender notice** (text above) to every other active account, and record the confirmations, before `NATIVE_SIGNING_ENABLED` is set. *Update 2026-10-26: recipients and revised text `2026-10-26-v1` prepared; see "Gate D: sender notice". Awaiting Lee's approval; not sent.* *Update 2026-10-26, 16:45 Chicago: six unused accounts deleted. Lee chose not to notify the one remaining agent account for now. Still open: that account's acknowledgment, or Lee's recorded exception, before `NATIVE_SIGNING_ENABLED` is set.*
3. **Decide H-1** (workspace and auth security headers): before activation or accepted. *Update 2026-10-26: anti-framing and `nosniff` implemented in PR #61 (pending merge). Script/style CSP deferral recommended, with residual risk recorded; Lee to confirm.* *Done: PR #61 merged as `42dd7d5`, deferral approved by Lee; H-1 resolved for initial activation. The headers reach production with the next approved deployment of `main`.*
4. **Resolve or accept Signing manager hydration `#418`** before live use (separate UI investigation). *Update 2026-10-26: fixed in PR #60 (pending merge-boundary validation and merge). Production needs a later approved deployment of `main` to include it.* *Done: merged as `b0f8fbd` after merge-boundary validation. The fix is in the validated candidate above and is not on the production domains yet.*
5. **Promote the feature-off candidate** `dpl_G7WwFBSjmC8VSG7omDQGqRSTzXXh` (`42dd7d5`). Validated 2026-10-26 20:55 UTC. Promotion is a separate approval. It does not set `NATIVE_SIGNING_ENABLED`. *Done 2026-10-26 21:05 UTC with Lee's approval; see "Gate D: feature-off production promotion". The #418 fix and H-1 headers are now in production.*
6. **Feature on while suspended:** set `NATIVE_SIGNING_ENABLED` in Vercel Production, rebuild and promote, then verify fail-closed and suspended behavior. *Done 2026-10-27: `dpl_8XsSmqtbsmxN2WFUCYJZ5WC7HLAY` promoted at 14:28 UTC and validated on both domains (see "Gate D: feature-on promotion").*
7. **Synthetic Lee-owned Signing:** prove email delivery (key, domain, From, Reply-To) and the ceremony against the production-ready disclosure, then decide on unsuspending work and access. *Done 2026-10-27: completed end to end (`01713222-…`); invitation went to spam; suspensions restored. Unsuspending for real use awaits Lee's decision.*

**Manual technical-change procedure checked against the disclosure.**
- "The sender will inform you of the new requirements and your options." Covered by step 4: direct sender notice to every affected participant, remote and in person, on in-progress and completed Signings. Email is used where the Signing records an address; otherwise the sender uses phone or direct contact, and participants without email stay on the list, in the log and in the release gate. Steps 3 and 5 make the list and each attempt auditable, and step 6 blocks promotion until notice is documented.
- "You may withdraw your consent without a fee." Covered: the notice states it. Withdrawal is recorded in the app where allowed, otherwise in the log. No workflow charges a fee.
- "You may need to review updated requirements and give consent again before continuing electronically." Covered by steps 2 and 7: a new version, cancel and re-send, and fresh affirmative consent with the existing checkbox. That checkbox is the application's affirmative consent and capability acknowledgment mechanism. It is not established as satisfying every E-SIGN consumer-access demonstration requirement; the PDF demonstration and legal review remain deferred.
- Paper copies at no charge: by policy, and the notice says so.
- Limit: delivery depends on senders and Lee's gate, and receipt cannot be guaranteed. Documented attempts plus the notice period are the standard.

**Sender notice (prepared; Lee sends it from his own mailbox before global activation; not sent).** Recipients: every active account other than Lee, since `NATIVE_SIGNING_ENABLED` is global. Lee takes the list from Admin → Users at send time. Keep replies privately and record the count and date here.

> Subject: Before you use Harbaugh Forms electronic signing
>
> Harbaugh Forms electronic signing will soon be available to your account. Before you send any Signing, please confirm you will follow these requirements:
>
> 1. Paper copies at no charge. If a participant asks for paper copies of their completed documents, provide them without charging the participant. Download the documents from the Signing's "Completed documents" section and print them. Harbaugh Forms does not mail paper copies.
> 2. Withdrawal of consent. If a participant asks to withdraw consent to electronic records, record it promptly with "Record consent withdrawal" on the Signing. There is no fee. To sign electronically again, send a new Signing.
> 3. Technical-change notices. If I tell you that a Harbaugh Forms change affects one of your Signings, contact each listed participant as instructed before the change, offer free paper copies and free withdrawal, and tell me the date and method of each contact.
>
> Please reply "I agree" before sending your first Signing. Until you reply, please do not send Signings.

Earlier status (2026-10-25, 21:35 Chicago), kept for history: Candidate `esign-disclosure-2026-10-25` is prepared in development and open as [PR #59](https://github.com/leeharbaugh/harbaugh-forms/pull/59) (`feat/esign-disclosure-2026-10-25` from `main` `23607be`, commit `476eeab`; not merged). It applies Lee's three approved refinements. Two lines are added, and the paper-copy refinement is a policy decision with no wording change. Production publication is **blocked** (see "Blockers to production publication" below) and needs Lee's separate explicit approval. No production change, deployment, flag, unsuspension or email. Earlier status, kept for history: "Review only. Lee is reviewing the exact text of the current disclosure and will give explicit approval before anything is published."

**Candidate version.**

| Item | Value |
|------|-------|
| Version key / title | `esign-disclosure-2026-10-25` / "Electronic records and signatures". Unused before: absent from every earlier migration and from development's 5 rows; production holds the same 5 (Gate B) |
| Source | `supabase/migrations/20261025120000_native_signing_esign_disclosure_2026_10_25.sql` (data-only, forward-only, same pattern as 2026-10-22), registered in `lib/signing/native-signing-migrations.ts` (inventory 38) |
| Wording | The 2026-10-22 body plus exactly two lines, verified line by line. A new last line of "Withdrawing your consent": "There is no fee for requesting or withdrawing your consent to electronic records for this Signing." A new last paragraph of "What you need": "If the technical requirements materially change in a way that could prevent you from accessing or keeping your electronic records, the sender will inform you of the new requirements and your options. You may withdraw your consent without a fee. You may need to review updated requirements and give consent again before continuing electronically." Paper copies and every other line are unchanged |
| SHA-256 | `802ad62180563777d229749ec6988036a42ee92824dbf41f07033e43a672da98` (UTF-8, LF, no trailing newline, 4,482 characters, 35 lines), pinned in the migration and tests; the migration aborts on mismatch |
| Readiness | `is_production_ready = false`, like every earlier version. The development ceremony validator requires the development disclosure to stay non-ready |
| Consent checkbox | Unchanged (`CONSENT_ACKNOWLEDGEMENT`) |
| Development | Applied 2026-10-26 ~02:16 UTC by `supabase db push` (dry run listed only this migration; CLI linked to `ewxsxwzezhkeawnjvigx`). Now current. 2026-10-22 superseded; 0 production-ready. Production not touched |

**Validation (development only).**

| Check | Result |
|-------|--------|
| Unit | `test:native-signing-ceremony` 190/190 (new 2026-10-25 copy, publication and eligibility tests); `test:native-signing-production-readiness` 72/72; `test:native-signing-cancellation-notices` 27/27; `test:native-signing-stage1` 16/16 |
| Consent evidence, row by row before/after the push | Disclosures 5 → 6; 249/249 consent rows and 26/26 `CONSENT_ACCEPTED` events identical; earlier rows identical except the outgoing 2026-10-22 `superseded_at` |
| Validators | `validate:native-signing-ceremony-dev` 58 OK, 0 failures (2026-10-25 current; a 2026-10-22 acceptance stays valid and is not re-bound; production fails closed); `validate:native-signing-production-readiness -- --target=dev` pass, inventory 38 |
| Browser QA (dev server from the PR worktree) | Ceremony 83 OK, 0 failures, 0 dev-server issues. It now asserts every heading, paragraph and bullet of the current version renders. It reported 83 rather than 84 because the conditional "Preparing…" check did not fire: the package was already ready. Consent withdrawal 7/7 |
| Static | `tsc --noEmit`, ESLint `--max-warnings=0` on the changed files, `git diff --check` clean |

Evidence: `_audit_tmp/gate-d-disclosure-review-2026-10-25/` in the `E:\dev\harbaugh-forms` checkout (exact texts of both versions, verifier, snapshots, logs).

**Paper-copy policy support (assessed 2026-10-25).** See the decision "Every Native Signing sender provides requested paper copies at no charge".
- Supports the commitment: no Signing workflow, email or UI mentions or charges a fee.
- Once a Signing is Complete, its completed documents and audit certificate stay available for View and Download (`canReadCompletedSigningArtifacts`). Access covers the primary agent and, for continuity, the co-agent, active TC, originating-brokerage ORG_ADMIN and historical agent and operator associations. It holds after archive and after a participant's consent withdrawal (R47), so the sender can print them.
- Gap, an operating prerequisite rather than a code defect: the application never tells a sender about the obligation. `NATIVE_SIGNING_ENABLED` is global, so once on, every active account can send. Each sender other than Lee must be informed before they use Native Signing.
- Paper copies of documents before Complete (Declined, Cancelled) are not available from the Signing. The disclosure promises only completed documents.

**Technical-change release policy support (assessed 2026-10-25; blocker).** Rollout policy item 7 requires, before a release that materially changes participant requirements: publish a new disclosure version; keep acceptances bound; and have the sender cancel and re-send any in-progress Signing whose accepted disclosure would become inaccurate. Against the new sentence "the sender will inform you of the new requirements and your options":
- **Notice:** not ensured.
  - Cancel emails only invited remote participants. Its fixed text says the link no longer works and "nothing else is needed from you". The new requirements and options appear only if the sender writes them in the optional "Message to participants". The policy does not require that.
  - In-person-only participants get no email.
  - Completed Signings cannot be cancelled, and the completed-package email (and Resend Package) has no message field. Policy item 7 does not cover completed Signings, yet the sentence covers "keeping" records.
  - Nothing identifies affected Signings for each sender.
- **Revised requirements and withdrawal rights:** shown in the re-sent Signing's new disclosure version, before signing. They are not part of the cancellation notice.
- **Renewed consent:** yes. A new Signing requires fresh affirmative consent through the existing checkbox, the application's affirmative consent and capability acknowledgment. No PDF test is added (2026-10-22 rollout policy), and whether the checkbox meets every E-SIGN access-demonstration requirement remains an open, deferred legal question. *(Wording corrected 2026-10-25; this line earlier called the checkbox "the access demonstration".)*
- **Result:** existing procedures cannot ensure the promised notice. A documented sender notice procedure needs Lee's approval, or so does a product change, before publication. No notification subsystem was built.

**Blockers to production publication** (as of 21:35; update 22:55: 1–3 resolved, 4 is the pre-activation sender notice above).
1. Lee's explicit approval of the exact 2026-10-25 text.
2. Technical-change notice procedure (above).
3. Production-ready publication design. The candidate is non-ready, and the development validators require the development disclosure to stay non-ready. Making a version production-ready therefore needs a separately approved design, for example a later migration publishing the approved body under a production-ready version key, with the validator invariant revisited. Readiness must never be flipped on an existing row (R40).
4. Paper-copy obligation communicated to any sender other than Lee before that sender uses Native Signing. This is an operating prerequisite; it does not block Lee's own use.

Also open before live use, separate from this PR: H-1 header decision; Signing manager hydration `#418`.

**Previous review: `esign-disclosure-2026-10-22`.**

| Item | Value |
|------|-------|
| Version key / title | `esign-disclosure-2026-10-22` / "Electronic records and signatures" |
| Source | `supabase/migrations/20261022130000_native_signing_esign_disclosure_2026_10_22.sql` (added by `a267cb2`, PR #56), body stored with carriage returns stripped |
| SHA-256 | `902d216bdececa5f6b7d2e54bc7698bce6dadbeb46619c41ba14efbf9f8a1617`, recomputed from the migration body on 2026-10-25 and equal to the value pinned in the migration and `consent-disclosure-copy.test.ts` |
| Readiness | `is_production_ready = false`; current (not superseded) in development and in production (Gate B/C records; production not re-queried). Lee-approved product wording, not counsel-approved |
| Consent checkbox | `CONSENT_ACKNOWLEDGEMENT` in `lib/signing/consent-disclosure-view.ts`, unchanged since 2026-10-20. It is UI text and is not covered by the disclosure fingerprint |

**Participant flow (code on `23607be`).** Invitation email link, then `/sign/<publicId>` and the entry exchange, then "Confirm who you are" ("I am <name>"; for in-person, after the agent's device handoff). The ceremony then shows the disclosure card before any signing step, with Download (exact text plus version and SHA-256) and Print, "Leave for now" and "Decline to sign". The checkbox starts unchecked and Continue is disabled until it is checked. The server action `acceptConsent` records the version id and fingerprint and appends `CONSENT_ACCEPTED`. "Start signing" then shows the derived signature and initials. Later, "Electronic records disclosure" reopens the accepted version. Invitation emails do not mention the disclosure. In development a non-ready version shows a "Development disclosure copy" badge. In production a non-ready version is never presented or accepted.

**Coverage of earlier approved language.** Paper copies (no-charge, sender-handled, no mailing) and withdrawal (request through the sender, consequences, links already issued) are present as approved on 2026-10-22. Hardware and software requirements are in "What you need". Notice and re-consent when those requirements change are a documented release rule (rollout policy item 7), not disclosure text. The no-charge paper-copy statement is accurate only while Lee is the only sender. *Update 2026-10-25: the paper-copy statement is now backed by an all-sender policy, and the candidate above adds the withdrawal-fee and technical-change lines.*

**Steps to publish a new production-ready version (after Lee's explicit approval).** *Correction 2026-10-25: step 3 as first written (insert with `is_production_ready = true`) conflicts with the development ceremony validator, which requires the development disclosure to stay non-ready. Steps 1–6 were followed for the non-ready candidate in PR #59. The production-ready step needs the separate design in blocker 3 above.*
1. Lee approves the exact final body (UTF-8, LF, no trailing newline), plus the checkbox wording if it changes. A checkbox change is a code change and applies to every ceremony.
2. Choose a new, unused `version_key` and compute the body's SHA-256 independently.
3. Add one data-only, forward-only migration in the established pattern: CR-stripped dollar-quoted body, pinned expected SHA-256, abort on mismatch, no-op if the key exists, supersede the current row, insert the new row with `is_production_ready = true`. Never `UPDATE` `body_text`, `content_sha256`, `is_production_ready` or `version_key` on an existing row. Setting `superseded_at` on the outgoing current row is the only change to an existing row. Register it in `lib/signing/native-signing-migrations.ts`.
4. Extend `consent-disclosure-copy.test.ts` (pin the new fingerprint, reassert every earlier fingerprint, section layout, no unsupported claims, and that the publication sets readiness only on the inserted row). Also cover eligibility and readiness (`consent-eligibility`, `production-readiness`).
5. Development first: snapshot disclosure versions, consent rows and `CONSENT_ACCEPTED` events, apply, verify one current row with the stored fingerprint and earlier rows unchanged apart from the outgoing `superseded_at`, and run ceremony and withdrawal browser QA.
6. PR review and merge-boundary validation, then merge to `main`.
7. Production, with Lee's approval for this step only: read-only preflight (dry run shows only this migration; controls still suspended; 0 production-ready versions), a fresh backup if business data changed, `supabase db push` with an explicit production `--db-url` (no relink), then verify the row, fingerprint, readiness `READY` and unchanged earlier rows and consent tables. No redeploy is needed for a data-only change. Native Signing stays off and suspended until the later Gate D approvals.

Known residuals (backlog): no database immutability trigger on accepted disclosure rows (R39), and readiness carries no timestamp (R40). Both are reasons for the new-row-only rule.

### Gate D: H-1 security headers (resolved for initial activation; merged as `42dd7d5`)

**Merge (2026-10-26 20:14:30 UTC, Lee authorized conditional on validation).** PR #61 squash-merged as `42dd7d5bc764928a53a64bc0954b9cc3084a00f2` (parent `b0f8fbd`), pinned to `a5080a3`; squash tree `5a581bc` identical. Branch and worktree removed. Not deployed. Lee approved deferring an enforced script/style CSP for the initial rollout (decision "H-1: every response denies framing and MIME sniffing; script/style CSP deferred for initial use").

**Merge-boundary validation (on `a5080a3` against `b0f8fbd`).** Evidence: `_audit_tmp/merge-2026-10-26-pr61/`.

| Item | Result |
|------|--------|
| Review | Three files only: the first site-wide `headers()` rule, `lib/security-headers.test.ts` and its `test:security-headers` script. The diff adds lines only; the `/sign` rule and all other config are unchanged |
| Unit suites | All 59 pass (the 58 established plus `test:security-headers`): 1,674 tests, 0 failures (PR #60 boundary 1,669 plus 5) |
| Dev validators | All 21 pass on a fresh dev server (649 OK) |
| Browser QA (dev server, with headers) | All 10 passed first run with 0 header, MIME or server issues: consent withdrawal 7, ceremony 84, archive 39, cancellation 31, link-ops 28, account switch 10, combined refresh 10, placement templates 44, Prepare Documents 90, Packet edit navigation 19 |
| Built responses (production build, `next start`) | 16 routes (pages, auth, proxy 307s, worker 401s, `/sign` pages and route handlers, `/api/sign`, static JS, pdf.js worker, font, 404) all carry `nosniff`, `DENY` and `frame-ancestors 'none'`, with no duplicates. The `/sign` CSP is byte-identical to the one production serves today |
| Browser enforcement and Fill Form (production build) | Cross-origin and same-origin framing refused (`chrome-error://`); the header-free control frame loads. The authenticated Fill Form page carries the headers, its PDF renders with pdf.js (11 painted canvases), and Download PDF saves a valid PDF, with no MIME or worker errors |
| Admin hydration | 16/16 on a clean `TZ=UTC` flag-off production build (3300), 0 server-log issues |
| Build | `build:validate` passes with the feature on and with it off (clean `.next`), 53 pages |
| Static and security | `tsc` clean; ESLint `--max-warnings=0` on the changed files and the `/sign` CSP test; `git diff --check` clean; `npm audit --omit=dev` 0; full audit 1 moderate (pre-existing; lockfile unchanged); 0 secret-pattern hits; no tracked env files |
| Evidence | 259/259 earlier consent records and 26/26 `CONSENT_ACCEPTED` events identical; 7 disclosures unchanged; 3 QA fixture participants added |
| Run notes | Two server starts were issued in parallel with their builds (my sequencing error) and read an incomplete `.next`. Both were stopped and restarted after the build completed; no results came from those servers |

**Separate authentication/navigation follow-up (`/auth/login?_rsc=…` 404).** Traced on the production build during the account-switch flow. After logout, the client navigation to `/auth/login` fetches its RSC payload with the `RSC: 1` header and gets 200, and the navigation completes. About 4 extra `fetch` requests to `/auth/login?_rsc=…` follow, **without** the `RSC` or prefetch headers, and return 404. There is no fallback document load, and the next sign-in succeeds in every cycle (all 9 functional checks pass). Classification: background request noise, not a demonstrated login or navigation failure. It also occurs on unchanged `main`. The requester of the header-less fetches is not yet identified (possibly Next.js client caching after logout). Investigate separately; no auth code was changed here.

**Status at PR open (2026-10-26):** Implemented and focused-validated in [PR #61](https://github.com/leeharbaugh/harbaugh-forms/pull/61) (`security/h1-anti-framing-nosniff`, commit `a5080a3` on `main` `b0f8fbd`; not merged). Development only; no production change.

- **Confirmed findings (production, read-only GET of public pages).** `/auth/login`, and every workspace page per R45, had no CSP, `X-Frame-Options`, `X-Content-Type-Options` or `Referrer-Policy`. `/sign/*` already had a strict CSP with `frame-ancestors 'none'`, `no-referrer` and `no-store`, but no `nosniff` or `X-Frame-Options`. HSTS (Vercel) and per-route `nosniff` on some PDF handlers already existed. The pdf.js worker is served as `application/javascript`.
- **Change.** A first site-wide `headers()` rule adds `nosniff`, `X-Frame-Options: DENY` and `Content-Security-Policy: frame-ancestors 'none'` to every response. `/sign` keeps its full CSP, because the later rule wins per key. A new `test:security-headers` (5 tests) checks effective headers per route and the rule order; mutations fail it.
- **Functionality affected:** none observed. Framing the app (cross-origin or same-origin) is now refused, and no workflow frames it.
- **Validation (local production build, development Supabase).**
  - Runtime header matrix: correct on pages, auth, proxy redirects, worker APIs, `/api/sign`, static files and 404. `/sign` is unchanged plus the two headers, and there are no duplicates.
  - Chromium: cross-origin and same-origin framing refused (frames end at `chrome-error://`), with a header-free control frame loading.
  - Fill Form (signed-in development account): the PDF renders (11 painted canvases), Download PDF saves a valid PDF, and there are no MIME or worker errors.
  - Ceremony 83 OK. Its first run hit a Cloudflare 502 from development Supabase; one valid rerun passed. A second attempt reached a leftover baseline server, so it was invalid and is recorded as such.
  - Prepare Documents 90, placement templates 44, and account switch 10/10 on a dev server.
  - Unit suites reading `next.config` plus the auth suites passed; `tsc`, ESLint, `git diff --check` and `build:validate` pass.
  - Evidence: `_audit_tmp/h1-headers-2026-10-26/`.
- **Pre-existing, separate follow-up.** On a production build, account switch exits 1 after its 9 functional checks because `GET /auth/login?_rsc=…` returns 404 (16–17×). Unchanged `main` shows the same; it is not caused by H-1. The script previously ran only on dev servers.
- **Deferred (see decision "H-1: every response denies framing and MIME sniffing; script/style CSP deferred for initial use").** Enforced script/style CSP (needs nonces and dynamic rendering) and an explicit workspace `Referrer-Policy`. The residual XSS risk is recorded there.
- **Run notes.** A stray `npm ci` ran in the `harbaugh-forms-main-docs` worktree, from a parallel command race. It added only an ignored `node_modules/`, which was removed; tracked files and these docs were unaffected. A duplicate QA-loop instance also ran in parallel; its results were discarded and the scripts rerun one at a time.
- **Next:** merge-boundary validation and Lee's merge approval. Production picks the headers up only with a later approved deployment of `main`.

### Gate D: Signing manager hydration #418 (resolved; merged as `b0f8fbd`)

**Merge (2026-10-26 17:59:54 UTC, Lee authorized).** PR #60 squash-merged as `b0f8fbd` (parent `6f0c041`), pinned to `f8e0f4d`; squash tree `c39c158` identical. The branch and worktree are removed. Not deployed: production picks up the fix only with a later approved deployment of `main`.

**Merge-boundary validation (on `f8e0f4d` against `6f0c041`).** Evidence: `_audit_tmp/merge-2026-10-26-pr60/`.

| Item | Result |
|------|--------|
| Review | Three files: both Signing manager components use `formatTimestamp()` (fixed America/Chicago, assembled from parts; its existing test gives identical output under UTC, Chicago and Tokyo), plus the new guard. No authorization, session, consent, document or database logic changed |
| Unit suites | All 58 pass: 1,669 tests, 0 failures (PR #59 boundary 1,667 plus 2 new) |
| Dev validators | All 21 pass on a fresh dev server (649 OK; ceremony 58) |
| Browser QA (dev server) | Ceremony 83 (the conditional "Preparing…" check did not fire), archive 39, cancellation 31, link-ops 28, account switch 10, combined refresh 10, placement templates 44, Prepare Documents 90, Packet edit navigation 19; first run, 0 dev-server issues. **Consent withdrawal** first failed at "I am Ava": the dev server logged a Cloudflare `502 Bad Gateway` HTML response from development Supabase during `affirmIdentityAction`, so the ceremony never opened (environmental; same window had an 11.3 s activation). One rerun passed 7/7 with 0 issues. Both runs retained |
| #418 regression (`TZ=UTC` production build, `next start -p 3400`, Chicago browser) | Consent withdrawal 7, ceremony 83, archive 39, link-ops with the R11 expiry patch 31 (patch temporary and reverted), unpatched link-ops 28. All exit 0, with 0 #418 and 0 hydration errors. The pre-fix reproduction (React diff and 9× #418) is retained in `_audit_tmp/hydration-418-2026-10-26/` |
| Admin hydration | 16/16 on a clean `TZ=UTC` flag-off production build (port 3300). The first attempt ran before the server had started (no request reached it) and was rerun after confirming the server answered |
| Build | `build:validate` passes with the feature on and off (clean `.next`), 53 pages |
| Static and security | `tsc` clean; ESLint `--max-warnings=0` on the changed files and both Signing pages; `git diff --check` clean; `npm audit --omit=dev` 0; full audit 1 moderate (`postcss-selector-parser`, pre-existing Tailwind 3 chain; lockfile unchanged); 0 secret-pattern hits; no tracked env files |
| Evidence | 256/256 earlier consent records and 26/26 `CONSENT_ACCEPTED` events identical; 7 disclosures unchanged; 3 QA fixture participants added |

**Deferred:** `components/forms/forms-page.tsx` (form lifecycle history) still uses `toLocaleString()`. It is outside Native Signing and a separate follow-up.

**Status at PR open (2026-10-26):** Root cause confirmed and fixed in [PR #60](https://github.com/leeharbaugh/harbaugh-forms/pull/60) (`fix/signing-manager-hydration-418`, commit `f8e0f4d` on `main` `6f0c041`; not merged). Development only; no production change.
- **Root cause.** `SigningDashboardPage` and `SigningsListPage` are client components rendered on the server first. They formatted timestamps with `new Date(...).toLocaleString()`, which takes the runtime's time zone. A `TZ=UTC` dev server gave React's diff on the dashboard header: server `" on 10/26/2026, 3:46:00 PM"` against browser `" on 10/26/2026, 10:46:00 AM"`. Vercel runs in UTC, so production would hit it for any manager outside UTC. Earlier dev-server QA was clean only because server and browser shared the local zone. The timezone hypothesis is now confirmed.
- **Fix.** The header activation time, `formatWhen` (link issued, replaced and revoked, invitation and attempt, cancelled, consent withdrawn) and the Signings list Updated time now use the existing `formatTimestamp()`: America/Chicago with a `CDT`/`CST` label, as on the admin and Packet pages. The in-person handoff expiry is client state only and unchanged. `lib/format-timestamp.test.ts` now guards `components/signings`; reverting the header fix fails it. Three files changed. No authorization, session, data, consent or document-access code changed.
- **Validation.**
  - Before the fix (`6f0c041`), the consent-withdrawal QA exited 1: on a `TZ=UTC` dev server with the full diff, and on a `TZ=UTC` production build (`next start -p 3400`) with 9× minified #418, matching R11.
  - After the fix, on the R11 setup (`TZ=UTC` production build, `next start -p 3400`): consent withdrawal 7, ceremony 83 (the conditional "Preparing…" check did not fire), archive 39, link-ops with the R11 expiry patch 31, unpatched link-ops 28. All exit 0, with 0 #418 and 0 hydration errors.
  - The fixed `TZ=UTC` dev run gave consent withdrawal 7/7, with no console or server issues.
  - The nine unit suites that read the changed components passed: 692 tests, 0 failures. `tsc`, targeted ESLint and `git diff --check` are clean.
  - Evidence: `_audit_tmp/hydration-418-2026-10-26/` in the `E:\dev\harbaugh-forms` checkout.
- **Next.** Merge-boundary validation, then Lee's merge approval. Production picks the fix up only with a later approved deployment of `main`, which is not planned here.

**Earlier status:** Open pre-live-use UI investigation, separate from security. It does not reopen R11, and no broad security assessment follows from it.

- **Observed:** the R11 runtime follow-up's archive, ceremony, link-expiry and consent-withdrawal browser scripts logged repeated `[manager] pageerror: Minified React error #418 … args[]=text` on the Signing manager page. The scripts completed their security assertions and cleanup, then exited 1 at their runtime-noise gate. The server was a `next start` build of `23607be` on localhost:3400 with `TZ=UTC`. Logs are in `_audit_tmp/r11-2026-10-25/runtime-coverage/` of the `E:\dev\harbaugh-forms` checkout.
- **Not yet known:** the exact component and text. The `text` argument indicates a server/client text-content mismatch. Because the server ran in UTC, timezone-dependent rendering is a candidate (as in the earlier admin-page `#418` fix), but this is unverified. Earlier merge-boundary Signing QA on a development server reported 0 issues.
- **Scope:** reproduce on a non-minified build with the server in UTC and the browser in America/Chicago. Identify the mismatching node, fix it narrowly with a regression check, and rerun the four affected browser scripts to a clean exit. Development only; no production change. Resolve or explicitly accept it before Lee's live use.

### Gate D: R11 authenticated security assessment (2026-10-25 to 2026-10-26)

**Historical independent evidence review (2026-10-25; superseded):** an independent review of the original scan record classified R11 as **INCOMPLETE** at that time.
- The six development ZAP plans on `23607be` reported no High or Critical alerts.
- But the retained manual matrices did not prove every claimed pass (30/35 rendered-page checks with no corrected rerun saved), and the Global Admin active scan reached its 20-minute cap.
- No live Signing session or completed artifact had been scanned.
- Native Signing stayed off and suspended.

The focused authenticated runtime follow-up (`security.md` R47) then closed those gaps, and R11 was recorded as PASS. Private details: `security.md` R46.

**Original ZAP status:** R11's scanner acceptance criterion, "No unreviewed High/Critical alert", was met (`security.md` regression matrix). The later authenticated runtime follow-up at the top of this file closed the gaps in this original scan record. Both passes used development only, per R11's "Do not target production". Private details are in local `security.md` R45–R47; evidence is in `_audit_tmp/r11-2026-10-25/` (gitignored, credentials removed). See the 2026-10-26 decision "R11 authenticated DAST: accepted; header hardening recommended" and its runtime addendum.

**Scope and environment.**
- Target: a production-mode build (`next start`, `TZ=UTC`) of `main` `23607be` against development Supabase, Native Signing on, email sandboxed.
- Roles: disposable ordinary, disabled, inactive-organization, organization-admin and Global Admin accounts, plus anonymous.
- Tools: OWASP ZAP 2.17.0 (Automation Framework) on Temurin JRE 21, plus Playwright checks. Production was not scanned.

**Tests and results.**

| Test | Result |
|------|--------|
| ZAP passive (all six roles; GET-only spider, 83–1,010 URLs) and reviewed active scan (anonymous, ordinary, Global Admin) | **0 High, 0 Critical.** Medium: no CSP and no anti-clickjacking header on workspace and auth pages; `/sign` CSP `'unsafe-inline'` (accepted residual). Low: no `X-Content-Type-Options`; `X-Powered-By` (local only; stripped in production); two false positives. The rest is informational |
| HTML authorization role matrix | 90/90: anonymous and disabled sessions go to login; ordinary, inactive-organization and organization-admin sessions are denied admin pages and other users' records; unknown Signing ids and artifacts are denied for every role |
| RSC payload matrix (real client navigations) | 20/20 unauthorized cases leak no privileged data |
| Rendered-page matrix + stored-XSS canary | Original disposition reported 35/35 after corrected expectations, but the retained raw matrix has 30/35 and no corrected rerun was saved. The canary never executed. The focused runtime follow-up resolved the disputed foreign packet editor against exact owner markers and PDF bytes. Global Admin cross-user visibility is by RLS design |
| Server Action CSRF | A forged `Origin` is rejected by Next.js before the action runs |
| Signing surfaces | Exchange APIs return 503 and worker routes 401 under active scanning; `/sign/*` carry a strict CSP with `frame-ancestors 'none'`; Signing cookies are `HttpOnly; Secure; SameSite=Lax`; manager Signing pages require login |
| Cleanup | All fixture accounts, organizations and data deleted; 0 Signings or audit events reference them; session and password material deleted; the R11 worktree was removed |

**Findings.** No vulnerability requires a fix before activation.
- **H-1 (Medium, hardening):** workspace and auth pages lack CSP / `frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options` and `Referrer-Policy`, in production too. Clickjacking risk is limited because session cookies are `SameSite=Lax`, and participant `/sign` pages already have `frame-ancestors 'none'`.
- **Recommended:** a small focused PR adding these response headers in `next.config` (a report-only CSP first), with tests. Lee decides whether this precedes activation.

**Limits.**
- ZAP does not invoke Server Actions; they are covered by the 21 dev validators and unit suites.
- The Global Admin active scan was capped at 20 min.
- Live Signing tokens and ceremonies were not scanned; they are covered by the Signing validators.

**Remaining before activation (Gate D).** Lee's approval and publication of a production-ready disclosure version, and the decision on H-1. Then the feature-on-while-suspended step and the synthetic Lee-owned Signing, each only with Lee's approval. **Update 2026-10-25 evening:** R11 is PASS (R47). The disclosure review has started, and the Signing manager hydration `#418` investigation is added (both sections below).

### Signing worker route authentication and email Reply-To (2026-10-25)

**Status:** [PR #58](https://github.com/leeharbaugh/harbaugh-forms/pull/58) is squash-merged into `main` as `23607be` (2026-10-25, Lee approved; pinned to `4a72f81`, tree identical). No migration and no production env, deploy or Signing change. See the 2026-10-25 decision "Internal Signing worker routes bypass workspace login; Signing emails carry a configurable Reply-To".

**Worker routes.**
- The Gate C production candidate showed `GET /api/internal/cron/signing-worker` and `POST /api/internal/signing-worker` answering 307 to `/auth/login` even with the correct secret: the workspace-login proxy ran before the handlers.
- `lib/signing/internal-worker-routes.ts` now names exactly those two paths, and `lib/supabase/proxy.ts` passes them through before any lock, cookie or session handling.
- The handlers keep their own constant-time secret checks (401 on a missing, wrong or misplaced secret) and the feature-off and work-suspension results. All other paths, near-misses included, still redirect to login.

**Reply-To.**
- `SIGNING_EMAIL_REPLY_TO` (optional, one plain address, `lib/signing/email-reply-to.ts`) is added as Resend `reply_to` in the shared `sendSigningEmail`, so it covers invitation, completed-package and cancellation emails.
- Unset means no Reply-To. A malformed value is not sent and records a safe failure detail; it stays retryable.
- Production readiness reports it. The planned production value is `lee@harbaughbrothers.com`, to be set during Gate C after merge. `SIGNING_EMAIL_FROM` is unchanged.

**Tests.**
- New `internal-worker-routes.test.ts`, `internal-worker-route-auth.test.ts` (real route handlers, no network) and `email-reply-to.test.ts`, all added to `test:native-signing-production-readiness` (56 → 72). A mutation check confirms the proxy tests fail without the fix.
- Focused suites: production-readiness, cancellation, completion delivery, sandbox email, Stage 4, ceremony, recovery access, Supabase guard, auth bootstrap, admin invite and admin user lifecycle. 469 tests, 0 failures.
- `tsc --noEmit`, ESLint `--max-warnings=0` on the touched files, and `git diff --check` are clean.

**Merge-boundary validation (2026-10-25, on `4a72f81` against `main` `b6e0531`).**

| Item | Result |
|------|--------|
| Review | Only `/api/internal/cron/signing-worker` and `/api/internal/signing-worker` bypass the login proxy. They are the only route files under `app/api/internal`, and `next.config.ts` has no rewrites, redirects, `basePath` or trailing-slash setting that could map another path onto them. Both handlers are unchanged, with their own constant-time secret checks. Every Signing email (invitation, completed package, cancellation) goes through the one Resend call in `sendSigningEmail`, which carries `reply_to` |
| Unit suites | All 58 `test:*` pass: 1,647 tests, 0 failures (production-readiness 72) |
| Dev validators | All 21 `validate:*-dev` pass on a fresh dev server. `packet-form-annotation-auth` first failed in 4 s on "Cannot find project ref" (the fresh worktree had no Supabase CLI link); with the development link metadata copied in, it passed. Environment, not product |
| Browser QA | Consent withdrawal 7, ceremony 84, archive 39, cancellation 31, link-ops 28, account switch 10, combined refresh 10, placement templates 44, Prepare Documents 90, Packet edit navigation 19, all first run with 0 dev-server issues. Admin hydration 16 on a `TZ=UTC` production build with the flag off. The only dev-server log lines were npm's `devdir` notice, with 0 "destination stream closed early" |
| Live route checks | Dev server, local production build and the PR's Vercel Preview: both worker routes answer `401 {"error":"Unauthorized"}` with no or wrong secrets (the Gate C candidate from `b6e0531` answered 307). `/api/internal/<other>`, the near-miss `/api/internal/signing-worker/extra`, `/signings` and `/admin/signing-controls` still redirect to login |
| Build | `build:validate` passes with the feature on and with `NATIVE_SIGNING_ENABLED=false` (53 pages each). Only the pre-existing `partialPrefetching` and build-guard module-type notices |
| Type check / lint / audit / diff | `tsc --noEmit` clean; ESLint `--max-warnings=0` clean on 19 files (PR files plus proxy, Supabase clients, root layout, auth and admin actions, `/auth/confirm`, feature gate, both routes); `npm audit --omit=dev` 0; full audit 3 moderate (pre-existing Tailwind 3 chain); `git diff --check`, secret-pattern scan and tracked-env-file check all clean |
| Evidence | Development consent evidence snapshotted before and after: 5/5 disclosure versions, 246/246 consent records and 26/26 `CONSENT_ACCEPTED` events byte-identical; 3 fixture participants added. Production not accessed except read-only Vercel metadata |
| Cleanup | The branch was deleted locally and on GitHub, and the `harbaugh-forms-gatec-fixes` worktree was removed (its development env and CLI link copies were deleted first). Evidence is in `_audit_tmp/merge-2026-10-25/` (gitignored) |

### Gate C: production configuration (2026-10-24 to 2026-10-25; passed)

**Status (2026-10-25, 23:40 UTC):** Passed. The validated candidate `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` was promoted with Lee's explicit approval and verified (section 6). Earlier status: "All Gate C validation passed on the replacement candidate (see "5. Replacement candidate" below). The only remaining Gate C step is manual promotion, which needs Lee's separate explicit approval." Earlier status, kept for history: "Not passed. It is waiting on Lee's Resend step and a code fix (below)." No production migration, promotion, feature enablement, unsuspension, email or Signing activity. The production database was written only by the smoke sign-in (below). Private details are in local `security.md` R43. See the 2026-10-25 decision "Native Signing production configuration: key custody, email account, and pre-activation security scan".

**1. Backup recovery credential: done.** Lee received the backup passphrase through a short-lived clipboard hand-off (excluded from clipboard history and cloud sync, never displayed) and saved it in his password manager. A masked dialog then confirmed the stored copy matches (MATCH). The encrypted OneDrive backup no longer depends on the laptop.

**2. Production Signing variables (Vercel Production only).**

| Variable | Type | State |
|----------|------|-------|
| `SIGNING_EVENT_CHAIN_KEY_ID`, `SIGNING_CREDENTIAL_WRAP_KEY_ID`, `SIGNING_COMPLETED_PACKAGE_WRAP_KEY_ID` | Config | Set, and read back exactly |
| `SIGNING_EVENT_CHAIN_KEY`, `SIGNING_CREDENTIAL_WRAP_KEY`, `SIGNING_COMPLETED_PACKAGE_WRAP_KEY` | Sensitive | Set |
| `SIGNING_WORKER_SECRET`, `CRON_SECRET` | Sensitive | Set, and proven live (the candidate accepts them) |
| `SIGNING_EMAIL_FROM` | Config | `Harbaugh Forms <signing@send.harbaughrealestate.com>`, read back exactly |
| `RESEND_API_KEY` | Sensitive | Set 2026-10-25: the sending-only Signing key from the original Resend account, confirmed as a restricted key without sending |
| `SIGNING_EMAIL_REPLY_TO` | Config | `lee@harbaughbrothers.com`, read back exactly (added 2026-10-25, PR #58) |
| `NATIVE_SIGNING_ENABLED`, `SIGNING_WORK_SUSPENDED`, `SIGNING_ACCESS_SUSPENDED`, `SIGNING_EMAIL_SANDBOX`, `*_PREVIOUS_KEYS` | — | Unset (feature off; the database controls hold suspension) |

- All values are new, generated with a CSPRNG, and not equal to any development value.
- Before install, they were validated with the app's own parsers: the event-chain keyring loads, both wrap/unwrap round trips pass, and Cron authorization accepts the right secret and rejects a wrong one.
- The recovery copy is an encrypted bundle under the backup passphrase, locally and in OneDrive. It was verified by downloading it and decrypting it back to the escrowed keys.
- Nothing Signing-related exists in Preview or Development.
- Install note: the first key id briefly carried a byte-order mark from the Windows stdin writer. It was caught by reading the value back and was reinstalled cleanly before any deploy.

**3. Email: configured 2026-10-25 (earlier paused by Lee's decision; the history follows).** `RESEND_API_KEY`, `SIGNING_EMAIL_FROM` and `SIGNING_EMAIL_REPLY_TO` are set as described in the table above. Delivery is first proven by Gate D's synthetic Signing, since no email was sent.
- `send.harbaughrealestate.com` has Resend DKIM and a return path published.
- Lee found two Resend accounts. The original one is the Supabase Auth custom SMTP provider for production (`noreply@harbaughrealestate.com`: user invitations and authentication emails), so it must not be retired, and its Supabase SMTP settings and credentials are not to be touched.
- Signing email is being consolidated into that original account. **Update 2026-10-25:** Lee has moved `send.harbaughrealestate.com` there, and it shows Verified. The separate sending-only Signing key is not created or installed yet. The duplicate account will be retired later. Supabase SMTP settings and credentials are unchanged.
- Development needs no Resend key: none is referenced in code, any env file, Vercel (any target), GitHub secrets or Supabase secrets, and development Signing email uses the sandbox. Supabase SMTP credentials are write-only and were not inspected.

**4. Deployment candidate `dpl_EY7ajHuizRM1rEGe4zhvzjGVQrYL`.**

| Check | Result |
|-------|--------|
| Production database (read-only) | 150 migrations; work and access suspended, no resume, the Gate B epoch unchanged; 0 production-ready disclosures (5 versions); 0 Signings, work items or delivery instructions |
| Build | `vercel deploy --prod --skip-domain` from a clean detached checkout of `b6e0531`; Next.js 16.4.1, build 46 s, Ready. All 924 uploaded files byte-identical to `b6e0531` (only `.gitignore` omitted) |
| Domains and settings | `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` stay on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`; project production target unchanged; `autoAssignCustomDomains=false`. Cron stays tied to the live deployment with 0 definitions (the candidate's `*/2` Signing Cron activates only on promotion). As before, `--skip-domain` moved only the SSO-protected team alias |
| Fail-closed (21 checks) | 20 pass outright: `/sign/<id>`, `/sign/completed/<id>`, `/sign/done`, `/sign/unavailable` and `/sign/in-person/<token>` show "Signing access is currently unavailable" (200 or 503, strict CSP); `/sign/ceremony`, `/continue` and `/package` refresh to `/sign/unavailable`; `/sign/return-to-agent` is the static hand-back page; both exchange APIs return 503; `/signings` and `/admin/signing-controls` require login. The internal worker routes fail closed only because the login proxy intercepts them (finding below) |
| Smoke (81 checks) | One-time admin sign-in (session revoked afterwards). Packets list, detail and Contact, in Chicago and Tokyo; admin users, organizations and audit; Contacts, Collections, Properties, Forms, Settings; Fill Form PDF on FINAL Packet form #57; client navigation and back/forward. `/signings` unavailable, no Signings link, and admin Signing controls showing "Signings enabled No, Work suspended Yes, Access suspended Yes". 0 console, hydration or page errors; 0 5xx |
| Runtime logs | 0 error / warning / fatal; the only 5xx are the 8 designed fail-closed 503s |
| Production writes | All 111 tables checksummed before and after the smoke. Only `auth.users` (Lee's sign-in timestamp) and `user_preferences` changed. In the latter, the new build clamped the Forms list Actions column width from 250 to its new 160 maximum; the live build clamps it back to its own 250 minimum. Sessions back to 6 |

**Finding: Gate D blocker (code change; needs Lee's approval).**
- `lib/supabase/proxy.ts` exempts only `/sign/*` and `/api/sign/*` from workspace login.
- `GET /api/internal/cron/signing-worker` and `POST /api/internal/signing-worker` therefore get a 307 to `/auth/login` before their own `CRON_SECRET` / `SIGNING_WORKER_SECRET` checks run, even with the correct secret.
- Harmless while Signing is off. Once enabled, the `*/2` Vercel Cron recovery sweep would never reach the worker. The inline invitation path, in-process kicks and the admin "Run worker now" call the worker directly and are unaffected.
- Fix: exempt exactly those two paths in the proxy (both authenticate with constant-time secret checks), with a unit test. Then rebuild the candidate and re-verify that Cron returns `FEATURE_DISABLED` with the real secret.
- **Update 2026-10-25:** fixed by [PR #58](https://github.com/leeharbaugh/harbaugh-forms/pull/58), squash-merged into `main` as `23607be` together with the Reply-To setting below. The replacement candidate must re-verify Cron `FEATURE_DISABLED` with the real secret.

**Other items before Gate D (unchanged unless noted).**
- **R11:** the authenticated development DAST remains scheduled before Native Signing is enabled in production; not run. **Update:** done in Gate D; PASS on `23607be` (`security.md` R47).
- **Disclosure:** all 5 production versions are `is_production_ready=false` and none was published. A Lee-approved production-ready version is a Gate D step. Consent evidence is untouched.
- **Lee-only access restriction:** not to be built (Lee's 2026-10-25 decision, "Initial Signing use is Lee only by practice; no new authorization feature"). Existing authorization controls are preserved.
- **Email delivery proof:** no email has been sent. Gate D's synthetic Lee-owned Signing must confirm that the Signing key, the verified `send.harbaughrealestate.com` domain, From and Reply-To work together.
- **New:** replies to `signing@send.harbaughrealestate.com` reach no one, because that domain's MX is the provider's bounce endpoint and the app sets no reply-to. **Update 2026-10-25:** Lee chose a Reply-To. [PR #58](https://github.com/leeharbaugh/harbaugh-forms/pull/58) (merged as `23607be`) adds `SIGNING_EMAIL_REPLY_TO`. The production value `lee@harbaughbrothers.com` is set in the next Gate C step (not yet set).

**Next.**
1. Done: Lee moved `send.harbaughrealestate.com` into the original Resend account (Verified).
2. Done: [PR #58](https://github.com/leeharbaugh/harbaugh-forms/pull/58) merged as `23607be` after merge-boundary validation.
3. Done: Lee created the sending-only Signing key in the original account; it is installed as `RESEND_API_KEY`, and `SIGNING_EMAIL_REPLY_TO=lee@harbaughbrothers.com` is set.
4. Done: the candidate was rebuilt from `main` `23607be` and re-verified (section 5).
5. Done (Lee approved): `vercel promote dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` at 23:27:08 UTC, both domains verified (section 6). Gate C is complete; stop.

**5. Replacement candidate `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU` (2026-10-25, evening).**

| Check | Result |
|-------|--------|
| Build | `vercel deploy --prod --skip-domain` from a clean detached checkout of `23607be`; Next.js 16.4.1, build 43 s, Ready. All 929 uploaded files byte-identical to `23607be` (only `.gitignore` omitted). Build log has only npm notices from Vercel's image and no errors |
| Domains and settings | Both custom domains and the project production target stay on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`; `autoAssignCustomDomains=false` before and after. Cron is still tied to the live deployment with 0 definitions (the candidate's `*/2` `/api/internal/cron/signing-worker` activates only on promotion). As before, only the SSO-protected team alias moved. Supersedes `dpl_EY7ajHuizRM1rEGe4zhvzjGVQrYL` |
| Worker routes | Cron: no header, wrong secret, secret without `Bearer`, worker secret as bearer, and Cron secret in the worker header all get 401. Worker: no secret, wrong secret, Cron secret, and worker secret as a bearer all get 401. The real `CRON_SECRET` gets `503 FEATURE_DISABLED` (0 processed); the real worker secret also gets `503 FEATURE_DISABLED`; wrong methods get 405. `/api/internal/signing-worker/extra` and `/api/internal/other` redirect to login |
| Feature-off paths | Participant routes show "Signing access is currently unavailable" (200 or 503, strict CSP) or refresh to `/sign/unavailable`; both exchange APIs return 503; `/signings` and `/admin/signing-controls` require login (28/28 checks) |
| Smoke | 81/81 (same checks as the first candidate): admin Signing controls show "Signings enabled No, Work suspended Yes, Access suspended Yes"; 0 console, hydration or page errors; 0 5xx; session revoked |
| Production database | Read-only before and after: 150 migrations; work and access suspended with the Gate B epoch unchanged; 0 production-ready disclosures; 0 Signings, work items or delivery instructions. All 111 tables checksummed around the smoke: only `auth.users` (sign-in timestamp) and `user_preferences` (the known Forms list width clamp) changed |
| Runtime logs | 0 error / warning / fatal. The only 5xx are the 6 designed 503s (two worker `FEATURE_DISABLED` responses plus four participant fail-closed routes) |
| Readiness | All 15 required production variables present (secrets Sensitive); `NEXT_PUBLIC_SITE_URL` exactly `https://forms.harbaughrealestate.com`; `NATIVE_SIGNING_ENABLED`, `SIGNING_EMAIL_SANDBOX` and the env suspension switches unset. Disclosure remains BLOCKED (no production-ready version), as designed until Gate D |

**6. Production promotion (2026-10-25, Lee's explicit approval for this deployment only).**

| Check | Result |
|-------|--------|
| Pre-promotion | Candidate unchanged and Ready (built 23:03:12 UTC, after all email variables were installed); both domains and the project production target on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`; `autoAssignCustomDomains=false`; no `NATIVE_SIGNING_ENABLED` in any target; 16 Production variables unchanged; 150 migrations; work and access suspended with the Gate B epoch; 0 Signings, work items or delivery instructions. No Supabase configuration command was run at any gate, so Auth SMTP is untouched |
| Promotion | `vercel promote dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, 23:27:02–23:27:08 UTC. No rebuild, migration, env or Signing change |
| Domains | `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` resolve to `dpl_CECsHHSS293ymuKGU8vzP7QHB7UU`, and each page embeds that id; HTTPS 200 with HSTS. The project production target is the new deployment, and `autoAssignCustomDomains=false` after promotion |
| Smoke | 81/81 on each domain, run sequentially: one-time admin sign-in; Packets list, detail and Contact (Chicago and Tokyo); Contacts, Collections, Properties, Forms, Settings; admin users, organizations and audit; Fill Form PDF on FINAL Packet form #57; client navigation and back/forward. `/signings` unavailable, no Signings link, admin Signing controls "Signings enabled No, Work suspended Yes, Access suspended Yes". 0 console, hydration or page errors; 0 5xx; both sessions revoked |
| Fail-closed | 28/28 on each domain. Both worker routes return 401 for missing, wrong or swapped credentials; the real `CRON_SECRET` and worker secret get `503 FEATURE_DISABLED` with 0 processed; participant routes are unavailable; manager Signing pages require login |
| Scheduled Cron | `/api/internal/cron/signing-worker */2 * * * *` is now registered on the deployment. Scheduled runs at 23:28:26, 23:30:26 and 23:32:26 UTC each returned 503 (the handler returns 401 for any credential failure and 503 only after authentication; with the feature off that is `FEATURE_DISABLED`). Signing tables were unchanged afterwards |
| Logs | 0 error / warning / fatal. The 21 5xx are all designed: 6 Cron (3 checks, 3 scheduled), 3 worker, and 12 participant fail-closed responses |
| Production data | All 111 tables checksummed before promotion and after all checks: only `auth.users` (smoke sign-in timestamps) and `user_preferences` (the known Forms list width clamp) changed. Packets, Packet forms, field instances, annotations and every other business table are byte-identical. Signing tables hold only the Gate B rows (1 controls, 2 epoch history, 5 disclosures) |
| Rollback | `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` retained and Ready (`vercel promote dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`). Not needed |

### Gate B: production migration (2026-10-24 UTC)

**Status:** Passed, with Lee's approval, on `main` `b6e0531`. Writes were limited to the 39 migrations and one recovery-controls transaction. No Vercel, env, Cron, email, feature or application-code change, and no application pages were opened. Private execution details are in local `security.md` R42.

**Encrypted backup.**
- The Gate A backup folder was packed as 7-Zip AES-256 with encrypted file names and stored in a new private folder in Lee's personal OneDrive (the only off-laptop location configured on this machine).
- Decrypting the local archive reproduced all 127 manifest files with 0 mismatches, and a wrong passphrase cannot open it.
- After OneDrive confirmed the upload by freeing the local copy, the archive was downloaded from the cloud, decrypted and checked again: 127 of 127.
- The passphrase is random and was never displayed. It is held as a Windows-protected (DPAPI) secret on the laptop. **Lee action:** copy it into his password manager (instructions in R42). The plaintext backup stays on the laptop, access-restricted, as the verified local copy.

**Revalidation (read-only, before any write).**
- Production identity confirmed. 111 applied, latest `20260930120000`; `main` = `origin/main` = `b6e0531`.
- `--include-all` dry run: exactly the 39 reviewed migrations in the reviewed order. File SHA-256 hashes recorded; no file has changed.
- All 70 existing tables were byte-identical to the Gate A backup, so no refresh was needed.

**Rehearsal.** The Gate A dump was restored into an isolated local Postgres 17.9. Its baseline matched production's 70 tables, with only the 8 expected Supabase Vault errors. Then:
- The real `supabase db push --include-all` applied all 39 migrations in 4 s, and a follow-up dry run reported up to date.
- The prepared controls SQL ran and its assertions passed.
- Only `packets` (Packet 12's status), `storage.buckets` and the migration history changed.
- The rehearsal database was deleted afterwards.

**Apply.**

| Step (UTC) | Result |
|------------|--------|
| 03:08:10 pre-check | 111 applied, 0 Signing tables, Packet 12 `INACTIVE` |
| 03:08:11–03:08:18 push | `supabase db push --include-all` with an explicit production `--db-url` from `main`; 39 "Applying migration" lines in the reviewed order; CLI exit 0 |
| 03:08:19 controls | One transaction set `work_suspended=true` (reason and note), `access_suspended=true`, and a new random `access_epoch`. Assertions passed and it committed. The guard trigger retired the migration-seeded epoch into `signing_access_epoch_history` |
| Final dry run | "Remote database is up to date" |

**Verification after apply.**
- **Controls:** work suspended, access suspended, new epoch, prior epoch retired, nothing resumed.
- **Migrations:** 150 applied, latest `20261022130000`, matching `main`.
- **Schema:**
  - 41 `signing_*` tables, all with forced RLS, plus 25 functions and 115 policies.
  - No permissive policy opens a Signing table to `anon` or `authenticated`.
  - Through the REST API, the anonymous key gets 401 permission denied on Signing tables, or 0 rows under RLS.
  - The Signing object counts and the policy and function exposure rows match the rehearsal.
- **Storage:** the private `signing-artifacts` bucket (PDF, 50 MiB) and its two restrictive deny policies, which are scoped to that bucket. Existing buckets and all 85 objects are unchanged.
- **Disclosures:** five versions, with the same fingerprints as development. None is production-ready, so production fails closed. Zero Signings, work items, participants or events.
- **Existing data:**
  - 67 of the 70 pre-existing tables are byte-identical.
  - `packets` changed only in Packet 12. All other Packets, and Packet 12's other columns, Packet forms and Packet contacts, hash identically to before.
  - `storage.buckets` gained `signing-artifacts`, and `supabase_migrations` gained the 39 rows.
  - Now 7 `ACTIVE` and 5 `DELETED` Packets, with the new `packets_status_check` and `packet_contacts_packet_role_check` (AGENT) in place.
- **Live app, checked read-only:**
  - Both domains' login pages return 200.
  - The REST API serves `packets`, `forms` and `packet_forms` normally under the migrated schema.
  - Vercel is unchanged: production target and both domains on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, `autoAssignCustomDomains=false`, no Cron definitions, the same five production env names, and no Signing, Cron or Resend variable in any target.

**Native Signing:** off. `NATIVE_SIGNING_ENABLED` is unset, the live deployment contains no Signing code, and the database controls are suspended.

**Interim effect (expected, not a defect).** Until Gate C deploys `main`, the live Packet edit form (`614cfe6`) still offers Status "Inactive". Saving it now fails the new constraint, and no data changes. Avoid that option until the deploy.

**Recovery, if ever needed.** The pending set was applied as a whole and verified, so no rollback is planned. The Gate A backup, in both its local and encrypted copies, plus the in-place undo described under Gate A, remain the recovery path. Do not resume work or access without the restore rule: suspend, bump the epoch, re-issue links.

**Next (Gate C, needs Lee's approval).**
1. Generate fresh production Signing keys and secrets (never the development ones), including `CRON_SECRET`.
2. Install them in Vercel Production with the feature unset.
3. Verify the Resend domain and From address.
4. Deploy `main` to a unique URL and verify the Cron and worker report `DENIED` / `FEATURE_DISABLED`.
5. Promote manually and stop.

R11 DAST and the Lee-only access decision remain open, as recorded under Gate A.

### Gate A: production verification and backup (2026-10-24 UTC)

**Status:** Conditional pass on `main` `b6e0531`. Production was accessed read-only: every database session ran with `transaction_read_only = on`, and the Supabase CLI used an explicit `--db-url` for dry runs and was never relinked. Development `ewxsxwzezhkeawnjvigx` stayed linked and was re-verified. No migration, data, Storage, Auth, env, Vercel or Signing change, and no application pages were opened. Private details (connection handling, backup location, tools) are in local `security.md` R41.

**Production identity.** `harbaugh-forms-prod` (`eetonalyyyssvkyfdoxh`), us-east-1, `ACTIVE_HEALTHY`, Postgres 17.6.1.147. No `signing_*` tables, functions, policies or bucket yet. 34 public tables.

**Migrations.**
- 111 applied, with names identical to `main`'s files and none unknown to `main`. No migration file has been modified since it was added.
- Exactly 39 pending, in timestamp order from `20260914200000_native_signing_stage1_foundation` to `20261022130000_native_signing_esign_disclosure_2026_10_22`: 37 Native Signing plus `20261009140000_packets_active_deleted_only` and `20261016120000_packet_contact_role_agent`.
- 23 of them predate the applied `20260930120000`. Without `--include-all` the dry run refuses ("Found local migration files to be inserted before the last migration"). `supabase db push --dry-run --include-all` lists exactly the 39.
- Static review of the 39:
  - Only the two Packet migrations change existing tables. Every other `update` targets new `signing_*` tables.
  - Stage 1 adds the private `signing-artifacts` bucket (PDF, 50 MiB) and two restrictive Storage policies, scoped so other buckets are unaffected.
  - New foreign keys to `profiles`, `organizations` and `forms` are `on delete restrict` or `set null`, which blocks hard-deleting referenced rows.
  - The two newer disclosure migrations strip CR and abort on a fingerprint mismatch, so a CRLF Windows checkout is safe. `2026-10-19` stores CRLF text, as in development.
- **Existing-data effects.**
  - Exactly one `INACTIVE` Packet (12, Lee-owned listing, 9 forms, 2 contacts) becomes `ACTIVE`, which Lee approved. The owner trigger leaves owners unchanged.
  - All 10 Packet contacts use roles within the new constraint.

**Users and organizations.** Production is not Lee-only.
- 9 Auth users, each with an `ACTIVE` profile; Lee is the only `ADMIN`. 4 completed onboarding; 5 are still `INVITED`, 3 of them unconfirmed. Email login only, no MFA.
- One organization (`BROKERAGE`, `ACTIVE`). Lee is `ORG_ADMIN`; the other 8 are `MEMBER`.
- 3 users besides Lee hold Auth sessions, the latest from September. Another user owns an `ACTIVE` Packet.
- `NATIVE_SIGNING_ENABLED` is global, so turning it on would expose Signing to all active accounts. This conflicts with the 2026-10-22 Lee-only policy and needs Lee's decision before Gate D (feature on). It does not block Gate B, which keeps the feature off.

**Storage.**
- Two private buckets: `form-templates` (51 objects, 13.2 MB) and `generated-documents` (34 objects, 20.0 MB).
- The policies are the existing authenticated CRUD policies per bucket plus the restrictive `account_state_storage_gate`.
- Every `ACTIVE` form and Packet-form path resolves to an object. 9 `DELETED` rows already pointed at absent files.

**Configuration (names only).**
- Vercel: both domains and the production target are on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, `autoAssignCustomDomains=false`, and the live deployment declares no Cron. Project Cron is enabled, so promoting `main` (`vercel.json` `*/2`) activates the Signing Cron.
- Production env has the same five names as before: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`.
- Missing Signing settings: `SIGNING_EVENT_CHAIN_KEY_ID` / `_KEY`, `SIGNING_CREDENTIAL_WRAP_KEY_ID` / `_KEY`, `SIGNING_COMPLETED_PACKAGE_WRAP_KEY_ID` / `_KEY`, `SIGNING_WORKER_SECRET`, `CRON_SECRET`, `RESEND_API_KEY`, `SIGNING_EMAIL_FROM`.
- `NATIVE_SIGNING_ENABLED`, `SIGNING_WORK_SUSPENDED` and `SIGNING_ACCESS_SUSPENDED` are unset. Supabase platform backups: none, PITR off.

**Backup (complete and verified).**
- A `pg_dump` custom archive of the whole database (all schemas, including `auth`, `storage` metadata and `supabase_migrations`), created with `pg_dump` 17.9 at 2026-10-24 02:28 UTC. Also a plain-SQL rendering and a roles dump (no passwords).
- All 85 Storage objects, at their original bucket and path, with a manifest.
- A SHA-256 manifest covers all 127 files.
- The backup is stored in Lee's Windows profile on his laptop, outside every Git worktree, in a folder only Lee, SYSTEM and Administrators can access. The folder's README holds the recovery procedure.

**Backup verification.**

| Check | Result |
|-------|--------|
| Production stable during backup | Row counts and content MD5s for 70 tables (6,709 rows) identical before the dump, after it and after the Storage copy |
| Isolated restore | Local Postgres 17.9 on localhost only: roles, then the full archive. Only 8 errors, all from the Supabase-only `supabase_vault` extension (production has 0 vault secrets). Local data deleted afterwards |
| Restored data | All 70 tables match production row for row (collation-independent content MD5) |
| Restored schema | Functions, policies, triggers, indexes, views, RLS flags, event triggers and publications identical. All 222 public constraints have the same names and allowed values; 53 CHECKs are only re-deparsed by the dump round-trip |
| Storage | 85 of 85 downloaded; sizes match `metadata.size`, and every MD5 matches its ETag |

**Gaps (not blockers).**
- Supabase project configuration (Auth URLs, email templates, SMTP) is not in the backup. Migrations do not touch it.
- The backup is not encrypted at rest (BitLocker off on the laptop) and exists in one place.

**Recovery.**
- A failed Gate B is undone in place: drop the added `signing_*` objects and their migration-history rows, restore Packet 12 and the two previous constraints from the dump, and compare checksums.
- Lost or corrupted rows are restored per table from the dump through a scratch database.
- A full loss means restoring into a new Supabase project, re-uploading Storage, re-entering Auth configuration and repointing Vercel.

**Before Gate B (Lee).**
1. Approve Gate B.
2. Make an encrypted second copy of the backup and keep it off the laptop.
3. Optionally approve a local rehearsal of the 39-migration push on a restored copy. It was blocked here as out of scope.

**Before Gate C.** Close or explicitly defer R11 (authenticated development DAST, recorded as due before rollout). Choose the production Resend sending domain and From. Generate fresh production keys that are never the development ones.

**Before Gate D.** Restrict Signing to Lee (the flag is global). Publish a separate, Lee-approved, production-ready disclosure version.

**Gate B sequence (on approval).**
1. Re-run the `--include-all` dry run (expect exactly these 39) and the table checksums. Take a fresh dump with the same procedure if business data changed.
2. `supabase db push --include-all` with an explicit production `--db-url` from `main`. Do not relink the CLI.
3. In the same sitting, run one `update public.signing_system_controls` on `id='default'` that sets `work_suspended=true` (reason, `suspended_at`, note), `access_suspended=true` (`access_suspended_at`, note), and a new `access_epoch = gen_random_uuid()::text` with `access_epoch_bumped_at` and a note. The guard trigger requires the suspension in the same row and retires the seeded epoch. The live deployment has no Signing code, routes or Cron, so the seeded `access_suspended=false` is never read in between.
4. Verify:
   - 150 applied, and a dry run reports up to date.
   - Controls show `work_suspended=true`, `access_suspended=true` and a new epoch, with the old one in `signing_access_epoch_history`.
   - Packet 12 is `ACTIVE` and the new constraints are in place.
   - Every other existing table checksum is unchanged.
   - The bucket and policies exist, and no disclosure row is production-ready.
   - Domains are still on `dpl_G5AP…`, the env is unchanged and the feature is off.
5. Stop for Gate C.

### Participant consent withdrawal (2026-10-22)

**Status:** [PR #56](https://github.com/leeharbaugh/harbaugh-forms/pull/56) (`feat/signing-consent-withdrawal`) squash-merged into `main` as `a267cb2` on 2026-10-24 (Lee approved; pinned to `38a7579`, tree identical); development only. Synchronized with patched `main` `da5f011` (Next.js 16.4.1) by merge commit `0b7ea67` on 2026-10-23 and fully revalidated (see "Merge-boundary revalidation on Next.js 16.4.1" below). Production untouched: no production migration, deployment or configuration change, and Native Signing off. See the 2026-10-22 decisions "Disclosure esign-disclosure-2026-10-22" and "Participant consent withdrawal is manager-recorded, enforced on the server, and preserves evidence".

**Implemented.**
- "Record consent withdrawal" on the Signing's participant list, after consent, for In Progress and Complete managers, behind a confirmation dialog. It is recorded by `lib/signing/consent-withdrawal.ts` with an attributable `CONSENT_WITHDRAWN` event.
- Consent then no longer authorizes signing or re-consent. Link resend/replace, in-person handoff and completed-package resend/replace are refused.
- The invitation, completed-package and cancellation workers suppress the email just before sending and record it as `SUPPRESSED`.
- Existing completed-document links keep working. The participant sees a "consent withdrawn" notice only.
- Merge review fixed three manager-visibility defects. Suppressed emails had shown as "Invitation status unknown", "Cancellation email queued" and completed-package "Unknown"; they now read "not sent: consent withdrawn". The completed-package panel marks the participant withdrawn and offers only Revoke Link.

**Migrations (dev `ewxsxwzezhkeawnjvigx` only; link verified, production unlinked, dry run listed only the new file each time).**
- `20261022120000_native_signing_consent_withdrawal.sql`, additive: adds `consent_withdrawn_at`, a requires-acceptance check, an immutability trigger, and `SUPPRESSED` for delivery instructions and attempts.
- `20261022130000_native_signing_esign_disclosure_2026_10_22.sql`, data only: publishes `esign-disclosure-2026-10-22` with `is_production_ready = false`, fingerprint `902d216b…1617`, verified in SQL and identical in dev. Only `esign-disclosure-2026-10-20`'s `superseded_at` changed.
- The migration is generated from the approved draft `_audit_tmp/esign-disclosure-2026-10-22-draft-for-review.md` (Lee's exact Withdrawing paragraph; the checkbox is unchanged).

**Merge-boundary validation.**
- All 58 `test:*` suites pass (ceremony 179, including `consent-withdrawal.test.ts` 16 and the 2026-10-22 copy and publication tests; production-readiness 56, inventory 37).
- All 21 `validate:*-dev` validators pass, including the ceremony and completion-delivery withdrawal steps.
- New `scripts/qa-signing-consent-withdrawal-browser.ts`, all checks passed with zero console, page or server noise:
  - **In Progress:** the control is offered only after consent; recorded through the UI with one manager-attributed event; evidence unchanged; Resend and Replace hidden. The withdrawn participant's ceremony shows only the notice and the server refuses signing. Their queued invitation and cancellation email are `SUPPRESSED` and labelled, while the other participant's resend and cancellation email are sent.
  - **After Finish, before Complete:** the Signing completes with the signature; that participant's completed-package email is `SUPPRESSED` with only Revoke Link, while the other's is sent.
  - **After Complete:** the previously issued completed-documents link still downloads bytes matching the recorded SHA-256.
- Ceremony browser QA 83/83, fully clean (eight disclosure sections, `esign-disclosure-2026-10-22` download and print exact, 0 "destination stream closed early" lines). Archive 39, cancellation 31, link-ops 28, account switch 10, combined refresh 10, placement templates 44 and Prepare Documents 90 all pass first time.
- `tsc --noEmit` clean, ESLint clean on all 23 changed TypeScript files, `build:validate` passes (safe dev target, 53 pages), `git diff --check` clean, secret scan clean.
- Evidence: per-row snapshot before and after all validation, with 5 disclosure versions, 240 consent records and 26 `CONSENT_ACCEPTED` events byte-identical; only fixture rows added.

**Merge-boundary revalidation on Next.js 16.4.1 (2026-10-23, after the `main` sync).** `origin/main` `da5f011` (PR #57 squash `d638e42` + docs) merged into the branch as `0b7ea67` (parents `ecfd0fd`, `da5f011`; no rebase or squash). Only `project_status.md` conflicted; both histories are kept. The 25 code, test, script and migration files of this PR are byte-identical to `ecfd0fd`; the sync adds only `main`'s `next` `^16.4.1` line, its lockfile (Next.js 16.4.1, Sharp 0.35.5, `source-map-js` 1.2.2, React 19.2.7, vendored React `19.3.0-canary-278794d7-20261002`) and its docs.

| Item | Result |
|------|--------|
| Unit suites | All 58 `test:*` pass, 1,631 tests, 0 failures (ceremony 179 incl. `consent-withdrawal.test.ts` 16; production-readiness 56, Native Signing inventory 37) |
| Dev validators | All 21 `validate:*-dev` pass on a fresh dev server, including the ceremony and completion-delivery withdrawal steps (recorded once with an attributable event; database refuses to clear it or rewrite consent; resend and replace+resend refused; existing completed-documents link still works) and the authorization validators (account state, annotation auth, Packet reference ownership, final-document immutability, secure publish, audit logging, brokerage settings) |
| Browser QA | Consent withdrawal 7/7 (scenarios A, B, C and zero browser/server noise); ceremony 83/83; archive 39; cancellation 31; link-ops 28; account switch 10; combined refresh 10; placement templates 44; Prepare Documents 90. All first run; 0 dev-server error/warning lines across the session (only npm's `devdir` notice and the `partialPrefetching` notice), 0 "destination stream closed early" |
| Type check / lint / diff | `tsc --noEmit` clean; ESLint `--max-warnings=0` clean on all 23 changed TypeScript files plus 6 framework touchpoints; `git diff --check` clean on the PR diff and on the merge; secret-pattern scan 0; no env file tracked |
| Build | `build:validate` passes on Next.js 16.4.1 with the dev `.env.local` (safe dev target, 53 pages) and again with `NATIVE_SIGNING_ENABLED=false` (53 pages); only the `partialPrefetching` notice |
| Audit | `npm audit --omit=dev` 0; full audit 3 moderate (Tailwind 3 `postcss-selector-parser` chain, pre-existing on `main`) |
| Evidence | Per-row snapshot at the start of this session (`_audit_tmp/merge-2026-10-23/consent-rows-start.json`) vs after all validation: 5/5 disclosure versions, 243/243 consent records and 26/26 `CONSENT_ACCEPTED` events byte-identical; 3 fixture participants added. The 240 records from the 2026-10-22 snapshot were also unchanged at the start |
| Disclosure / migrations | Current version `esign-disclosure-2026-10-22`, `is_production_ready=false`, fingerprint `902d216bdececa5f6b7d2e54bc7698bce6dadbeb46619c41ba14efbf9f8a1617`. `20261022120000` and `20261022130000` blobs unchanged from `ecfd0fd`, still the last two migrations and in order; dev (only linked project) has all 150 applied, none pending; nothing applied this session |
| Production | Not accessed except read-only Vercel metadata: both domains and the production target on `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, `autoAssignCustomDomains=false`, production env still only the five names listed in "Production rollout preflight" (no Signing flag or secrets) |

**Security finding (not introduced by this PR; resolved 2026-10-23).** `npm audit --omit=dev` reported `next@16.3.8` on `main` as critical: GHSA-2464-fhr4-w9xw (Image Optimization RCE with SVG), GHSA-673q-mjm6-r5xr (`use cache` typed-array RCE) and GHSA-p3m5-59mp-jv5r (Server Actions DoS), all published 2026-10-22 and fixed in 16.4.1. Production was affected too; it ran 16.3.6, not 16.3.8 as first recorded here. Resolved separately per the "security patches ship independently" decision: production hotfix `614cfe6` / `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` and PR #57 on `main` (see "Next.js 16.4.1 security hotfix" below). This branch takes the fix only through the `main` sync; its own diff never changed `package-lock.json`.

**Open.**
- The no-charge statement is accurate only while Lee is the only sender.
- A participant who withdraws before Complete gets no completed-copy email; they ask the sender.
- A withdrawal before Finish leaves the Signing unable to complete; the manager cancels it.
- Legal review and any PDF-access demonstration remain deferred.
- Production rollout gates A–E (see "Production rollout preflight") are unchanged and must still be completed before real Signing.

### Production rollout preflight (2026-10-22; read-only)

**Scope.** Read-only. No production database connection (no production secret loaded); evidence from the repository, Supabase CLI management metadata, Vercel CLI (names only for env) and recorded history. Lee will use the existing production environment for his own transactions; legal review is deferred, not completed. See the 2026-10-22 decision "Native Signing production rollout policy (Lee-only, legal review deferred)".

**Migrations.** Production has 111 applied migrations (recorded 2026-09-30). 37 are pending: 35 Native Signing plus `20261009140000_packets_active_deleted_only` and `20261016120000_packet_contact_role_agent`. `20260930120000` was applied out of order, so the push needs `supabase db push --include-all` after a dry run.
- Existing-data effects: `20261009140000` rewrites `INACTIVE` Packets to `ACTIVE` and tightens `packets_status_check`. Lee approved this conversion on 2026-10-22, so it is not a blocker; it still gets normal preflight and a before/after integrity check. `20261016120000` re-adds the packet-contact role check as a strict superset (safe). Stage 1 adds the private `signing-artifacts` bucket with deny policies scoped to that bucket. No trigger on existing tables. Everything else creates `signing_*` objects.
- New `on delete restrict` FKs to `profiles`, `organizations` and `forms` block hard-deleting rows that Signing data references (affects the test-user hard-delete tool).
- `20260920180000` seeds `access_suspended=false`; suspend work and access and bump the epoch immediately after the push.
- Disclosure fingerprints are computed in SQL; `-revised` and `2026-10-20` strip CR, so this checkout stores `f1270f27…` and `ac7de88c…` as in dev. All shipped versions are `is_production_ready=false`, so production would fail closed.
- The live deployment predates the Packet `INACTIVE` removal; deploy promptly after migrating.

**Configuration.**
- Vercel: Pro; `autoAssignCustomDomains=false`; production target and both domains on `dpl_E9HTxf45epr8ckKifivWCPNgpFAU` (defines no Cron). Update 2026-10-23: production is now `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` (Next.js 16.4.1 hotfix of the same `3e5eaa3` lineage; still no Cron, no Signing code); no production environment variable was changed. Production env has only `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`. Missing: `SIGNING_EVENT_CHAIN_KEY(_ID)`, `SIGNING_CREDENTIAL_WRAP_KEY(_ID)`, the completed-package wrap key and id, `SIGNING_WORKER_SECRET`, `CRON_SECRET`, `RESEND_API_KEY`, `SIGNING_EMAIL_FROM`. `NATIVE_SIGNING_ENABLED`, `SIGNING_WORK_SUSPENDED` and `SIGNING_ACCESS_SUSPENDED` are unset (feature off).
- Promoting current `main` activates the `*/2` Signing Cron; install `CRON_SECRET` first.
- Email: no Resend key, no verified sending domain, and the sender display identity is still undecided.
- Supabase backups: `pitr_enabled=false` and no listed backups. No restorable platform backup exists, so a manual database dump plus Storage inventory/copy is required before any migration.
- `NATIVE_SIGNING_ENABLED` is global: every active production user would see Signing. Confirm the production user base before enabling.

**Security.** R11 authenticated DAST (development) is recorded as due before Native Signing production rollout. The read-only production configuration comparison is still open. Low residuals: no immutability trigger on disclosure text, no readiness timestamp, and the in-person path-bearer classification B. No error tracking.

**Consent safeguards (minimum changes).** (1) Successor disclosure version (new row; never flip an existing row): state that the sender handles paper copies manually at no charge, and describe the withdrawal control. Publish `is_production_ready=true` only after Lee approves its final text. (2) Checkbox unchanged. (3) Withdrawal (built as manager-recorded; see "Participant consent withdrawal" above): additive `signing_participants.consent_withdrawn_at`, append-only `CONSENT_WITHDRAWN` event (event types are free text), `checkConsentSatisfied` unsatisfied and re-acceptance refused after withdrawal, and invitation, completed-package and cancellation emails to that participant suppressed with a recorded reason. Historical evidence and finalization are unchanged. A request between Finish and Complete goes to the sender. (4) Re-consent: new Signing; no flag. (5) Technical-access changes: release policy (decision), no code.

**Sequence.** A: preflight (production migration dry run, `INACTIVE` Packets, active users, buckets) and a verified backup; stop. B: `--include-all` push, then immediate work/access suspension and epoch bump; verify, feature off; stop. C: install secrets, verify the Resend domain and From, deploy `main` to a unique URL with the feature off, verify Cron `DENIED`/`FEATURE_DISABLED`, promote manually; stop. D: Lee-approved production-ready disclosure live, feature on while suspended, then resume access and work together for one synthetic Lee-owned Signing through Complete and delivery; stop. E: first real Signing with Lee's explicit approval.

### Next.js 16.4.1 security hotfix (2026-10-23)

**Status:** Live in production since 2026-10-23 21:38 UTC (Lee approved) as `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` from `hotfix/next-16.4.1-prod` `614cfe6`. The same update reached `main` through [PR #57](https://github.com/leeharbaugh/harbaugh-forms/pull/57), squash-merged as `d638e42` (2026-10-23); `main` now pins the versions production runs. Native Signing is not in the hotfix lineage and stays off in production. Per the "security patches ship independently" decision.

**Advisories** (checked 2026-10-23 against the GitHub Advisory Database, the vercel/next.js repository advisories and the v16.4.1 release notes, a security-only release):

| Advisory | Severity | Affected → patched | Relevance here |
|----------|----------|--------------------|----------------|
| GHSA-2464-fhr4-w9xw: RCE in Image Optimization with SVG (libvips/librsvg on glibc Linux) | Critical | `next` `>= 16.0.0, <= 16.4.0` → 16.4.1; fix is `sharp >= 0.35.5` | No `next/image`, SVG assets or remote image patterns, but the optimizer endpoint and Sharp ship |
| GHSA-673q-mjm6-r5xr: RCE in `use cache` functions returning typed arrays | Critical | `next` `>= 16.0.0, <= 16.4.0` → 16.4.1 | `cacheComponents` is on; no `"use cache"` functions; no workaround, so patched |
| GHSA-p3m5-59mp-jv5r: App Router Server Actions DoS | High | `next` `>= 16.0.0, <= 16.4.0` → 16.4.1 | Applies directly: seven `"use server"` files (login, admin, forms) |

The production baseline also carried the six advisories PR #53 fixed on `main` (fixed from 16.3.8), GHSA-h694-7cp9-m8p3 (fixed from 16.3.8), Sharp GHSA-wq5f-xc86-pv6w and `source-map-js` GHSA-68fv-2mgg-jv7q.

**React server-component runtime.** App Router renders with React vendored inside `next` (`next/dist/compiled/react*`, `react-server-dom-turbopack`), not the app's `react` / `react-dom` 19.2.7. Next.js 16.4.1 vendors `19.3.0-canary-278794d7-20261002` (the old production served `19.3.0-canary-cbb046ab-20260731`); the served client chunks embed it. Every React server-components advisory has a Next.js counterpart (newest patched in 16.2.11), no Next.js advisory range includes 16.4.1, and the GHSA-fv66-9v8q-g76r RCE fix commit is an ancestor of `278794d7`.

**Production rollout (2026-10-23, Lee approved):**

| Item | Result |
|------|--------|
| Baseline | Verified, not assumed: both domains and the project production target were on `dpl_E9HTxf45epr8ckKifivWCPNgpFAU` (`3e5eaa3`); its 635 uploaded source files match `3e5eaa3` byte for byte (CRLF-normalized); build log "Next.js 16.3.6"; lockfile Next.js 16.3.6, React 19.2.7, Sharp 0.35.4 |
| Hotfix | `614cfe6` = `3e5eaa3` + `package.json` (`next` `^16.4.1`) + lockfile: `next`, `@next/env`, `@next/swc-*` 16.3.6 → 16.4.1; `sharp` and `@img/*` 0.35.4 → 0.35.5 (libvips 1.3.3 → 1.3.4); `source-map-js` 1.2.1 → 1.2.2 (in range). React unchanged. Branch pushed and retained |
| Audit | `npm audit --omit=dev` 3 (1 critical, 2 high) → 0. Full audit: dev-only `brace-expansion` (fixed on `main` by PR #51, intentionally not in the hotfix) and the Tailwind 3 `postcss-selector-parser` chain |
| Validation | Clean `npm ci`; `tsc` pass; 19 targeted suites 354/354; `build:validate` pass (37 routes, identical to production); local production server (`TZ=UTC`, browser Chicago) admin hydration QA pass and an 86-check smoke (Server Action login incl. wrong password, Packets, Fill Form PDF, Forms, admin, client nav, back/forward) identical line for line to a 16.3.6 control build of `3e5eaa3`; 5 pdf.js `TT:` font warnings on one dev Fill Form occur identically on 16.3.6 (PDF content, not a regression) |
| New build warning | `cacheComponents` without `partialPrefetching`. Unset behaves like `false` (the previous prefetch behavior), so no config change in the hotfix |
| Candidate | `vercel deploy --prod --skip-domain` from a clean detached checkout of `614cfe6`: `dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr`, "Detected Next.js version: 16.4.1"; uploaded files identical to `614cfe6`; output entry names identical to production, none for Signing. The build cache came from the unpromoted `main` build `744384e`; `npm install` reconciled exactly the lockfile difference (5 packages) |
| Candidate smoke | Unique URL, read-only, as the production admin via a one-time link (session revoked): 73/73, 0 console / hydration / page errors, 0 5xx; runtime logs 0 error / warning / fatal |
| Promotion | `vercel promote dpl_G5APEaKS5ECoZzD9nWPBtbp7aiRr` at 21:38:32 UTC; `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` both inspect to it (HTTPS 200, HSTS); project production target `614cfe6` |
| Post-verify | Same smoke plus Fill Form on FINAL packet form #57 on both domains, run sequentially: 77/77 each, 0 console / hydration / page errors, 0 5xx; runtime logs since promotion 0 error / warning / fatal / 5xx |
| Settings / data | `autoAssignCustomDomains=false` before deploy, after deploy, before and after promotion. No Supabase, migration, env or Signing change. Writes limited to smoke sign-in sessions (revoked) and the app's own re-save of the admin's table column widths on list pages (`user_preferences.update_date`; values unchanged) |
| Side note | `--skip-domain` still moves the SSO-protected team alias `harbaugh-forms-lee-harbaugh-s-projects.vercel.app` to the new production-target deployment; project domains are not assigned |
| Rollback | `dpl_E9HTxf45epr8ckKifivWCPNgpFAU` retained, Ready (`vercel promote dpl_E9HTxf45epr8ckKifivWCPNgpFAU`) |

**`main` update ([PR #57](https://github.com/leeharbaugh/harbaugh-forms/pull/57), `security/next-16.4.1` from `main` `744384e`; squash-merged as `d638e42`, tree identical to the reviewed head `7c4fc0e`, both GitHub checks passed, `main` had not moved; the automatic Git build `dpl_H3CSvU8TNTcgGtkCndXHWAfocPRe` was not promoted).** `package.json` `next` `^16.3.8` → `^16.4.1`; the lockfile changes only `next`, `@next/env` and the eight `@next/swc-*` binaries (16.3.8 → 16.4.1). Sharp 0.35.5 and `source-map-js` 1.2.2 were already on `main`. All 47 framework-related lockfile entries (Next, SWC, Sharp and `@img/*`, `source-map-js`, React, `postcss`, `styled-jsx`, `@swc/helpers`) are identical to `614cfe6`, including `resolved` and `integrity`.

| Item | Result |
|------|--------|
| Audit | `npm audit --omit=dev` 1 critical (`next`) → 0. Full audit 4 (1 critical, 3 moderate) → 3 moderate (Tailwind 3 `postcss-selector-parser` chain; needs the Tailwind 4 migration) |
| Type check / lint | `tsc --noEmit` pass; ESLint `--max-warnings=0` clean on 17 framework touchpoints (`next.config.ts`, `proxy.ts`, Supabase clients and proxy, root layout, auth and admin Server Actions, `/auth/confirm`, Signing feature gate, `app/sign` route files); `git diff --check` clean |
| Tests | All 43 non-Signing `test:*` suites plus `test:native-signing-production-readiness`: 902 tests, 0 failures (production-readiness 56, Signing migration inventory 35 unchanged). The comprehensive Signing suites are reserved for PR #56's merge boundary |
| Build | `build:validate` pass on Next.js 16.4.1 with `NATIVE_SIGNING_ENABLED` unset (53 static pages, as on 16.3.8); only the new `partialPrefetching` notice |
| Local smoke | Production server, flag unset: 85 checks pass (Server Action login, Packets, Fill Form PDF, Forms, admin, client nav). Signing off by default: `/sign/<id>` renders "Signing access is currently unavailable" with the strict CSP; `/sign/ceremony`, `/continue`, `/package` go to `/sign/unavailable` (designed 503); `/signings` and `/admin/signing-controls` redirect to login. Only the known pdf.js `TT:` font warnings |
| Signing scope | Diff is `package.json`, `package-lock.json` and these status notes; no Signing code, migration, configuration or flag change |

**Follow-ups.** Sync PR #56 with patched `main` and run its merge-boundary validation there. Decide separately whether to set `partialPrefetching` explicitly.

### PR #55 merge-boundary validation (2026-10-21, night)

**Status:** [PR #55](https://github.com/leeharbaugh/harbaugh-forms/pull/55) squash-merged into `main` as `2c4c270` on 2026-10-22 (pushed head `dbeabb3`; Vercel Preview `dpl_AnAVcFQtfd6Cdzwu3YCSKMBQDt6s` Ready, not promoted). At validation time `origin/main` had not moved from the merge base `444fd98`, so no sync merge was needed. Development only. See the 2026-10-21 decision "PR #55 merge boundary: noise classification and evidence checks".

**Diff review** (`origin/main...HEAD` plus the 2026-10-20 work): three forward-only data migrations (`20261019120000`, `20261019150000`, `20261020120000`), none rewriting an earlier row; consent bound to the accepted version with fail-closed fingerprint verification; one production-eligibility rule for presented and accepted versions; Start signing checks consent; the consent card and reopen-later dialog; the exact checkbox wording; and the test, validator and QA updates. No unintended changes. One finding fixed: the `loadCurrentConsentDisclosure` doc comment had drifted above the `DISCLOSURE_SELECT` constant and is back on its function. `package-lock.json` is unchanged; `package.json` only adds the two consent test files to `test:native-signing-ceremony`.

**Validation.**
- All 58 `test:*` suites pass (ceremony 158, production-readiness 56 with inventory 35).
- All 21 `validate:*-dev` validators pass. `completion-delivery-dev` first failed only because its participant-route checks need a running dev server; on the restarted server it passed, including byte-verified participant artifact serving.
- `tsc --noEmit` clean. ESLint: every PR-changed file is clean. Tracked-source ESLint has 1,483 errors, all pre-existing in files the PR does not touch (1,477 in the vendored `public/pdf.worker.min.mjs`, 6 in `components/ui/dropdown-menu.tsx`, `lib/types/form-lifecycle.test.ts`, `scripts/copy-approved-storage.ts`, `scripts/copy-pdf-worker.js` and `tailwind.config.ts`). `npm run lint` with no ignores also walks untracked `.next` and `_audit_tmp` output (56,965 problems), so it is not a usable gate.
- `npm audit --omit=dev` 0; full audit 9 (7 high, 2 moderate, dev tooling), unchanged. No secrets in the diff.
- `build:validate` passes (safe local target: development `ewxsxwzezhkeawnjvigx`; 53 static pages).
- Browser QA on a restarted dev server: ceremony 83/83 **fully clean** (zero console, page or server noise; 0 "destination stream closed early" lines), with every consent screen showing `esign-disclosure-2026-10-20` and the exact checkbox wording. Archive 39, cancellation 31, link-ops 28, account switch 10, combined refresh 10 and Prepare Documents 90 pass. Placement templates passed 44/44 on rerun (first-run finding below).
- `git diff --check` clean.

**Findings (classified, none waived):**
- *"The destination stream closed early" (ceremony QA, in-person handoff).* Source-confirmed mechanism: it is React's server-component stream cancel handler (`react-server-dom-turbopack` `pipe()` → `destination.on("close")`), raised when the browser closes an RSC response before it finishes. At handoff, `startInPersonHandoffAction` sets the device-lock cookies (which makes the action response carry a re-render of the current page) and the client then calls `window.location.replace(handoffPath)`, abandoning that in-flight response (or the page's 20 s refresh). The handoff, lock cookie and in-person ceremony pass every functional check. Intermittent: 1 line in each of two 2026-10-20 runs on a fresh server, 0 today. The handoff code is unchanged by PR #55. Classified as established development-environment noise, not a defect; the QA's strict noise check still fails on it rather than ignoring it. A future change could navigate without racing the action's refresh if this line matters in production logs.
- *Placement-templates first run timeout.* After Create Signing, the Draft page render took 50 s because a server-side request to dev Supabase failed at the network layer (`[native-signing-stage4] unexpected error: TypeError: fetch failed`), and the QA's 30 s wait for `#participant-name` expired. Rerun passed 44/44 with no errors. Transient dev Supabase network failure; that page and path are unchanged by PR #55. Separate, non-blocking observation: Supabase requests have no client-side timeout, so a network stall holds a render until the platform gives up.
- *Validator fixture residue (pre-existing, unchanged from `main`).* `validate-native-signing-ceremony-dev` cleanup is best-effort and leaves fixture Signings `IN_PROGRESS`, with participant rows that keep `consent_accepted_at` after their version and fingerprint are nulled (110 such dev rows before this PR; validation runs add more). Fixture-only; no pre-existing evidence is touched. Because of it, whole-table consent digests change across validator runs, so evidence preservation was checked row by row instead.

**Historical consent evidence.** Per-row snapshot before and after all validation (`_audit_tmp/merge-2026-10-21/consent-rows-start.json`): 4/4 disclosure versions, 232/232 participant consent rows and 24/24 `CONSENT_ACCEPTED` events are byte-identical; only fixture rows were added (5 participants, 2 events). The only current version is `esign-disclosure-2026-10-20`, `is_production_ready = false`, fingerprint `ac7de88c…d9b`.

**Production unchanged.** No production credentials or `.env.ops.production` were loaded and no production database was accessed; `supabase/.temp/project-ref` and `supabase projects list` show only dev (`ewxsxwzezhkeawnjvigx`) linked. Vercel (read-only): the newest production-target deployments are 3–4 days old (the PR #46 and #54 `main` builds, not promoted), and `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` both inspect to `dpl_E9HTxf45epr8ckKifivWCPNgpFAU` (2026-10-02). PR #55 is OPEN with `mergedAt` null.

**Merge readiness.** Ready for Lee's merge review. Merging adds three non-production-ready disclosure migrations to the Native Signing inventory (35). Production keeps failing closed on disclosure until counsel-approved copy is published as its own production-ready version. Remaining blockers before production use (not merge): counsel review; sender-side post-Finish withdrawal; definite sender paper-copy fee policy; PDF access demonstration; hardware/software change notice and re-consent; disclosure immutability trigger and readiness timestamp.

### Electronic consent disclosure 2026-10-20 (2026-10-20, morning; PR #55)

**Status:** PR #55 open, not merged, continued from `ee3c2c2`. Development only. Production untouched: no production migration, no disclosure row marked production-ready, no env change, Native Signing off in production, no Vercel deployment or promotion. Gate A paused. See the 2026-10-20 decision "Disclosure esign-disclosure-2026-10-20: reviewed wording, not production-ready".

**Source.** `_audit_tmp/esign-disclosure-proposed-revision-for-review.md` (local), Lee-approved product wording, **not counsel-approved**. Only the participant-facing text between the fences and the consent checkbox statement were used; the review notes were not.
- Fingerprint verified independently: the fenced text, UTF-8 with LF line endings and no trailing newline, hashes to `ac7de88cd2e003ed4c12d7887966288f273ea3a97db631e42193810ae99e9d9b`, matching the expected value. The migration body and the checkbox constant were compared byte for byte against the document.

**Migration.** `supabase/migrations/20261020120000_native_signing_esign_disclosure_2026_10_20.sql`, data only and forward-only:
- inserts `esign-disclosure-2026-10-20` ("Electronic records and signatures"), `is_production_ready = false`, and supersedes `esign-disclosure-2026-10-19-revised`;
- strips `\r`, computes the fingerprint in SQL and aborts unless it equals the reviewed fingerprint;
- is idempotent and verifies exactly one current version and that every row still matches its fingerprint;
- no schema, participant or event writes. Native Signing migration inventory is now 35.

**Copy changes from `-revised`** (same seven sections): Stopping before you finish separates finishing your part from Signing completion and adds a paragraph on withdrawing consent to future electronic records after finishing (contact the sender; no separate control); Paper copies says to ask the sender how to obtain a paper copy and whether the sender charges a fee; Your contact information covers errors discovered after finishing; What you need says "access to a printer" and adds a paragraph to Leave for now if PDFs can't be viewed, saved or printed. Introduction, Your choice, What your consent covers and Keeping your records are unchanged.

**Checkbox.** `CONSENT_ACKNOWLEDGEMENT` now reads exactly: "I have read this disclosure, can view it on this device, and can view and keep PDF documents by saving or printing them. I agree to use electronic records and electronic signatures for this Signing." Unchecked by default, Continue disabled until checked. Consent evidence still binds to disclosure version id and fingerprint; the checkbox wording is UI text, not part of the fingerprint.

**Dev migration and historical consent.** `supabase projects list` showed `ewxsxwzezhkeawnjvigx` (harbaugh-forms-dev) as the linked project and production `eetonalyyyssvkyfdoxh` unlinked; `supabase db push --dry-run` listed only `20261020120000`; then `supabase db push` applied it.
- Snapshots `_audit_tmp/disclosure-snapshot-2026-10-20-{before,after}.json`: `dev-placeholder-2026-09-17`, `esign-disclosure-2026-10-19` and `esign-disclosure-2026-10-19-revised` keep their ids, fingerprints and non-ready status; `-revised` is now superseded.
- `esign-disclosure-2026-10-20` is the only current version, stored fingerprint `ac7de88c…d9b` (dev and LF repository text agree), not production-ready, 0 acceptances at publication.
- Participant consent records (230) and `CONSENT_ACCEPTED` events (24) are byte-identical by digest before and after.

**Validation (focused; comprehensive regression reserved for the merge boundary).**
- `test:native-signing-ceremony` 158/158: new copy tests (pinned fingerprint, all three earlier fingerprints unchanged, section layout and the reviewed additions, no unsupported claims, exact checkbox wording), publication-shape test (fingerprint guard, never ready, no schema / participant / event writes), and two consent-eligibility tests (a `-revised` acceptance stays bound and replays after 2026-10-20 is current; new consent binds to 2026-10-20 with its fingerprint; production refuses the non-ready 2026-10-20 for load and new consent with no write).
- `test:native-signing-production-readiness` 56/56 (inventory 35).
- `validate:native-signing-ceremony-dev` passes against real dev rows with `esign-disclosure-2026-10-20` current, including the superseded-acceptance, production fail-closed and browser-write checks. `validate:native-signing-production-readiness --target=dev` passes (inventory 35, dev disclosure non-ready).
- Ceremony browser QA (`scripts/qa-signing-ceremony-browser.ts`, now also asserting the exact checkbox wording on every consent screen), two runs on a fresh dev server: every functional check passed (83 and 82 OK lines; the second run's combined package was already ready at the first Complete refresh, so the timing-dependent "Preparing…" transition had nothing to observe). Every consent screen (remote P1/P2, Signing C, in person) showed exactly `esign-disclosure-2026-10-20` with the approved checkbox wording; Download (`esign-disclosure-2026-10-20.txt`) and Print carried the exact stored text, version and SHA-256; consent evidence recorded version id and `ac7de88c…`. Both runs still exited non-zero on the strict runtime-noise check, solely for the documented baseline dev-server "destination stream closed early" line at the in-person handoff navigation (1 per run), unrelated to the disclosure. A fully clean ceremony run remains for the merge-boundary regression pass.
- `tsc --noEmit`, ESLint on changed files and `git diff --check` are clean.

**Remaining limitations and blockers (from the document's review notes; none implemented here):**
- Counsel review of this wording before any version is production-ready; approved copy must be published as a new production-ready row, not by flipping this one.
- Post-Finish withdrawal of consent to future electronic records/notices: the text directs participants to the sender, but no sender-side mechanism is established to stop future electronic delivery or honor the request where E-SIGN §7001(c) applies.
- Paper-copy fees: no sender fee policy is configured; telling participants to ask the sender may not satisfy §7001(c)(1)(B)(iv) where it applies. A definite sender fee policy (for example a verified zero-fee pilot policy) is needed before affected live transactions.
- PDF access: the checkbox is not necessarily the electronic-access demonstration under §7001(c)(1)(C)(ii); a sample-PDF or access-test flow would be a separate decision.
- Hardware/software change notice and re-consent (§7001(c)(1)(D)) still unresolved; no re-consent flag exists.
- Contact corrections after activation remain Cancel + new Signing; no post-activation identity edit.
- Previously deferred items still open: disclosure immutability trigger and readiness timestamp (schema); completed-package retry cap; `COMPLETED_PACKAGE_SENT` summary wording; Decline response after a post-commit failure.

### Electronic consent disclosure revision and production eligibility (2026-10-19, afternoon; PR #55)

**Status:** PR #55 open, not merged. Development only. Production untouched: no production migration, no disclosure row changed or marked production-ready, no env change, Native Signing off in production, no Vercel promotion. Custom domains stay on `dpl_E9HTxf45epr8ckKifivWCPNgpFAU`, and Auto-assign Custom Production Domains stays disabled. Gate A paused. See the 2026-10-19 afternoon decision "Consent evidence is immutable; production eligibility is decided separately".

**Revised disclosure.**
- Version `esign-disclosure-2026-10-19-revised`, published by `supabase/migrations/20261019150000_native_signing_esign_disclosure_revision.sql`. The migration is data only and forward-only. It supersedes `esign-disclosure-2026-10-19` and sets `is_production_ready = false`. Native Signing migration inventory is now 34.
- Only the three approved sections change, verified line by line against the previous stored text:
  - Paper copies: two paragraphs, email to each signer with an email address after Complete, contact the sender if it doesn't arrive or if you signed in person without email;
  - the email bullet of What you need;
  - Keeping your records: the invitation link can't open completed documents, and the completed-documents link can stop working.
- Every other section is carried over verbatim. Lee's earlier local draft had dropped two sentences from "Stopping before you finish"; they are in the published text and were not among the approved changes, so they stay.
- Fingerprint: `f1270f27b1291cff1225ef45fa5cf41b2c4de1184d00bc5caaa81239feb3d45d`, identical in dev and in the LF repository text. The migration strips `\r`, because this Windows checkout (`core.autocrlf=true`) otherwise stores CRLF bytes. The previous version shows the effect: it is `ce41ed9a…` in dev (CRLF) but `fd149012…` as LF text. The previous migration was not edited.
- Readable draft: `_audit_tmp/esign-disclosure-draft-2026-10-19-revised.md` (local). Its fenced text equals the stored text byte for byte, with review notes outside it. The earlier draft is marked historical.
- Consistent with the completed-delivery audit:
  - fan-out happens after Complete to every finished participant with a valid frozen email, remote or in person, asynchronously, and provider acceptance is not inbox delivery;
  - with no email, contact the sender;
  - the invitation link is refused after Complete, and the completed-documents link is a separate credential that can be replaced or revoked;
  - downloads are PDFs verified by PR #54.

**Dev migration and historical consent.** Applied to dev `ewxsxwzezhkeawnjvigx` only, using `supabase db push` after the linked ref was checked.
- Before and after snapshots: the placeholder and `esign-disclosure-2026-10-19` rows keep their ids, fingerprints and non-ready status.
- Participant consent records (223) and `CONSENT_ACCEPTED` events (24) are byte-identical by digest.
- The revised version is the only current version, with 0 acceptances at publication.

**Production-eligibility audit.**
- Production could not present, or record new consent to, a non-ready current version. `loadCurrentConsentDisclosure` asserts readiness, and it runs before identity affirmation, the ceremony overview and `acceptConsent`.
- Gap: `checkConsentSatisfied` loaded an earlier accepted version and verified only fingerprints, never readiness. Once a production-ready version became current, an older non-ready acceptance (placeholder, 2026-10-19 or the revised dev version) would have authorized marks, placements, Start signing and Finish.
- Production runtime cannot write such an acceptance. One would have to come from a non-production runtime or script against the production project, a data copy, or a direct service-role write. It was not exploitable today: production has no Native Signing tables and the feature is off.
- Publishing a newer approved version did not change an older acceptance's evidence, but it did make the acceptance usable. Version plus fingerprint established integrity, not eligibility.

**Fix (no schema change).**
- `isDisclosureEligibleForRuntime` (feature-gate): in production only production-ready versions are eligible. `assertProductionDisclosureReady` uses it for the current version, and `checkConsentSatisfied` uses it for the accepted version.
- An ineligible acceptance returns `ACCEPTANCE_NOT_ELIGIBLE`, unsatisfied, and is never shown as the accepted disclosure. Its evidence is left untouched. The participant reviews the eligible current disclosure and must accept it, which appends a new event.
- `prepareCeremonyMarks` (Start signing) now checks consent itself. Reusing existing marks used to skip the check in `adoptCeremonyMark`.
- Eligible acceptances still never re-prompt, including after a newer approved version.
- Optional `env` injection on the consent functions supports tests; callers use `process.env`.

**Validation.**
- New `lib/signing/consent-eligibility.test.ts` (13): in-memory Supabase stub with the environment injected. Covers:
  - dev acceptance recording version and fingerprint, with replay;
  - a historical acceptance kept after a newer version;
  - production refusing a non-ready current version (load, check, new consent, with no write);
  - production refusing a non-ready acceptance beside an approved current version (check, Start signing, mark, placement and replace, with no write and no field read);
  - a fresh acceptance appending a new event and leaving the old one;
  - an approved acceptance satisfied with no re-prompt;
  - mismatched, malformed, tampered and missing fingerprints failing closed;
  - no cross-participant or cross-Signing reuse;
  - a returning session not asked again;
  - browser-role revokes.
- Copy tests: the three sections verbatim, nothing else changed, pinned fingerprints, no unsupported claims (including "guarantee"), Download/Print text and filename, and migration shape (no schema, no participant or event writes, never ready, CR stripping).
- `ceremony-ux` asserts Start signing checks consent first.
- Ceremony suite 151/151; production-readiness 56/56 (inventory 34); all 58 `test:*` scripts pass.
- All 21 `validate:*-dev` validators pass. The ceremony validator adds production checks against real dev rows: non-ready current refused for load, check and new consent; a `esign-disclosure-2026-10-19` acceptance is `ACCEPTANCE_NOT_ELIGIBLE` beside an in-memory approved current version; the recorded acceptance is unchanged. Production-readiness `--target=dev` passes.
- Browser QA:
  - Ceremony 83/83, zero console, page or server noise on the passing run. Every consent screen (remote P1/P2, Signing C, in person) shows exactly `esign-disclosure-2026-10-19-revised`. Download (`esign-disclosure-2026-10-19-revised.txt`) and the Print window both carry the exact stored text, version and SHA-256, and the displayed body contains every stored line. Leave for now keeps consent, Decline stays separate, participants are isolated, and completed-package access works.
  - Archive 39, cancellation 31, link-ops 28, account switch 10, combined refresh 10, placement templates 44, Prepare Documents 90: all pass.
- Ceremony QA took four runs:
  - Two runs on a five-hour-old dev server passed all functional checks but hit the documented baseline "destination stream closed early" line at the in-person handoff.
  - After a dev server restart, one run hit a transient dev Supabase "Gateway Timeout" in `declineCeremonyAction`. The decline committed, but the participant saw "session no longer active" instead of the declined landing.
  - The next run was fully clean.
- tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean. `npm audit --omit=dev` 0; full audit 9 (7 high, 2 moderate), unchanged.

**Open / deferred:**
- counsel review of the copy before any version is production-ready (publish approved copy as a new row);
- re-consent flag (§7001(c)(1)(D));
- disclosure immutability trigger and readiness timestamp (schema);
- completed-package delivery retries every 15 minutes with no attempt cap (future reliability review);
- the internal `COMPLETED_PACKAGE_SENT` event summary says "delivered" when the provider only accepted the email (future cleanup; historical events unchanged);
- a Decline whose response fails after commit shows "session no longer active" rather than the declined landing (observed once under a dev gateway timeout).

### Electronic records consent disclosure (2026-10-19; pre-production hardening)

**Status:** Branch `feat/signing-electronic-consent-disclosure` from `main` `444fd98`; PR open, not merged. Development only. Production untouched, Native Signing off in production, Gate A paused. See the 2026-10-19 consent decision.

**Sources reviewed:**
- 15 U.S.C. § 7001 (official GovInfo U.S. Code; Cornell LII cross-check), especially (c);
- Texas Business & Commerce Code ch. 322, Texas UETA (statutes.capitol.texas.gov);
- the TREC FAQ and Contracts pages, which say nothing on e-signatures; license holders must use adopted forms and may add only factual or business details.

The disclosure is ceremony UI. It is never inserted into a form, and makes no TREC claim.

**Existing ceremony (before).**
- Sequence: link exchange, then the HttpOnly entry session, then "I am …", then a ceremony session, then consent, then the Signature/Initials card and Start signing, then document review and signing, then Finish.
- Consent was one "I agree to use electronic records and signatures" button under a scrolling box showing the development placeholder. There was no download or print.
- Consent evidence: `signing_participants.consent_*` (version id + SHA-256) and the append-only `CONSENT_ACCEPTED` event (revision id, version key, fingerprint).
- Server enforcement already blocked marks, placements, Start signing and Finish before consent (R32).
- Gap: the code re-prompted whenever a newer version became current, which contradicted the 2026-09-14 decision.

**Lee's decisions:**
- publish by data migration, not production-ready;
- bind acceptances to the accepted version;
- Decline to sign is how to withdraw;
- an unchecked checkbox, plus download, print and reopen-later.

**Implemented.**
- Migration `20261019120000_native_signing_esign_disclosure_2026_10_19.sql`, dev only and data only:
  - supersedes the placeholder;
  - inserts `esign-disclosure-2026-10-19` with `is_production_ready = false` and the fingerprint computed in SQL;
  - is idempotent and verifies exactly one current version.

  Native Signing inventory is now 33.
- Copy, in seven sections: Your choice; What your consent covers (this Signing only); Stopping before you finish (Leave for now vs Decline to sign); Paper copies (no fee, contact the sender, no mailing); Your contact information (fixed by the sender, new Signing if wrong); What you need; Keeping your records (the link works until replaced or revoked). Draft in `_audit_tmp/esign-disclosure-draft-2026-10-19.md`.
- `checkConsentSatisfied` accepts the participant's accepted version (current or superseded) only when its stored text reproduces both fingerprints, and otherwise returns `ACCEPTANCE_UNVERIFIABLE` (fail closed). `acceptConsent` replays the original acceptance.
- UI:
  - `ConsentDisclosureCard`: sectioned text, version, Download (exact text + version + SHA-256) and Print, an unchecked labelled checkbox, Continue disabled until checked;
  - `DisclosureReviewButton` in the signing header reopens the accepted disclosure;
  - Leave for now and Decline to sign stay on the consent screen.
- No schema change, no new event type, no change to identity affirmation, Start signing, Decline, Exit or in-person handoff.

**Validation.**
- Ceremony suite 132/132, with 9 new tests (copy anchors, banned claims, section parsing, download text, migration shape, UI wiring). Production-readiness 56/56 (inventory 33).
- Ceremony dev validator, new checks:
  - consent does not cross participants or Signings;
  - a superseded-version acceptance stays valid and replays without rebinding;
  - a forged fingerprint fails closed (CONSENT_REQUIRED on a mark);
  - a browser client cannot rewrite disclosure text or consent;
  - leaving without consent leaves the Signing In Progress;
  - declining before consent records no consent or event.
- Ceremony browser QA (83 checks, zero noise):
  - all seven sections, version, download and print, unchecked box, Continue disabled;
  - 390px phone width with no horizontal scroll;
  - consent evidence matches the shown version;
  - no re-prompt after reload or Leave for now;
  - each participant (remote P1/P2, Signing C, in-person on the handed-over device) consents independently;
  - completed-package downloads.
- Harness fix: the ceremony QA compared app-clock `completed_at` with database-clock credential `create_date`. It failed whenever this machine's clock ran ahead (a credential appeared 92 ms "before" Complete). Code order guarantees credentials come after Complete. The check now allows 2 s of skew; "no credential before Complete" is still asserted by state at Send.
- Not run in the browser: a revision change, since no post-activation amendment exists.

**Open:** counsel review of the copy before marking any version production-ready. Backlog: a re-consent flag (if ever needed) and a database immutability trigger on accepted disclosure versions, both needing schema migrations.

**Next pre-production item:** DAST R11, then the optional manager download audit.

### Participant completed-package integrity (2026-10-18; pre-production hardening)

**Status:** Branch `security/signing-participant-package-rehash` from `main` `889e138`; PR open, not merged. Development only, no migration. Production untouched, Native Signing off in production, Gate A paused.

**Prior asymmetry.**
- The manager route (`/signings/{id}/completed/{artifactId}`) re-hashed bytes on every serve and returned 409 on a mismatch.
- The participant route (`/sign/package/artifact/{artifactId}`) did not. It validated the completed-package session, bound the artifact to the session's COMPLETE Signing and frozen revision (verified rows, three categories), downloaded from the row's bucket and served.
- It never checked bucket or prefix, SHA-256 or byte size, and it logged a successful download before any check.

**Fix.**
- New shared, server-only `readVerifiedArtifactBytes` in `lib/signing/artifacts.ts`. It requires:
  - the private `signing-artifacts` bucket;
  - the `signings/{signingId}/artifacts/` prefix;
  - the Signing and frozen revision;
  - SHA-256 equal to `content_sha256`, and byte count equal to `byte_size`.

  It re-reads on every call and never writes.
- The manager route and the participant route both call it after their own authorization, which is unchanged.
- The manager route keeps its 409 and its existing messages.
- The participant route returns its existing generic 503 on any failure, logs mismatches as code plus category only, and logs `ARTIFACT_DOWNLOADED` / `SUCCEEDED` only after verification.
- Participant scope is unchanged: every verified completed document, the audit certificate and the combined package of the session's Signing.

**Validation.**
- `test:native-signing-completion-delivery` 46/46 (6 new). The new tests cover:
  - the verifier with a download-only Storage stub: success with a re-read every call; SHA mismatch; byte-size mismatch with the record unchanged; wrong bucket, prefix, Signing or revision, and missing hash, all refused before any read; missing object;
  - participant route source order (session, then binding, then verify, then log, then serve);
  - the generic 503 with no fingerprint or location.
- Completion-delivery dev validator, over the real participant route on the dev server:
  - all 3 listed artifacts served with matching SHA-256, byte size and unchanged headers;
  - a tampered object refused 3 times in a row with the generic 503 (no PDF bytes, hash or path), the row, artifact count and COMPLETE lifecycle unchanged, and no success logged;
  - restoring the bytes serves them again and logs once;
  - another Signing's artifact, a guessed id, no cookie, a forged token and a revoked session all get 503;
  - the manager tamper check still returns INTEGRITY_MISMATCH.
- That validator now needs the dev server at `MANUAL_QA_ORIGIN`, by default `http://localhost:3000`, and fails closed when it is unreachable.

**Next pre-production item:** the legal e-sign disclosure, which production readiness flags as not yet production-ready. Then DAST R11 and the optional manager download audit (needs a migration). Gate A stays paused.

### PR #46 merged (2026-10-17, evening)

**Status:** [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) is squash-merged into `main` (Lee approved). Its last code head was `554dab8`; the only later commit is this docs update. `origin/main` had not moved since the 2026-10-12 sync (`a15bbb5`, which includes the dependency-security patches from PR #53), so no sync merge was needed. GitHub reported MERGEABLE / CLEAN.

**What `main` now contains (all development-validated):**
- Native Signing manager QA, the participant ceremony and completed-document access;
- the combined-package refresh;
- Archive Signing;
- cancellation emails;
- development sandbox email inspection;
- Signing Placement Templates, with the QA stabilization, the editor PDF-load coverage and mapped-field context;
- Packet role → Draft role sync, with the explicit-override cleanup.

All are complete. Copy-from-another-version manual QA is deferred and not blocking; the automated coverage is accepted.

**Migrations added by PR #46 (development only; none applied to production)**, in order:
1. `20260921200000_native_signing_representative_capacity`
2. `20260923200000_native_signing_ad_hoc_documents`
3. `20260928120000_native_signing_source_packet_selection`
4. `20261008120000_native_signing_draft_prep_roles_prepared_content`
5. `20261009120000_native_signing_draft_identity_sync`
6. `20261009130000_native_signing_draft_auto_add_marker`
7. `20261009140000_packets_active_deleted_only` (Packet schema, not Native Signing)
8. `20261010120000_native_signing_auto_add_notice_ack`
9. `20261012120000_native_signing_archive`
10. `20261012120100_native_signing_archive_evidence_guard_fix`
11. `20261013120000_native_signing_cancellation_notices`
12. `20261014120000_native_signing_placement_templates`
13. `20261016120000_packet_contact_role_agent` (Packet schema, not Native Signing)
14. `20261017120000_native_signing_participant_role_override`

The Native Signing inventory is now 32 (20 already on `main` before this merge, plus 12 here). The two Packet migrations are not counted. Production has none of the 32 Native Signing migrations; they and both Packet migrations roll out only in a separate, approved production rollout (`supabase db push --include-all` after a dry run, per the 2026-09-30 note). Development `ewxsxwzezhkeawnjvigx` matches the branch: every migration through `20261017120000` is recorded, and a dry run reports "Remote database is up to date".

**Final validation (code head `554dab8`, run one stage at a time so validators and browser QA never overlapped):**
- All 58 `test:*` suites and all 21 dev validators pass. Production-readiness (dev) is READY with inventory 32.
- Browser QA passes for Placement Templates, Prepare Documents, Packet edit navigation, account switch, cancellation, archive, link ops and combined refresh, with zero runtime noise.
- Ceremony QA: all 80 functional checks pass, including completed-document view and download, with the known dev-server baseline below.
- tsc, ESLint on all 162 changed files, `git diff --check` and `build:validate` are clean. Audits unchanged: production 0; full 9 (7 high, 2 moderate, deferred dev/build).

**Known dev-server baseline:**
- The ceremony QA's final noise guard fails on one dev-server "⨯ Error: The destination stream closed early." line during the in-person handoff navigation, which the script already counts as INFO.
- It reproduces on the untouched `096bfb3` code and has no console or page error. It is a streamed-response abort in the long-running `next dev`, not a product defect.

**Known intermittent account-switch QA race (accepted by Lee for the merge):**
- In 2 of about 25 runs, both right after another browser suite, the account-switch QA passed every functional check but failed its noise guard on one browser console error: `GET https://ewxsxwzezhkeawnjvigx.supabase.co/auth/v1/user` returned 403.
- Cause: the script clicks Logout as soon as the Packets home page loads. `signOut()` revokes the session while `EnsureProfile` or the Packets list (250 ms debounce) still has a browser `getUser()` in flight, and Supabase answers 403 for the revoked session.
- Both call sites are unchanged from `main`, so the race predates PR #46. It has no user-visible or security effect.
- Left as is: no code or test change in the closure tranche.

**Development data.**
- No QA organization, form or profile residue.
- The leftover `@example.com` auth users mostly come from the Stage 3/4/5 validators (plus some Placement QA ones). Most of today's are still referenced by append-only Signing rows or events, so validator cleanup cannot hard-delete them. This is expected evidence retention; nothing was deleted by hand.

**Backlog (not started):**
- Signing convenience: Copy / Duplicate Signing after Cancel or Decline.
- Completed Signing: the copy-recipient Complete message; a broader pending/failed-work explanation.
- Security / pre-production:
  - legal disclosure;
  - the optional non-identity amendment UI;
  - participant completed-package re-hash consistency;
  - an optional manager download audit;
  - DAST R11;
  - Gate A.
- Production rollout:
  - the full Native Signing migration rollout plus the two Packet migrations;
  - production environment and config readiness;
  - a controlled Vercel deployment validated on its unique URL;
  - manual promotion only after Lee's approval.

### Draft participant role-display cleanup (2026-10-17, late afternoon; PR #46)

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `900d65d`). Development only. Production untouched, Native Signing off in production, Gate A paused. See the refined 2026-10-17 role decision.

**Lee's finding.** Role sync works, and a manual Draft override stops it, but Draft rows read "Buyer · Seller" and "Agent · Tenant".

**Root cause (Signing `7238ed74`, Packet 1052).**
- The import stored each direct role's own name as the label: Seller imported as `SELLER`/"Seller" and Tenant as `TENANT`/"Tenant" (the precedence rule added in the previous tranche).
- Lee then changed the roles with the Draft role selector, which sends only `roleCode`. The server updated `role_code` and kept `optional_role`, leaving `BUYER`/"Seller" (18:47:34) and `AGENT`/"Tenant" (18:47:41).
- The override rule depended on exactly that leftover label: an edited row no longer looked like an import. Labels could not be cleaned up without a marker.

**Fix (migration approved by Lee).**
- New dev-only, forward-only migration `20261017120000_native_signing_participant_role_override.sql` adds nullable `signing_participants.role_overridden_at` (additive, no backfill). Native Signing inventory is now 32; production applies it after `20261016120000`.
- `packetSigningRole`: the direct role goes in `role_code`, a relationship role in the label, otherwise no label.
- `descriptiveRoleLabel` drops a canonical-name label on add and update. A manager's role change sets `role_overridden_at`, keeps a relationship label and drops a canonical one.
- Sync skips marked rows on both the read and the conditional write. It still recognizes old-format imports (role stored as its own label), so they converge on the next Draft open.
- `participantRoleDisplay` never shows a canonical name as the secondary label, so older manager-edited rows such as Lee's `7238ed74` now read "Buyer" and "Agent" without their data being rewritten.
- Activated and frozen participants are not touched.

**Validation.**
- Unit tests: draft-prep model 32/32; Placement Templates 37/37; production-readiness 56/56 (inventory 32).
- Draft-prep dev validator:
  - Seller → Buyer and Tenant → Agent show the new role only;
  - a legacy Seller · "Seller" import converges to Other · Spouse;
  - a pre-marker Buyer · "Seller" edit is left alone;
  - manager edits set the marker, drop a stale canonical label, and survive Packet changes;
  - no sync after the Signing leaves Draft;
  - Agent gains no association or User link.
- Packet edit navigation browser QA, real UI: Packet Seller → Buyer and Tenant → Agent show "Buyer" and "Agent" only. A Co-client overridden to Buyer in the Draft reads "Buyer · Co-client" and survives a Packet change to Seller. Zero runtime noise.

**Copy-from-another-version manual QA: deferred, not blocking.** Lee does not currently have two real versions of the same form for manual QA. The automated copy coverage (unit tests, validator and browser QA, including target-version mapped fields) is accepted. If a real TREC/TXR version change exposes a problem, it will be handled then. No functionality was added for it.

### Placement Template QA follow-up (2026-10-17, afternoon; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `096bfb3`). Development only. No migration, production untouched, Gate A paused. See the two 2026-10-17 decisions.

**A — Packet role → Draft Signing role.**
- **Lee's finding.** The Packet Buyer and Agent contacts both showed as Other · Primary / Other · Co-client in the Draft.
- **Root cause (dev data, Packet 970 / Signing `c814d5d6`).**
  - The Draft imported at 15:00. Contact 8 had the custom-Packet creation default `PRIMARY` and was never changed. Contact 147 had the default `CO_CLIENT`.
  - Lee set 147 to `AGENT` at 17:04, after the import. Draft sync only added missing contacts and refreshed name and email; it never re-read roles.
  - The mapping itself was correct for what was stored. Custom Packet creation has no role picker.
- **Fix.**
  - `packetSigningRole`: a direct role (Buyer, Seller, Tenant, Landlord, Agent) from any of the Contact's rows wins over a relationship role, which stays the label. A Packet row's Primary plus an agreement's Buyer now gives Buyer · Primary.
  - `syncDraftPacketParticipantRoles` runs on the Draft dashboard. Lee chose that untouched imports follow the Packet: a participant whose role is still exactly an import result follows the Packet's current role, and a manager's Draft edit is never overwritten.
  - Send and activation are unchanged. AGENT grants no authority.
  - Lee's existing Signing `c814d5d6` keeps the roles he set by hand (Buyer · Primary, Agent · Co-client).

**B — Mapped Form fields in the Placement Template editor.**
- **Source:** ACTIVE `form_field_mappings` for the template's exact `forms.id`, connected to an ACTIVE catalog field.
- **Rendering:** Map Fields' own transform and label (mapping name, then field label, then field key), with the checkbox fixed size.
- **Payload:** page, geometry, label and kind only.
- **Behavior:**
  - drawn as teal dashed regions beneath Signing placements with `pointer-events: none`;
  - "Show mapped fields (N)" is on by default and editor state only;
  - overlap is allowed, and placing, dragging and resizing work through regions;
  - a copied template shows the target version's mappings only.
- **Scope:** Prepare Documents is unchanged. On Lee's Global Form #11 the editor shows all 173 mapped regions, aligned with the printed lines.

**Validation.**
- Unit tests:
  - draft-prep model 30/30, covering direct roles, relationship fallback, precedence, untouched-import detection, and sync only on the dashboard (never at Send);
  - placement templates 37/37, covering the mapped-region inclusion rule, labels, sizes, payload keys, loader authorization order, overlay layering and the default-on toggle.
- Draft-prep dev validator, new checks:
  - Buyer → Buyer and Agent → Agent, with no association or User link;
  - Co-client → Other · Co-client;
  - a Packet change to Agent is followed, while a manager's Seller edit is kept;
  - no sync after the Signing leaves Draft.
- Placement dev validator, mapped regions:
  - on behalf of a private Form owner;
  - Global Personal;
  - an Organization template for both the member and the organization admin;
  - a copied v1 template opened on v2 shows only v2's (inactive excluded);
  - the v1 source shows only v1's;
  - the payload has no extra keys.
- Browser QA, Packet edit navigation (real Packet UI): the Draft shows Buyer and Agent; a Co-client shows Other · Co-client; changing it to Agent in the Packet role selector makes the Draft show Agent.
- Browser QA, Placement Templates:
  - overlay on by default, labeled, aligned within 1.5 px at Fit Width, zoomed in, Fit Page and zoomed out;
  - the toggle hides and restores only the overlays;
  - a Signature placed over a mapped field saves; another is dragged across it and resized;
  - close and reopen keeps everything;
  - the copied template shows the target v2 mappings only and stays editable;
  - 8/8 editor PDF responses 200 and zero runtime noise.
- Suites and validators: all 58 `test:*` suites and all 21 dev validators pass.
- Browser regressions: Prepare Documents, account switch, cancellation, archive, link ops and combined refresh pass with zero noise.
- Ceremony QA:
  - The first run overlapped the dev validators. The recovery-access validator suspends Signing access globally, so a participant link was refused.
  - Run alone, it passes all 80 functional checks twice, but its noise guard fails on one dev-server "The destination stream closed early" line during the in-person handoff navigation, which the script already counts as INFO.
  - The untouched `096bfb3` baseline (stashed) fails the same way, with the same 80/80, so this is the known dev-server streaming abort recurring, not this tranche.
- Technical: tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean. Audits unchanged: production 0; full 9 (7 high, 2 moderate).

**Next step (done; superseded by the PR #46 merge):** Lee finished Placement Template manual QA and approved the merge. Production migrations and Gate A remain separate decisions for Lee.

### Placement Template editor load blocker (2026-10-17; PR #46)

**Status:** Closed on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `1d5c4a8`). Development only. No migration, no authority change, production untouched, Gate A paused.

**Lee's manual QA.**
- Passed: Forms Actions menu, logout followed by an immediate login as another user, and the Packet Contact Agent role.
- Skipped: owner verification and the org-admin denial check.
- Blocked: Edit placements showed "Could not load this Signing document." on private Form #21 (Global Admin managing Kenneth Harbaugh's template) and on Global forms (#14 Personal, #3 Organization).

**Reproduced** on the running dev server, with a disposable Global Admin on Form #21's real template and a disposable agent on Global Form #14:
- The outer page loaded and labeled the owner correctly.
- The editor model loaded with 0 placements.
- The PDF request `GET /forms/{id}/signing-placements/{templateId}/pdf` returned **404 `text/html`**, which is Next's own not-found page. pdf.js threw `ResponseException (404)`.
- The route's own failures return `text/plain`, so the handler never ran. Storage was fine: all five exact-version PDFs resolved on their primary path and start with `%PDF`.

**Root cause.** The dev server Lee started at 09:21 was serving a stale route table for this route handler: three templates got the HTML 404 for about 50 minutes, with no compile error in the log. A trivial edit that forced the route to recompile made the same request return 200 `application/pdf` at once, and reverting the edit kept it working. A fresh `next dev` and a warm restart that reuses the Turbopack dev cache (`.next/dev/cache/turbopack`, on by default since Next 16.1), both run from a clean worktree of `1d5c4a8`, served the route correctly on the first request. The source code is correct. The exact Turbopack trigger could not be reproduced. If it recurs, restart `next dev`; if it still persists, delete `.next/dev/cache`.

**Changes (no authority or semantics change).**
- Template-mode editor error copy: "Could not load the PDF for this form version. Close the editor and try again; if it keeps failing, the form PDF is not available." Signing mode keeps its copy. The new `documentLoadError` workspace copy has `data-testid="placement-document-load-error"`.
- The validator now calls the PDF loader directly:
  - exact-bytes match for the template's own `forms.id`;
  - Global Admin on behalf (zero placements, and after a placement);
  - the private Form owner;
  - a Global Form Personal template with zero placements;
  - an Organization template for both the organization admin and a member.
  - It also checks NOT_FOUND for: an unrelated member, another organization's admin, another organization, and a form id that does not match the template.
- Browser QA now:
  - fails on any editor PDF response other than 200 `application/pdf`;
  - checks that a zero-placement Global Form Personal template renders;
  - adds a Global Admin on-behalf pass on a private Form: owner banner and title, editor PDF, place a field, close and reopen, Pat still owner, update attributed to the admin.
- Unit test: the editor PDF URL matches the route file, the route authorizes before elevation, the loader is exact-version only, and the template error copy is used.

**Real data recheck.** On Lee's server, Form #21 (Kenneth's Personal template, 0 placements) and Form #14 now return the exact PDF (159,071 B and 71,183 B) and render in the editor. They still did after `build:validate`.

**Validation.**
- `test:native-signing-placement-templates` 33/33; all 58 `test:*` suites pass; all 21 dev validators pass (the placement validator adds 12 editor-PDF checks).
- Browser QA passes for Placement Templates (7/7 editor PDF responses 200 `application/pdf`), Prepare Documents, Packet edit navigation, cancellation, archive, ceremony, link ops and combined refresh, all with zero runtime noise.
- Account-switch QA: every cycle passed in all 8 runs. The one run that overlapped the validators failed its noise guard on a single browser "403" resource error, URL not captured. 7 reruns were clean, 4 of them tracing every response with zero 4xx/5xx. No auth code changed in this tranche.
- tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean. Audits unchanged: production 0; full 9 (7 high, 2 moderate).

**Next step (done; superseded by the PR #46 merge):** Lee resumed Placement Template manual QA. If the editor PDF ever shows "Could not load" again in development, restart `next dev`; if it persists, delete `.next/dev/cache`.

### Placement Template QA stabilization (2026-10-16; PR #46)

**Status:** Implemented and regression-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started this tranche at `cd02492`). Development only. Production Supabase, Vercel, env and email are untouched. Native Signing stays off in production and Gate A is paused.

Lee paused manual QA after five findings. This tranche resolves them without adding new Placement Template features.

**A — Forms list clutter.** Row actions (Map Fields, Signing placements, Edit, Delete) are collapsed into one permission-gated "Actions" dropdown (`DropdownMenu`). No horizontal scrolling of action buttons. Status/publication columns stay visible.

**B — Private Form + Global Admin.** Root cause: Personal template eligibility was owner-only, so an admin who could see a private Form got "Form not found" on Signing placements. Fix: an active Global Admin authorized to administer that Form may create/edit/delete the **owner's** Personal template. Ownership stays `form.owner_user_id`; `created_by` / `updated_by` are the admin. UI: amber on-behalf banner, card title "Personal placement template for {name}", copy that it is not Global. Global forms unchanged (admin's own Personal). Org admin alone cannot edit another user's Personal template. No Global placement-template scope.

**C — Login stuck after logout/account switch.** Root cause: LoginForm set `isLoading` true before soft navigation; restored/remounted instance kept pending true so the button showed "Logging in…" before submit. Fix: `useResetPendingOnMount`; Logout uses `router.replace` + `router.refresh`.

**E — Packet Edit stuck on "Saving…".** Same class of bug as C (`isSaving` left true across soft nav from Signing → Packet Edit). Same mount-reset pattern; clear saving before navigate after successful save. Packet detail/edit routes use `instant={false}` + `await connection()` so Cache Components does not preserve a stale client tree.

**C and E shared root cause:** client mutation-pending flags surviving soft navigation / route cache. Shared helper: `lib/ui/reset-pending-on-mount.ts`.

**D — Packet Contact role Agent.** Role was missing from the DB check and UI. Migration `20261016120000_packet_contact_role_agent.sql` (dev applied) adds `AGENT`. Types, selector, Packet→Signing mapping (`AGENT` → Signing `AGENT`), and placement slots use it. No co-agent / Include-me / management authority.

**Schema / migration (dev only, forward-only).** Production must apply after `20261014120000`:
- `20261016120000_packet_contact_role_agent.sql` — `packet_contacts_packet_role_check` includes `AGENT`.

Native Signing migration inventory remains 31 (this migration is Packet schema, not `native_signing_*`).

**Validation.**
- `test:native-signing-placement-templates` 32/32 (admin subject, Agent mapping).
- `validate:native-signing-placement-templates-dev` including admin-on-behalf checks.
- Browser: `qa-auth-account-switch-browser.ts` (A↔B cycles + history); `qa-packet-edit-nav-browser.ts` (Signing↔Edit, Agent, Back); `qa-signing-placement-templates-browser.ts` (Actions menu + prior path).
- All `test:*` and listed validators; tsc, ESLint, `git diff --check`, `build:validate`; audits unchanged (production 0; full 9).

**Next step (done; superseded by the PR #46 merge):** Lee completed the revised manual QA checklist.

### Signing Placement Templates tranche (2026-10-14, evening; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `651924e`). Development only. Production Supabase, Vercel, env and email are untouched. Native Signing stays off in production and Gate A is paused. See the 2026-10-14 placement template decision.

**Schema / migration (dev only, forward-only).** Production must apply it after `20261013120000`:
- `20261014120000_native_signing_placement_templates.sql`:
  - `signing_placement_templates`:
    - `form_id`, scope PERSONAL / ORGANIZATION, owner or organization, status ACTIVE / DELETED with `deleted_at`, and `copied_from_template_id` (provenance only);
    - one ACTIVE Personal template per user and version, and one ACTIVE Organization template per organization and version, enforced by partial unique indexes;
    - form, scope and owner are immutable, and undeleting is refused.
  - `signing_placement_template_fields`:
    - the five field types, an optional slot `(slot_role_code, slot_ordinal 1–20)` and geometry;
    - a Checkmark must have no slot and every other type must have one;
    - a Date must link to a Signature or Initials in the same template and slot, and follows its source's slot changes;
    - nothing can be added to a deleted template.
  - `signing_placement_template_applications`: request-id idempotency, unique per Signing and request.
  - The service-role-only transactions `signing_apply_placement_template` and `signing_copy_placement_template`.
  - Every new table has forced RLS and denies browser roles.

The Native Signing migration inventory is now 31.

**Model.**
- **Exact version.** The key is `forms.id`. Published and retired versions are eligible because their PDFs are immutable. Draft versions are refused with "Publish this form version before adding Signing placements."
- **Document version.** A Signing document's version is its Packet Form's `form_id`, which must agree with the Draft snapshot's `form_id`. Uploaded PDFs have no version and are never offered a template.
- **Slots.** A slot is a role plus an ordinal ("Buyer 2"). Slot N is the role's Nth non-removed participant by `display_order`, then `create_date`, then `id`. There is no name, email, Contact, User or `optional_role` matching.
- **Precedence.** The acting manager's Personal template is used if it exists; otherwise the Signing's originating organization's template is used, if the manager is an active member. The two are never merged.

**Behavior.**
- **Entry point.**
  - Forms list → "Signing placements" (published or retired versions, feature-gated) opens `/forms/{id}/signing-placements`, which always shows "Name · CODE · Version X · Form #id".
  - A Personal card and one card per organization show "Placement template available · Pat Personal · 7 placements" or a Create button.
  - Members see the Organization template as View only; ORG_ADMIN members can edit and delete it.
- **Editor.** The Prepare Documents editor is reused through a small workspace interface. It uses the same tools, Date auto-link, copy/paste, multi-select and drag/resize, with a "Signer slot" selector instead of participants. Changes save to the template only.
- **Apply.** The Prepare Documents sidebar shows "Placement template available · {source} · N placements" and "Apply placement template…". The review dialog shows:
  - each slot → participant;
  - unresolved slots ("Buyer 2 has no matching participant. 2 placements will not be added.");
  - an existing-placements warning;
  - a summary, with Cancel and "Apply available placements" / "Apply placements".

  Applying adds ordinary Draft placements, the source before its linked Date, and never removes or replaces existing ones. Extra participants get nothing.
- **Copy.** "Copy from another version…" suggests same-family sources (`form_family_key`) first and creates an independent template in the same scope. Placements on missing pages are skipped and reported. The editor opens with the "Placement locations may have changed…" warning.
- **Delete.** Soft delete. Signings that already applied the template keep their placements.

**Authorization.** Every action runs `requireSigningActor` before creating the service-role client. Forms are read through the user's own RLS session before elevation. Apply re-runs Draft-manage authority, re-resolves the effective template, and maps participants on the server; the browser sends only the template, document and request ids. The transaction re-checks Draft state, document membership, exact version, template status, scope authority and Personal precedence.

**Validation.**
- New `test:native-signing-placement-templates`, 30/30: slots, mapping, plan, precedence, labels, eligibility, copy, database contract and server/browser boundaries.
- New `validate:native-signing-placement-templates-dev`, 72 checks against dev:
  - every database constraint and trigger, including cross-template links and bounds;
  - cross-user, cross-org, member and app-admin denials;
  - browser RLS and RPC denial;
  - copy with a page mismatch;
  - mapping, missing slots and extra participants;
  - replay, request-id reuse and a concurrent double apply;
  - editability in both directions;
  - a version mismatch and Personal precedence, at both the server and the transaction;
  - forged cross-Signing document ids, and ignored browser-supplied mapping;
  - soft delete and replacement;
  - non-Draft refusal.
- New `qa-signing-placement-templates-browser.ts` drives the real UI with two users (agent and organization admin) through spec sections 37–47 with 13 screenshots and 0 console, page or dev-server errors.
- All `test:*` scripts and all dev validators pass. tsc, ESLint, `git diff --check` and `build:validate` are clean. Audits unchanged: production 0; full 9 (7 high, 2 moderate).
- Security review: no new finding.

**Backlog (explicit):**
- Signing convenience (future only): Copy / Duplicate Signing after Cancel or Decline.
- Completed Signing: the copy-recipient Complete message; a broader pending/failed-work explanation.
- Security / pre-production:
  - legal disclosure;
  - the optional non-identity amendment UI;
  - participant completed-package re-hash consistency;
  - an optional manager download audit;
  - DAST R11;
  - Gate A.

**Next step (done; superseded by the PR #46 merge):** Lee's manual QA of placement templates is complete. Production migrations (including `20261014120000`) and Gate A remain separate decisions for Lee.

### Sandbox email inspection (2026-10-14; PR #46)

- **Why.** Lee's manual cancellation produced no file because nothing in the app writes one. `sendSigningEmail` in sandbox mode returns `sandbox:<email>` and discards the subject and body. The database keeps only recipient snapshots, attempt outcomes and that reference. `_audit_tmp/signing-cancellation-qa/` is written only by the browser QA script.
- **Now.** Each sandboxed cancellation email is copied, exactly as passed to the sandbox send, to `_audit_tmp/signing-email-sandbox/{time}_cancellation_{recipient}_{instruction id}_attempt-{n}.txt`.
- **Scope.** Development only: the participant-link QA gate plus `NODE_ENV !== "production"`. Only cancellation emails are copied; invitation and package emails, which carry links, never are. No database change, and no change to delivery, wording or eligibility.
- **Validation.**
  - New `test:native-signing-sandbox-email-inspection`, 8/8.
  - Cancellation browser QA now checks the dev server's own copies from a manual UI cancel.
  - All `test:*` scripts and all dev validators pass.
  - tsc, ESLint, `git diff --check` and `build:validate` are clean.
  - Audits unchanged: production 0; full 9 (7 high, 2 moderate).
- Production untouched; Gate A paused.

### Cancellation emails tranche (2026-10-13, morning; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `06a16fc`). Development only. Production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and no real participant email was sent: dev runs with the email sandbox, and no provider key is configured. See the 2026-10-13 cancellation decision.

**Schema / migration (dev only, forward-only).** Production must apply it after `20261012120100`:
- `20261013120000_native_signing_cancellation_notices.sql`:
  - `signings.cancelled_at`, `cancelled_by_user_id`;
  - `cancellation_reason` (internal, 1–500 characters) and `cancellation_participant_message` (optional, up to 1000 characters);
  - the CANCELLATION delivery purpose, with a partial unique index giving one instruction per participant;
  - the service-role-only `signing_cancel(uuid, uuid, text, text)` transaction, which locks the Signing, cancels it, records both values and queues one instruction and one outbox item per invited participant.

The Native Signing migration inventory is now 30.

**Behavior.**
- **Cancel dialog.** Adds "Internal cancellation reason" ("Required. Saved in Signing history and not sent to participants.") and, when anyone was invited, "Message to participants" ("Optional. Included in the cancellation email."). Confirm stays disabled until a reason is entered. Lifecycle rules are unchanged: Draft / In Progress only, irreversible, Complete and Declined refused, Decline untouched.
- **Recipients.** Every participant with invitation history: any INVITATION instruction, or a credential on a REMOTE_SEND Signing. Finished, revoked-link, replaced-link and archived-then-revoked participants are included. Never-invited Draft participants, in-person-only participants, copy recipients and managers are excluded. Participants are never removed after Send, so "removed but invited" does not occur.
- **Email.**
  - Subject "Signing cancelled: {Signing name}".
  - The body names the signing request, the agent and brokerage, says the previous link can no longer be used and that nothing else is needed, then adds the optional "Message from {agent}:" and a contact line.
  - No link, token or legal claim.
  - Identity is the frozen snapshot from Send.
- **Delivery.**
  - Queued in the cancellation transaction and sent after commit (inline best-effort, then the Signing worker) through the shared email boundary.
  - Retryable failures retry every 15 minutes up to 5 attempts. Permanent rejections stop at once.
  - Provider outcome never changes lifecycle.
  - Invitations queued before Cancel are no longer sent.
- **Manager view.**
  - A Cancellation card shows the reason (marked "Not sent to participants.") and the message, or "None".
  - Each emailed participant shows a badge: "Cancellation email accepted by the email service" (or "…by the development email sandbox (not sent)"), "Cancellation email queued", or "Cancellation email failed" with the safe reason.
- **Archived In Progress, then Cancel.** Emails are sent, the Signing stays archived and no access is restored.
- **Draft.** There is still no Cancel button on Drafts (unchanged). A server-side Draft cancel sends nothing.

**Reused:** `signing_delivery_instructions`, `signing_work_items`, `signing_delivery_attempts`, `claimSigningWorkItem` / `completeWorkItem` / `failWorkItem` / `workerHoldsLease`, `sendSigningEmail` (sandbox, text-only), `processSigningWorkBatch`, the work and access suspension checks, and `appendSigningEvent`.

**Validation.**
- New `lib/signing/cancellation-notices.test.ts`, 27/27 (`test:native-signing-cancellation-notices`), covering content, the migration contract, the action, worker and invitation guard, and the UI copy. The Stage 4 boundary test now forbids writing lifecycle from delivery code, while reading it is allowed.
- New `validate:native-signing-cancellation-notices-dev`, 30 checks:
  - eligibility, including snapshot priority;
  - input, authority and cross-org denial;
  - a concurrent double Cancel;
  - provider failure, then retry;
  - three concurrent workers sending exactly one email per participant;
  - accepted notices never resent;
  - permanent failure and the retry limit;
  - in-person, Draft, archived, Complete and Declined;
  - stale invitations and old links.
- All 56 `test:*` scripts pass. All 20 dev validators pass, and production-readiness `--target=dev` passes.
- New `qa-signing-cancellation-browser.ts`, 12 scenario checks and 16 screenshots, with emails rendered from the stored instructions and 0 console, page or dev-server errors. Covered:
  - dialog copy and validation;
  - cancel with a message;
  - no message, with a finished participant;
  - archived In Progress;
  - Draft;
  - provider failure, then retry;
  - duplicate Cancel from a stale tab and a double click.
- Regression browser QA passes: archive, ceremony, link operations, Prepare Documents, combined refresh.
- tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean. `npm audit --omit=dev` 0; full audit 9 (7 high, 2 moderate), unchanged.
- Security review: no new finding.
  - Authority is checked before the service-role transaction.
  - The worker never reads the internal reason, and the provider receives only to, subject and text.
  - Free text is length-bounded, with control characters stripped.
  - Emails carry no credential.

**Backlog (explicit):**
- Templates: Signing Placement Templates.
- Completed Signing: the copy-recipient Complete message; a broader pending/failed-work explanation.
- Security / pre-production:
  - legal disclosure;
  - the optional non-identity amendment UI;
  - participant completed-package re-hash consistency;
  - an optional manager download audit;
  - DAST R11;
  - Gate A.

**Next step:** Lee's manual QA of cancellation emails. PR #46 merge, production migrations (including `20261013120000`) and Gate A remain separate decisions for Lee.

### Archive Signing tranche (2026-10-12, night; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `ffa4b92`). Development only. Production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production and Gate A is paused. See the 2026-10-12 Archive Signing decision.

**Schema / migrations (dev only, forward-only).** Production must apply them in this order, after `20261010120000`:
1. `20261012120000_native_signing_archive.sql`:
   - `signings.archived_at timestamptz null`; existing rows stay unarchived;
   - the service-role-only `signing_archive(uuid)` function (lock, archive and In Progress revocation in one transaction);
   - BEFORE INSERT guards refusing new credentials, entry sessions, in-person handoffs, ceremony sessions and presence leases on an archived Signing;
   - a guard refusing activation of an archived Draft;
   - a guard refusing placement, mark and participant-status writes on an archived In Progress Signing.

   The guards take a share lock on the Signing row, so they serialize behind a concurrent archive. There is no `archived_by` column (the event records the actor) and no index.
2. `20261012120100_native_signing_archive_evidence_guard_fix.sql`: fixes the evidence guard in (1). Its participant-column comparison raised "record new has no field" on placement and mark writes, because PL/pgSQL does not short-circuit `AND`. The dev validator caught it right after (1) was applied.

The Native Signing migration inventory is now 29.

**Behavior.**
- **Allowed states.** Draft, In Progress, Complete, Declined and Cancelled can be archived and unarchived, and lifecycle never changes.
- **Authority.** The existing rename authority:
  - Draft / In Progress: manage authority.
  - Terminal states: eligible brokerage admin, active primary or co-agent, or active TC.

  There is no Global Admin bypass. Unrelated members and other-brokerage admins get "not found". Both actions are idempotent.
- **Events.** SIGNING_ARCHIVED (with lifecycle and revocation counts) and SIGNING_UNARCHIVED (`participantAccessRestored: false`), each written once.
- **Archive In Progress.**
  - The confirmation reads "Archive this In Progress Signing?", with the agreed body and the buttons "Archive Signing" / "Keep Signing Active".
  - All participant links, entry sessions, unconsumed handoffs, presence leases and open ceremony sessions are revoked atomically.
  - Evidence, accepted marks, participant progress, the frozen revision and credential history are kept.
  - While archived, Replace, in-person signing, Send and amendment are refused, and participant writes are refused.
  - The dashboard warns "Participant access was revoked when this Signing was archived. Unarchiving does not restore previous signing links."
- **Unarchive In Progress.** Nothing is restored and no invitation is sent. The dashboard says "Participant links need to be reissued", and link history shows "Link revoked when the Signing was archived". Replace issues working links.
- **Draft.** Setup is preserved and Send is disabled while archived. Unarchive resumes the Draft.
- **Complete.** Documents, certificate, combined package, hashes and filenames are unaffected. View / Download keep working while archived.
- **Declined / Cancelled.** Organizational only.
- **Cancel while archived.** Cancel stays available and the Signing stays archived.
- **List.** Unarchived Signings by default. "Show archived" (not persisted, like the list's other filters) adds archived rows with a subtle Archived badge beside the lifecycle badge. Direct dashboard URLs keep working.

**Validation.**
- Focused `lib/signing/archive.test.ts`, 30/30 (new `test:native-signing-archive`): authority across all five states, implementation and migration contracts, gates, UI copy, revoked-on-archive status.
- New `validate:native-signing-archive-dev` (36 checks), including:
  - In Progress atomic revocation with evidence preserved;
  - database guards;
  - unarchive restoring nothing;
  - Replace after unarchive;
  - an archive vs credential-issuance race run 6 times;
  - Cancel while archived;
  - cross-user and cross-org denial.
- All 55 `test:*` scripts pass (production-readiness inventory updated to 29). All 19 dev validators pass, and production-readiness `--target=dev` read-only inspection passes.
- New `qa-signing-archive-browser.ts`, 39 checks, with 0 console, page or dev-server errors. Covered:
  - Draft;
  - In Progress with a partially signed participant whose ceremony is open: the page stops working, an old link is refused before and after unarchive, and the Replace link works;
  - a participant mid-ceremony: her next write is refused;
  - Cancel while archived;
  - Complete View / Download with identical bytes, SHA-256 and filenames before, during and after archive;
  - Declined.
- Regression browser QA:
  - Prepare Documents, link operations and combined refresh pass.
  - Ceremony: 81 functional checks pass. The noise guard flagged only the documented baseline "destination stream closed early" line at the in-person handoff.
- tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean. `npm audit --omit=dev` 0; full audit 9 (7 high, 2 moderate), unchanged.
- Security review: no new finding. Authority is checked before the service-role RPC, revocation is atomic, guards are lock-serialized, gates recheck `archived_at`, and queued invitations cannot send a revoked link.

**Backlog (explicit):**
- Signing management: cancellation emails.
- Templates: Signing Placement Templates.
- Completed Signing: the copy-recipient Complete message; a broader pending/failed-work explanation.
- Security / pre-production:
  - legal disclosure;
  - the optional non-identity amendment UI;
  - participant completed-package re-hash consistency;
  - an optional manager download audit;
  - DAST R11;
  - Gate A.

**Next step:** Lee's manual QA of Archive Signing. PR #46 merge, production migrations (including the two above) and Gate A remain separate decisions for Lee.

### PR #46 synced with patched main (2026-10-12)

**Status:** `main` `a15bbb5` (dependency-security PR #53) merged into `feat/native-signing-manager-qa` with a normal merge commit (no rebase or squash) from `5e7361d`. Only `project_status.md` conflicted (documentation). `package.json` and `package-lock.json` came from `main` unchanged, so the remediated versions are kept: `next` 16.3.8 (`^16.3.8`), `sharp` 0.35.5, `source-map-js` 1.2.2, with no older copies in the lockfile. PR #46 remains open and unmerged; Gate A paused; production untouched; Native Signing off in production.

| Item | Result |
|------|--------|
| Install / audit | Clean `npm ci`; `npm audit --omit=dev` 0; full `npm audit` 9 (7 high, 2 moderate), the same dev/build-only Tailwind 3 / `eslint-config-next` findings deferred on `main` |
| Technical | `tsc` pass; ESLint clean on the 125 TS/JS files PR #46 changes vs `main`; `git diff --check` clean; `build:validate` pass **with the development Signing flag on** (52/52 pages; `/sign/[publicId]` prerenders, unlike `main` with the flag on) |
| Unit suites | 52/54 `test:*` pass: Stage 3, Stage 4, Stage 6, ceremony 123 (incl. client-boundary and feature-gate), draft-prep 211 (incl. manager-correctness), TC authority, completion-delivery 40, recovery-access, production-readiness 56 and all core suites. Stage 1 and Stage 2 fail only as the pre-existing PR #46 script issue: `node --experimental-strip-types` cannot resolve the extensionless `../supabase/project-guard` import in `lib/signing/feature-gate.ts`. The same four test files pass under `tsx` (42/42). Unchanged by this sync |
| Dev validators | Stage 1, 2, 3, 4, 6, draft-prep, ceremony, TC authority, completion-delivery, recovery-access, secure-publish pass; production-readiness `--target=dev` read-only inspection pass |
| Browser QA (Next 16.3.8) | Prepare Documents, link operations, participant ceremony, combined-package Preparing → ready watcher (incl. completed View / Download, byte-identical to the recorded SHA-256, watcher stops once settled) all pass with 0 browser console errors/warnings and 0 dev-server errors/warnings |
| Core app smoke | Auth redirects, login, dashboard, Packets list/detail, Contacts, Collections, Forms, Settings, Fill Form PDF rendering, Admin pages, client navigation pass; only the pre-existing dev-only Cache Components diagnostics and a pdf.js font warning, same as `main` |
| Next 16.3.8 | No behavior change found. `/sign/*` headers identical to 16.3.6 in dev; the production server sends `no-store`, `no-referrer`, `noindex` and the strict CSP |

**Stage 1 / Stage 2 npm scripts fixed (2026-10-12, maintenance):** the failure was runner module resolution, not product code. Plain `node --experimental-strip-types` cannot resolve extensionless relative imports, which are the repo convention (`moduleResolution: "bundler"`). `test:native-signing-stage1` and `test:native-signing-stage2` now run their same test files under `npx --yes tsx --tsconfig tsconfig.json --test`, like the other Signing suites. The npm scripts pass (16/16, 34/34) and all 54 `test:*` scripts pass. Only `package.json` scripts changed: no product, runtime, dependency, lockfile, migration or env change. Production audit 0; full audit 9 (deferred dev/build tooling). PR #46 still open, production untouched, Gate A paused.

**Participant link QA test wired in (2026-10-12, maintenance):** `lib/signing/participant-link-qa.test.ts` (development Copy / Open signing link helper) was not run by any npm script. It now runs in `test:native-signing-stage4`, which owns the helper's Stage 4 server action, credentials and validator (Stage 4 suite 50 → 55 tests). All 54 `test:*` scripts pass; Stage 4 dev validator passes. `package.json` script only; no test assertion, product or runtime change. Production untouched, Gate A paused.

**Next step:** continue the PR #46 backlog; PR #46 merge, production migration and Gate A remain separate decisions for Lee.

### Production dependency advisories remediated (2026-10-12)

**Status:** PR #53 (`security/dependency-advisories-2026-10` from `main` `7733493`) squash-merged to `main` as `a15bbb5` on 2026-10-12; never deployed on its own. Production stayed on Next.js 16.3.6 / Sharp 0.35.4 / `source-map-js` 1.2.1 (`3e5eaa3`, `dpl_E9HTxf45epr8ckKifivWCPNgpFAU`) until the 2026-10-23 Next.js 16.4.1 hotfix, which also carried Sharp 0.35.5 and `source-map-js` 1.2.2 (see "Next.js 16.4.1 security hotfix" above). Dependency-only (`package.json` + `package-lock.json`); no application code, config, migration, Supabase, env, or Native Signing change. Production untouched.

| Package | Before → after | Advisories (GitHub Advisory Database) | Relevance here |
|---------|----------------|----------------------------------------|----------------|
| `next` (direct) | 16.3.6 → 16.3.8 (`^16.3.8`) | GHSA-cjq9-62q9-8jv4, GHSA-3w37-wq28-93x7, GHSA-4jqv-mc3x-m676, GHSA-mcj8-r9mp-w47p, GHSA-f87g-xv8r-7p7x, GHSA-39w2-rjm5-chcv (all fixed in 16.3.8) | Affected features are not used (no remote image patterns, Draft Mode, Pages Router, root catch-all, or dynamic metadata images); the MCP one is `next dev` only. Patched because the code ships |
| `sharp` (optional dep of `next`) | 0.35.4 → 0.35.5 | GHSA-wq5f-xc86-pv6w (bundled librsvg) | Next image optimizer only; the app never imports sharp. Now bundles librsvg 2.63.2 |
| `source-map-js` (via `postcss`) | 1.2.1 → 1.2.2 | GHSA-68fv-2mgg-jv7q | Build-time CSS tooling; not in production server traces |

No overrides, no `npm audit fix`, no packages added or removed; Node engine requirement unchanged (`>=20.9.0`).

| Item | Result |
|------|--------|
| Audit | `npm audit --omit=dev`: 3 high → 0. Full `npm audit`: 12 (10 high, 2 moderate) → 9 (7 high, 2 moderate) |
| Remaining (dev/build only, deferred) | `braces` (GHSA-vfj7-8cjw-p6xm; no patched release exists) via Tailwind 3 and `eslint-config-next`; `postcss-selector-parser` (GHSA-rj75-hqrm-r3gf) via Tailwind 3 — fix needs the Tailwind 4 migration |
| Regression | Clean `npm ci`; `tsc` pass; `git diff --check` clean; all 52 `test:*` scripts pass (same counts as `main`); `build:validate` pass with Native Signing off, route table identical to `main` on 16.3.6 |
| Dev smoke | Auth redirects, login, dashboard, Packets list/detail, Contacts, Collections, Forms, Settings, Fill Form PDF rendering, Admin pages, client navigation: pass, results identical to `main` on 16.3.6; 0 server errors/warnings |

**Next step:** superseded. These versions reached production only through the 2026-10-23 Next.js 16.4.1 hotfix. PR #46 has been synced with the patched `main` (see below).

### Combined-package refresh tranche (2026-10-12; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `2034339`). Development only. There is no schema change or migration, and production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and dependency advisories are unchanged and out of scope. See the 2026-10-12 combined-package decision.

**Root cause.** The combined package is generated after Complete, by design. Finalization verifies the completed documents and certificate, commits COMPLETE, then enqueues `GENERATE_COMBINED_PACKAGE`, which the same request-driven batch runs next. The manager watcher polled only while In Progress. If its first COMPLETE refresh landed before the combined artifact was verified, it stopped for good. Lee's two dev Signings show the combined work enqueued 0.9 s after Complete and verified 5.9 s and 7.5 s after Complete, on the first attempt with no errors. That's a few seconds in which a 20 s poll can land, which matches having to navigate away and back.

**Finalization timing (dev QA, one participant).**
- Documents were verified about 3.3 s after Finish and the certificate about 5.4 s after. Complete followed at 5.8 s.
- Unmodified batch: the combined package was verified 9.2 s after Finish (3.4 s after Complete).
- Ceremony QA (two documents, two participants): the first Complete refresh landed before the combined package existed. Preparing was shown, and the same tab gained View / Download 19.6 s later (one watcher tick).

**Fix.**
- `loadCompletedArtifactsStateForActor` runs behind the existing completed-artifact authority gate. It derives `combinedPackage` (READY / PREPARING / UNAVAILABLE / NOT_EXPECTED) from the verified artifact and the combined work item, matched by the worker's idempotency key. The dashboard exposes `combinedPackage` and `completedArtifactsSettled`.
- `shouldWatchSigningState` keeps watching a COMPLETE Signing until settled, with the same 20 s cadence, hidden-tab skip, reveal/focus refresh and stale-response guard. It is read-only, with no kick, enqueue or retry.
- The Completed documents card shows "Combined signed package — Preparing… It will appear here when ready." with no View / Download while PREPARING. It is replaced in place by the normal row once verified.

**Validation.**
- New `combined-package-refresh.test.ts`: 13 tests covering state derivation, watcher activity per state, read-only loader and watcher, rendered Preparing and Ready rows, and no View / Download while pending. Completion-delivery suite 40/40, ceremony suite 123/123 (watcher regex updated), draft-prep 211/211.
- Unit suites: 52/54, with the known Stage 1/2 import failure unchanged. All 9 dev validators passed.
- New `qa-signing-combined-refresh-browser.ts`: pass, zero noise.
  - Open tab with the package held back: Preparing appeared 4.6 s after Complete. The watcher kept polling, and View / Download replaced Preparing 8.3 s after verification, with no reload.
  - Reload parity held in both states.
  - Combined View / Download: identical bytes equal to the recorded SHA-256, and the filename is right.
  - 0 refreshes in the 43 s after settling.
  - A hidden tab didn't poll for 23 s, then showed all three rows (no Preparing) 1.8 s after reveal.
- Ceremony QA: one fully clean pass (81 checks). A second pass added the natural Preparing → ready check above, and its noise guard caught only the documented baseline "destination stream closed early" line at the in-person handoff.
- Prepare Documents and link-ops QA: pass.
- tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean.
- `npm audit --omit=dev`: 3 high. Full audit: 12 (10 high, 2 moderate). Both unchanged.
- security.md: no new finding. The watcher reuses the authorized dashboard read, and the work-item read happens after the authority gate and returns only a state enum.

**Backlog (explicit):**
- Signing management: Archive Signing; cancellation emails.
- Templates: Signing Placement Templates.
- Completed Signing: the copy-recipient Complete message; a broader pending/failed-work explanation beyond this package state.
- Security / pre-production:
  - the dependency-advisory PR from `main`;
  - legal disclosure;
  - the optional non-identity amendment UI;
  - participant package re-hash consistency;
  - an optional manager download audit;
  - DAST R11;
  - Gate A.

### Completed-document access tranche (2026-10-11, night; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `fc969b9`). Development only. There is no schema change or migration, and production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and dependency advisories are unchanged and out of scope. The 20 s watcher cadence is unchanged. See the 2026-10-11 completed-document access decision.

**Authoritative source.** Verified `signing_artifacts` rows of `signings.frozen_package_revision_id` in the private `signing-artifacts` bucket (`signings/{id}/artifacts/{completed|certificate|combined}/{artifactId}.pdf`). Finalization writes one COMPLETED_DOCUMENT per frozen revision document plus the AUDIT_CERTIFICATE, each SHA-256 readback-verified before Complete. COMBINED_PACKAGE follows from a non-blocking post-Complete work item. Nothing is regenerated.

**View / Download.**
- Dashboard card "Completed documents" (Complete only, above the Draft/Documents cards and well above Signing operations). Rows are listed in package order with frozen document names, then "Audit certificate", then "Combined signed package" when present. Each row has a page count, View and Download. No ids, keys or revision details are shown.
- View opens a full-screen read-only dialog (react-pdf). It shows the document name, "Completed signed document (read-only) · N pages", Zoom out / % / Zoom in, Fit Width (default), Fit Page, Download and Close. Escape closes it and focus returns to View. There are no editing or Prepare controls.
- Download saves `{frozen document name} - signed.pdf`, `Audit certificate.pdf` or `Combined signed package.pdf`.
- A single route serves both: `GET /signings/{signingId}/completed/{artifactId}` (`?download=1` for attachment). It returns `application/pdf`, `no-store`, `nosniff`, `noindex`, `no-referrer` and `X-Signing-Artifact-SHA256`. Status codes: 401 when logged out, 404 for anything unauthorized, foreign, guessed or malformed, and 409 on an integrity mismatch.

**Authorization.** The existing `canReadCompletedSigningArtifacts`: COMPLETE plus `canRead`. That means the primary agent, co-agent, active TC, originating-brokerage ORG_ADMIN, and historical agent and operator associations (people who actually operated the Signing). There is no Global Admin bypass. Authority is checked before any service-role read. The browser supplies only opaque ids. The artifact must match the Signing, its frozen revision and its revision document (and version), with a bucket and key under the Signing's own prefix.

**Integrity.** Every serve re-hashes the bytes and compares them with `content_sha256` and `byte_size`. A mismatch is refused (409, logged without paths) and the recorded fingerprint is untouched. No download audit was added: the existing package access log has no manager attribution and would need a migration.

**Validation.**
- Completion-delivery dev validator: 48 checks, including the new manager block:
  - list and labels;
  - bytes equal SHA for every artifact;
  - ORG_ADMIN allowed;
  - same-brokerage outsider and other-brokerage admin denied;
  - cross-Signing, guessed and path-like ids denied;
  - Draft, In Progress and Cancelled denied, Complete allowed;
  - unchanged after Packet and form edits, a source PDF overwrite and a rename;
  - unchanged after a linked Contact rename on a Contact-linked Complete Signing;
  - a tampered object gives INTEGRITY_MISMATCH.
- Focused `completed-documents.test.ts`: 15 tests (authority by role and lifecycle, filename and disposition, route and module boundary, UI gating), added to the completion-delivery suite (27/27).
- Ceremony browser QA: 80 functional checks, all passing. New checks:
  - the stale manager tab shows Completed documents (contract, addendum, certificate, combined) in the same watcher refresh that saw COMPLETE, with no reload;
  - View and Download of each of the 4 artifacts are byte-identical and equal the finalization SHA, with the right disposition and filenames;
  - the served bytes are the same files whose Signature, Initials, Date, Printed Name and Checkmark were verified;
  - viewer zoom, Fit Page and Fit Width, the viewer's Download, the addendum's row Download, and Escape with focus return;
  - immutable after rename, Packet rename, form edit and source PDF overwrite (all fingerprints equal);
  - denied for logged out, a same-brokerage outsider, an other-brokerage admin, a participant package session, and guessed, non-UUID, path-like and cross-Signing (B, D) ids;
  - no section on Draft, In Progress, Declined or Cancelled.
- The QA noise guard failed only on the documented baseline dev-server line "The destination stream closed early" at the in-person handoff (twice this tranche). It is unrelated to this tranche: the A/B run on `e883dc2` logged the same line.
- Prepare Documents and link-ops QA: pass, zero noise.
- Unit suites 52/54, with the known Stage 1/2 `ERR_MODULE_NOT_FOUND` unchanged. All 9 dev validators pass. tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean.
- `npm audit --omit=dev`: 3 high. Full audit: 12 (10 high, 2 moderate). Both unchanged.

**Backlog (explicit):**
- Archive Signing.
- Cancellation emails.
- Signing Placement Templates.
- The copy-recipient Complete message.
- An explanation of pending or failed work.
- The dependency-advisory PR from `main`.
- Legal disclosure.
- The optional non-identity amendment UI.
- DAST R11.
- Gate A.
- Optional manager-attributed download audit (needs a migration).
- Re-hash on the participant package route.

### Ceremony-regression tranche (2026-10-11, evening; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `33b06f4`). Development only. There is no schema change or migration, and production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and dependency advisories are unchanged and out of scope. Scope was limited to the three items from Lee's manual QA. See the four 2026-10-11 ceremony-regression decisions.

**A. Clipped applied marks.**
- Root cause: the ceremony overlay sized mark text from box height only (0.75 × height for typed marks, 0.6 × height for the Date), never from width. It applied Tailwind `truncate` (nowrap, overflow hidden, ellipsis), used a fixed `px-1` padding that didn't scale with zoom, and drew the Date in the browser's sans-serif rather than Helvetica. Tight default boxes therefore showed "T…" and "2026-10…". The completed PDF already width-fitted typed marks but not the Date.
- Fix: one shared layout, `appliedMarkLayout`, uses the completed-PDF size rules and the same font metrics. Each applied mark is drawn as SVG whose `viewBox` is the field box in PDF points, so zoom only scales it. `textLength` pins the drawn width to the computed advance, which stops Chrome's small-size hinting from overflowing at 57% zoom. Date Signed now uses `fitDateSignedFontSize` in both the browser and the PDF. Stored rectangles and placement coordinates are unchanged, and default Prepare sizes are unchanged.
- Result: the QA fixture now uses the default (tight) Initials and Date boxes for P1 and a 44pt-wide Date for P2. At Fit Width 150%, Fit Page 92%, custom 93 / 116 / 145 / 181 / 226%, after reload, and at all 13 widths down to 390px (57%), Signature "Avery Jordan Stone", Initials "AJS" / "BR" and Date "2026-10-11" show in full, with no ellipsis and no overflow beyond 0.75pt. In the completed PDFs, each mark's full text width lies inside its field box (pdfjs text items).
- Residual: very long text in a very small box hits the 6pt floor of `fitTypedSignatureFontSize`. The overflow would then be identical in the ceremony and the PDF.

**B. Your fields off screen.**
- Root cause: not reproduced. Sweeps from 1500px to 360px in 8px steps (emulated viewport at DPR 1, real scrollbars at DPR 1.25, and real window resizes via CDP, each at Fit Width and custom zoom) on the old CSS found no element past the viewport and a clean switch at 1024px. The old layout split the panel (`hidden` / `lg:flex`), its button (`lg:hidden`) and the grid (`lg:grid-cols-…`) across viewport media queries. Any environment where the media query and the element's real width disagree, such as scrollbar width, OS scaling or browser zoom, could leave a range where the panel is neither on screen nor reachable.
- Fix: the shell measures its own width with a ResizeObserver. `ceremonyFieldsPanelMode` docks only at 1024px or more (the 320px panel plus a 704px minimum document column). One state value drives the grid, the panel and the button. The shell clips horizontal overflow. The drawer moves focus to Close when opened, closes on Escape or Close back to the button, and closes after a row navigates to a field.
- Results by width: 1440 docked (page 1080px); 1280 docked (920px); 1200 docked (840px); 1100 docked (740px); 1050 docked (690px); 1024 docked (664px); 1000 drawer (960px); 960 drawer (920px); 900 drawer (859px); 820 drawer (780px); 768 drawer (728px); 600 drawer (560px); 390 drawer (350px). Zero page-level horizontal overflow everywhere. The docked panel is fully on screen, and in drawer mode the button and open drawer are on screen with keyboard focus in and out.

**C. Stale manager page.**
- Root cause: the manager Signing page loaded the dashboard once (and on bfcache restore), with no refresh while open.
- Fix: `useSigningStateWatcher` runs only while the Signing is IN_PROGRESS. It re-fetches every 20 s, and also on visibility or focus (at most every 3 s). It skips hidden tabs, never overlaps a request, and stops at terminal states and on unmount. Refresh goes through the existing authorized `getSigningDashboardAction` (`withAuthorizedAdmin`, one Signing). A load-sequence guard drops stale responses. Supabase Realtime was not used, because Signing tables deny browser roles and broadcast would need new channel authorization (see decisions).
- Outcome messages: on DECLINED, "This Signing was declined by {name}. It has ended for every participant. To continue, prepare and send a new Signing." On CANCELLED elsewhere, "This Signing was cancelled." Existing gating removes link, In-Person and Cancel actions, and no Complete controls appear.
- QA (two browser contexts, no reload): Decline showed in 9.7 to 11.5 s, Complete 5.4 to 5.9 s after the server reached COMPLETE, and a hidden second tab caught up to Cancelled 0.8 s after becoming visible.

**Validation.**
- Unit and validation suites:
  - focused `ceremony-regression.test.ts`: 15 tests, part of the ceremony suite (123/123);
  - draft-prep: 211/211;
  - unit suites: 52/54, with the known Stage 1/2 `ERR_MODULE_NOT_FOUND` unchanged;
  - all 9 dev validators passed.
- Browser QA: the ceremony QA passed all 70 checks, and the Prepare Documents and link-ops QAs passed.
- tsc, changed-path ESLint, `git diff --check` and `build:validate` all clean.
- `npm audit --omit=dev`: 3 high (unchanged). Full audit: 12, 10 high and 2 moderate (unchanged).
- "The destination stream closed early": 0 occurrences this run, against once per run at the in-person handoff before. It's intermittent and unrelated to this tranche.
- security.md is unchanged, because no new finding appeared: the watcher reuses the authorized read, and the responsive and mark work is UI only.

**Backlog (unchanged, explicit):**
- Archive Signing.
- Cancellation emails.
- Signing Placement Templates.
- The copy-recipient Complete message.
- An explanation of pending or failed work.
- Manager View/Download of completed documents (pre-production blocker).
- The dependency-advisory PR from `main`.
- Legal disclosure.
- The optional non-identity amendment UI.
- DAST R11.
- Gate A.

### Ceremony UX tranche (2026-10-11; PR #46)

**Status:** Implemented and browser-QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `9d54d9b`). Development only. There is no schema change or migration, and production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and PR #46 is not merged. The manager Draft / Prepare Documents workflow is unchanged. See the five 2026-10-11 ceremony decisions and the dated supersession notes on the 2026-09-17 initials decisions.

**Signature and initials.**
- Before: the participant clicked an "Adopt signature" button for the read-only name, then edited a suggested-initials text box and clicked "Adopt initials". The server accepted any reasonable initials.
- Now: after "I am …" and consent, one card, "Your signature and initials", shows both marks read-only. A single **Start signing** button records them. The text reads "These cannot be changed here. If your name is wrong, leave for now and contact your agent before signing." The UI no longer says "adopt".
- The Signature is the canonized Signing name (or the representative capacity wording). The initials are derived deterministically from that name, and the server accepts only that exact value. The browser sends no mark text: the old text-accepting action is removed, and Start signing reads both texts from the server ceremony context. It is idempotent and never re-records a locked mark.
- Evidence: affirmation and consent are recorded separately as before. `SIGNATURE_ADOPTED` / `INITIALS_ADOPTED` events record the participant actor, timestamp, Signing and package revision, plus a new `textSource`. Session ids stay out of event details, as the event-chain sanitizer always required. There is no identity-assurance claim.
- The old editable-initials decisions (2026-09-17) are superseded in part, with dated notes. No legal or evidence reason for an edit step was found.

**E-sign consent on the server (security finding, fixed).** Recording a mark, accepting or replacing a placement, and Finish all now require accepted consent (CONSENT_REQUIRED). Before, only the UI gated them. Proven by the validator, browser QA and a source test. Recorded locally in security.md R32.

**Viewer.**
- Before: the ceremony sat in a `max-w-6xl` page column with a field list beside it, and the whole page scrolled.
- Now: a full-height workspace (`h-dvh`). One compact header holds the title, "Signing as …", required-field progress, Finish Signing and Leave for now. Below it, one toolbar holds the documents (with counts), "Document i of n · N pages", zoom out / in with the percentage, and Fit Width / Fit Page. Under that is an independently scrolling PDF area, with Your fields docked at 20rem from 1024px and behind a "Your fields" button below that.
- Fit Width is the default. It reuses the react-pdf / Prepare zoom helpers and keeps the overlays aligned.
- Measured: 1440×900 gives a 1120×769 workspace with the page 1080px wide. 1024×768 gives 704×637. 820×1180 gives 820×1049. 390×844 gives 390×617. No page-level horizontal scroll at any size.

**Guidance and auto-advance.**
- Start signing, and any return to the ceremony, scrolls to and focuses the first incomplete **required** field, highlights it, and shows a small dismissible "Click here to sign" / "Click here to initial" hint. The hint sits above the field, or below it near the top edge. It has no timer and never applies anything.
- After the server accepts a mark, focus moves to the next required field, across pages or documents, or to Finish Signing when none remain. A failed save leaves the field open, shows "… was not saved" with **Try again**, and doesn't advance.
- Review stays free: scrolling, zooming, switching documents and optional fields are never blocked.

**Your fields.**
- Each row shows type ("· optional" if optional), Completed or Remaining, document · Page N, and "i of n on page" when a page has more than one of that type. A dated Signature also shows "Dated …". No ids.
- A row click switches document, scrolls, highlights and focuses the field, and adds the hint if the field is remaining. Completed rows have Replace and Remove, and both keep focus on the field.
- The header counts what's left: "One required field still needs you." / "All required fields are complete."

**Finish, Leave for now, Decline.**
- Ready banner: "All required fields are complete. Click Finish Signing when you are done reviewing." Finish Signing becomes the primary button only then.
- Finish confirmation: "You are finishing your part of this Signing." / "After you finish, you cannot change your signature, initials, or any of your fields." / "The Signing may still be waiting for other participants or final processing." The buttons are "Yes, finish signing" and "Keep reviewing".
- Done page: "You have finished signing." / "You may now close this browser." It promises no email and makes no claim about others.
- **Leave for now** (Exit; unchanged semantics). It ends the session (ENDED, PARTICIPANT_EXIT) and records no decline or event. It keeps marks and placements, and the link works again. The landing page says "You left signing for now … You have not declined." Returning asks "I am …" again, doesn't re-prompt consent or Start signing, and guides to the remaining field.
- **Decline to sign.** It sits in the Your fields panel, away from Leave for now. A destructive confirmation says declining refuses to sign, ends the Signing for everyone, notifies the agent and cannot be undone, and points to Leave for now for a break. "Keep signing" has initial focus. The confirm button is "Yes, decline to sign" and the reason is optional. It records DECLINED with the reason and a PARTICIPANT_DECLINED event, and the link is refused afterward. The manager page shows DECLINED (never Cancelled) with no completed-package operations.

**Verification (2026-10-11, development).**
- Committed ceremony browser QA: 65 functional checks pass. These cover:
  - Start signing preview, no editable controls, and server rejection of a wrong signature or initials;
  - the pre-consent server probe;
  - first-field hint and focus, Fit Width / zoom / Fit Page, and the failed-save retry;
  - auto-advance within a page and across documents, and focus moving to Finish;
  - Your fields navigation, including repeated Initials on one page ("1 of 2" / "2 of 2 on page");
  - Replace / Remove focus, the four viewports, the Finish confirmation (cancelled once) and the done page;
  - Leave for now and resume (no decline, marks kept, re-affirmation, resumes at the remaining addendum Initials);
  - Decline (cancelled once, then confirmed; DECLINED; link refused; manager not Cancelled);
  - plus all prior isolation, document-route, finalization, completed-package, link and in-person checks.
- The QA noise guard still fails on the baseline dev-server line "Error: The destination stream closed early.". A new marker shows it is logged during the in-person handoff navigation into `/sign/continue`, the same step and line as the `e883dc2` A/B run in the toolbar tranche. It is a harmless aborted dev stream, not caused by this tranche.
- One run also logged "Error: aborted" when the QA reloaded the manager page while the post-Send refresh was still in flight (Signing D). That was a harness race, fixed by waiting for the manager page's requests to settle.
- Prepare Documents and link-ops browser QA pass.
- Tests: `test:native-signing-ceremony` 108/108, including the new `ceremony-ux.test.ts` and client-boundary. Draft-prep 211/211, including manager-correctness. Unit suites 52/54, with Stage 1/2 keeping the baseline `feature-gate.test.ts` import error.
- All dev validators pass: ceremony (new pre-consent server checks, exact derived initials, idempotent Start signing, `textSource`), Stage 3, Stage 4, Stage 6, TC authority, completion-delivery, recovery-access and draft-prep. Production-readiness `--target=dev` reports migration inventory 27. tsc, changed-path ESLint, `git diff --check` and `build:validate` pass.
- `npm audit --omit=dev`: 3 high (next, sharp, source-map-js). Full audit: 12 (10 high, 2 moderate). Unchanged and recorded only.

**Backlog, unchanged and explicit:**
- Archive Signing
- cancellation emails
- Signing Placement Templates
- the copy-recipient Complete message
- an explanation of pending/failed work
- manager View/Download of completed documents
- the dependency-advisory PR from `main`
- legal disclosure copy
- the optional non-identity amendment UI
- DAST R11
- Gate A

**Remaining before merge.** Lee's manual QA of this tranche and the earlier ones.

### Toolbar tranche (2026-10-10; PR #46)

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `e883dc2`). Development only. There is no schema change or migration, and production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and PR #46 is not merged. See the three 2026-10-10 toolbar-tranche decisions.

**"[object Object]" in the auto-add notice.**
- Cause: the polish tranche changed the notice payload from name strings to `{ participantId, fullName }` entries. A browser still running the earlier compiled panel, a stale development bundle that joined the entries directly, rendered each object as "[object Object]". The committed source already used `fullName`.
- Fix: one client-safe formatter, `formatAutoAddNotice`, builds the text from an entry's `fullName` or a bare name and drops anything else, so an object can never be stringified. The text reads "Added from the source Packet: Jane Smith." or "…: Eve Echo and Finn Foxtrot." The one-time acknowledgement is unchanged.
- If Lee still sees it, hard-reload the tab or restart `next dev` so the browser drops the old bundle.

**Placement toolbar and one-shot tools.**
- Five labelled toggle buttons replace the Field type dropdown: Signature, Initials, Date, Printed Name, Checkmark (`role="toolbar"`, `aria-pressed`, Tab/Enter/Space, visible focus).
- No tool is armed by default, and choosing a participant arms nothing. Clicking a tool clears the field selection and arms it, and the ghost appears. One page click places, then the tool disarms and the ghost goes. Clicking the active tool again disarms it.
- All five tools are one-shot. Nothing relied on repeated placement, so the behavior is consistent; Copy/Paste still repeats placements.
- Signature, Initials, Date and Printed Name are disabled until a participant is chosen, with an accessible name saying why. Checkmark stays available.
- The armed tool is cancelled by a placement, Esc (before clearing a selection or closing), selecting a field (page or list), changing participant, document or tool, starting paste, or Close. A Date click with no eligible source places nothing and stays armed.

**Link to removed; linked-source highlight.**
- Removed: the Link to dropdown, the click-a-candidate override, the selected Date's relink select, and Date participant reassignment (it silently relinked).
- Each Date still stores one explicit link, chosen at placement as the nearest same-participant Signature or Initials on the same document and page, and sent as AUTO_NEAREST. Server validation is unchanged.
- Selecting a single Date gives its source a dashed amber outline and a "Linked" tag. The source is not selected and never moves or deletes with the Date. The cue is distinct from the selection ring (solid sky) and the armed Date's candidate and target rings (solid amber).
- Reassociation is delete-and-replace.

**Verification (2026-10-10, development).**
- Throwaway browser QA, 73/74. The one failure is the known dev-only Next.js "runtime data during prerendering" console message on `/packets/[id]`, a route this tranche doesn't touch.
  - Notice steps 1–13: exact name text, no "[object Object]", one-time across reload, link navigation and Back/Forward; a discarded render doesn't acknowledge; a later notice names only the new party; a removed party is omitted; two names read "Eve Echo and Finn Foxtrot".
  - Toolbar: five labelled buttons with none armed; a participant choice arms nothing; no tool means no placement; Tab reaches the tools with a visible focus ring, Enter arms and Esc cancels; Ctrl+C still copies.
  - One-shot Date: the ghost and nearest target appear, one click places one Date linked to Initials B and disarms, a second click places nothing, re-arming places the next. A page with no candidate places nothing and stays armed; Esc cancels and the workspace stays open.
  - Each tool places once and disarms. Switching tools, re-clicking, selecting a field, changing participant and Close all disarm.
  - Linked highlight with Initials A/B and a Signature: each Date outlines only its own source, which is not selected; clearing removes it; the target and linked styles differ. Dragging a Date leaves its source in place.
  - Delete-and-recreate: the new Date links to Initials B and outlines B, with no reassignment UI.
  - With no participant, only Checkmark is enabled and it places.
  - Ceremony: applying Initials B fills both Dates linked to B, and only those.
  - Readiness: Ready about 1.4 s after the final placement, Not ready about 2.7 s after removal, Ready about 1.4 s after re-adding, and Send enabled 74 ms after Close. No page errors; cleanup complete.
- Committed browser QA: Prepare Documents passes with the new toolbar, one-shot, linked-outline and delete-and-replace checks, with no console, page or dev-server errors. Link-ops passes. Ceremony passes all 56 functional checks. Its noise guard fails on one dev-server line, "Error: The destination stream closed early.", logged once per run at the in-person handoff, where the manager navigates from the Signing page into `/sign/continue`. An A/B run with this tranche's code stashed, on unmodified `e883dc2`, logs the identical line at the same step, so it predates this tranche: an aborted streaming response under the long-running dev server, not a new defect. One earlier run also lost the in-person session after identity affirmation while the validators were loading the dev database at the same time. It passed on rerun.
- Tests: `test:native-signing-draft-prep` passes 211/211, including manager-correctness. New tests cover the notice formatter, one-shot behavior, transition cleanup, the toolbar, participant gating, the linked highlight and the removed override UI. Unit suites 52/54; Stage 1/2 keep the baseline `feature-gate.test.ts` import error.
- All dev validators pass (draft-prep, which keeps every Date-link denial check, plus Stage 3, Stage 4, Stage 6, ceremony, TC authority, completion-delivery and recovery-access). Production-readiness reports migration inventory 27. tsc, changed-path ESLint, `git diff --check` and `build:validate` pass.
- `npm audit --omit=dev`: 3 high. Full lockfile: 12 (10 high, 2 moderate). Unchanged, recorded only, for the separate dependency-advisory PR from `main`.

**Remaining before merge.** Lee's manual QA of this tranche and the earlier ones. The deferred list under "Polish tranche" below is unchanged.

### Polish tranche (2026-10-10; PR #46)

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `97eb280`). Development only (`ewxsxwzezhkeawnjvigx`): migration `20261010120000_native_signing_auto_add_notice_ack.sql` is applied to dev only. Production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and PR #46 is not merged. See the three 2026-10-10 decisions.

**One-time auto-add notice.**
- Cause: the notice listed every auto-added participant still present, and nothing ever cleared it.
- New column `signing_participants.auto_add_notice_acknowledged_at`. A check constraint allows it only on rows that carry `auto_added_from_packet_at`. The server lists only unacknowledged, present participants, and reading never writes.
- The prep panel acknowledges from a client effect, which runs only after a committed render. A discarded server render can't consume it, and Strict Mode's repeated effect is idempotent. The acknowledgement action checks Draft manage authority before the elevated write and accepts 1–100 UUIDs. It updates only marked, unacknowledged rows of that Signing.
- A later auto-add produces a new notice naming only the new participants. A participant removed before display is omitted.

**Date Signed nearest-field linking.**
- With the Date tool, the selected participant's nearest Signature or Initials on the hovered page is highlighted live ("Will link to: Initials — Page 2"), and one click places the Date linked to it.
- Distance is the gap between rectangles. Ties within 0.5 pt break by centre distance, then upper, then left, then id.
- With no eligible field on the page, nothing is placed and the panel says so.
- **Link to** (or clicking a candidate) is an explicit override. It stays fixed until placed, Esc, a participant, document or type change, or choosing Automatic.
- Server: Date links must now be on the same document. AUTO_NEAREST Dates must also be on their source's page. The existing same-Signing, same-participant and Signature/Initials-source checks are unchanged. Dev had 41 Date links, none cross-document or cross-page.
- Unchanged: a Signature auto-pairs its Date and Initials don't, plus linked-Date fill, removal with source, reassignment and reload persistence.

**Send readiness root cause and fix.**
- Cause: readiness was shown only on the Signing page behind the full-screen dialog. It refreshed only after Close, through the full dashboard load. That load runs a live-source fingerprint per document (Storage download plus editor data, about 2 s each, one after another): 12–14 s for 7 documents and about 6.5 s for 3.
- Fix: when the dialog's write queue drains, the server's preparation readiness is fetched (same blocker rules, no document fingerprinting). The dialog header shows "Ready to send" or "Not ready: <first blocker>", and the Signing page adopts it immediately. A sequence guard keeps a slower full reload from overwriting it.
- Full readiness now checks documents in parallel. Send and Begin In-Person still re-run full readiness on the server. There is no polling or timer.
- Measured (development): about 1.2 s to Ready after the final placement, about 1.9 s to Not ready after removal, about 1.4 s to Ready after re-adding, and 83 ms from Close to an enabled Send.

**Verification (2026-10-10, development).**
- Throwaway browser QA, 38/38:
  - notice steps 1–13: creation shows no notice; a new party shows once and is acknowledged; reload, link navigation and Back/Forward show nothing; a discarded server render doesn't acknowledge; a later auto-add shows a new notice; a removed party is omitted; two new parties share one notice; no Signing events;
  - nearest Date with Initials A/B, a Signature and another participant's nearby Initials: pointer-follow, placement, no-candidate page, explicit override then Automatic, reload persistence; the ceremony fills only B's linked Date;
  - readiness in both directions, with timings above;
  - no page errors; cleanup complete.
- Committed browser QA:
  - Prepare Documents passes, including the notice-once check and the new Date flow;
  - ceremony and link-ops pass, with no console, page or dev-server errors.
- New `lib/signing/prepare-polish.test.ts` (in `test:native-signing-draft-prep`, 190 total). It covers:
  - nearest selection, pointer-follow, mixed and wrong-type candidate sets, deterministic ties, cross-participant and cross-page exclusion, the explicit override, and no-candidate;
  - the readiness merge in both directions;
  - source contracts for no-orphan placement, server Date-link checks, queue-drain refresh with no polling, the authoritative server action, activation re-validation, and acknowledgement only from an effect and only after authority.
- draft-prep validator, new checks:
  - acknowledgement: outsider, malformed, cross-Signing and fabricated acks are rejected or ignored; the database rejects an acknowledgement without the marker; one ack consumes the notice and changes nothing else; a Restore raises no notice; a later auto-add raises a new one; a removed participant is omitted;
  - Date links: automatic on another page, cross-document, unknown mode, orphan and Date-to-Date are rejected, and no orphan rows remain.
- Unit suites 52/54; Stage 1/2 keep the baseline `feature-gate.test.ts` import error. All dev validators pass, and production-readiness reports migration inventory 27. tsc, changed-path ESLint, `git diff --check` and `build:validate` pass.
- `npm audit --omit=dev`: 3 high (next, sharp, source-map-js). Full lockfile: 12 (10 high, 2 moderate). Unchanged, recorded only, for the separate dependency-advisory PR from `main`.

**Production rollout.** Apply `20261010120000` after `20261009140000`, in timestamp order with PR #46's other dev-only migrations (`20261008120000`, `20261009120000`, `20261009130000`, `20261009140000`).

**Remaining before merge.** Lee's manual QA of this tranche, plus the earlier tranches' QA below. Still deferred:
- Ceremony UX: fixed prepared initials / adoption simplification, the larger Fill-Form-style viewer, first-field auto-scroll and guidance, Finish and done-page wording, Your Fields navigation, and remote Exit/Decline QA.
- Signing management: Archive Signing and cancellation emails.
- Templates: Signing Placement Templates.
- Completed Signings: the copy-recipient message, the Pending/failed work explanation, and manager View/Download of completed documents.
- Security / pre-production: the dependency-advisory PR from `main`, legal disclosure, the optional non-identity amendment UI, DAST R11, and Gate A.

### Packet lifecycle cleanup (2026-10-09; PR #46)

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `8c74de2`). Development only (`ewxsxwzezhkeawnjvigx`): migration `20261009140000_packets_active_deleted_only.sql` is applied to dev only. Production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and PR #46 is not merged. See decision "Packets use ACTIVE and DELETED only".

**Audit.** INACTIVE had no current business workflow, so there was nothing to stop for.
- Origin: `packets_status_check` came from the initial schema's generic ACTIVE / INACTIVE / DELETED template.
- The only writer was the Packet edit form's Status select (Active / Inactive), from the initial commit. `updatePacket` passed the browser's status straight through under RLS. Packet creation relies on the ACTIVE default; no other code path wrote INACTIVE.
- Readers disagreed. `formatPacketStatus` labelled it, and soft delete and Fill Form resolution handled only ACTIVE. Before `8c74de2` the list hid INACTIVE while the selector and Create Signing accepted it. `8c74de2` listed it with an Inactive badge.
- Other entities keep their own INACTIVE (Forms, profiles, organizations, memberships and others). None were touched.

**Packet #12 root cause.** Owner `lee@leeharbaugh.com` set it INACTIVE through the edit-form Status select at 2026-07-15 02:49 UTC (the evening of 2026-07-14, Central). That matches testing of the reworked edit form. There is no audit event (the audit log starts 2026-07-29), and no other Packet changed within 20 minutes. It was the only INACTIVE Packet in dev (before: ACTIVE 50, INACTIVE 1, DELETED 481). It had six ACTIVE Draft forms, two ACTIVE contacts and one Draft Signing, so it was classified ACTIVE. After the migration: ACTIVE 51, DELETED 481. Ownership and all other columns are unchanged; only `update_date` moved.

**Changes.**
- Migration `20261009140000`: INACTIVE becomes ACTIVE, then the constraint allows only `ACTIVE` and `DELETED`.
- `PacketStatus = "ACTIVE" | "DELETED"` (`Packet.status` was `string`). `updatePacket` takes no status, and the edit form's Status select is removed.
- List: ACTIVE normally; Show deleted shows ACTIVE + DELETED; the Inactive badge is removed (the `8c74de2` list change was reverted).
- Eligibility: ACTIVE is eligible. DELETED is disabled with "This Packet is deleted. Restore it to create a Signing." The selector queries ACTIVE only. The owner and brokerage rules and multiple Signings per Packet are unchanged.
- #21 still shows the control disabled with "Only the Packet's owner can create a Signing from it."

**Verification (2026-10-09, development).**
- Browser QA (throwaway script) on the real Packets, 18/18 functional checks:
  - #12: ACTIVE, listed, no Inactive anywhere, Create Signing enabled, no edit-form Status control.
  - #21: disabled with the owner reason.
  - A disposable Packet: starts ACTIVE; delete moves it to DELETED; hidden normally; listed as Deleted under Show deleted; Create disabled with the deleted reason; Restore moves it back to ACTIVE; Create enabled again; listed normally. The Packet was then removed.
  - The selector-in-browser check was skipped because the owner has no unbound Draft; the validator covers it.
  - Console: existing dev-only Next.js "runtime data outside `<Suspense>`" diagnostics on `/packets` routes. Those routes are unchanged from `main`; these are not from this tranche.
- New `test:packet-lifecycle` (8): the type excludes INACTIVE; create sites write no status; delete, restore and edit writes; no INACTIVE in Packet UI and eligibility code; the migration normalizes before constraining and touches only `packets.status`.
- `manager-correctness.test.ts`: only ACTIVE is a source; INACTIVE, empty and unknown statuses are rejected; the selector queries ACTIVE.
- draft-prep validator 76. New checks:
  - the database rejects INACTIVE on update and insert (service role) and INACTIVE or an arbitrary status from the owner's signed-in browser client;
  - another User's browser client cannot delete or restore the owner's Packet (0 rows), and ownership is unchanged;
  - Deleted is denied for Create and binding;
  - the selector offers ACTIVE only, and all of it is in the normal list;
  - a restored Packet is selectable and can start a Signing again.

**Production rollout.** Apply `20261009140000` after PR #46's earlier dev-only migrations (`20261008120000`, `20261009120000`, `20261009130000`), in timestamp order. First inspect production's INACTIVE Packets one by one; the default is ACTIVE.

**Remaining before merge.** Lee's manual QA of this cleanup, then the correctness-tranche QA below (with "Create from an Inactive Packet" no longer applicable).

### Correctness tranche (2026-10-09; PR #46)

**Superseded in part:** the Inactive list and selector behavior below was replaced by the Packet lifecycle cleanup above.

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `f559d5e`). Development only (`ewxsxwzezhkeawnjvigx`): migration `20261009130000_native_signing_draft_auto_add_marker.sql` is applied to dev only. Production Supabase, Vercel, env, email and Cron are untouched. Native Signing is off in production, Gate A is paused, and PR #46 is not merged.

**Root causes and fixes.**

- **Packet #21 had no Create Signing control.** The Packet page hid the button client-side unless `owner_user_id === currentUserId`. #21 is owned by `leeharbaugh@yahoo.com`; `lee@leeharbaugh.com` sees it as an administrator. The existing rule correctly denies a non-owner, but the page hid the control with no explanation.
  - Fix: one helper, `lib/signing/packet-signing-eligibility.ts`, returns `{eligible, reasonCode, message}`. The Packet page now shows the button disabled with "Create Signing unavailable: Only the Packet's owner can create a Signing from it."
  - No new criteria were invented: not Deleted, owner only, originating brokerage required, and multiple Signings per Packet still allowed.
- **Packet #12 was selectable but not listed.** #12 is Inactive. The Packets list queried `status = ACTIVE` (or Active + Deleted with Show deleted), while the selector excluded only Deleted.
  - Fix: the list shows Active and Inactive, with an Inactive badge, and only Deleted waits for Show deleted. The selector and every server path use the same helper.
  - Soft-delete behavior. Before: list Active only; Show deleted added Deleted; Inactive never listed. After: list Active + Inactive; Show deleted adds Deleted; the selector offers Active + Inactive; Deleted is rejected for Create and binding.
- **The Draft was stale on open.** At `f559d5e`, the Signing page rendered an empty shell and loaded in a client `useEffect`. Server actions run one at a time, so the load queued behind the prep panel's mount actions. `cacheComponents` also keeps a visited route mounted, so coming back did not reload. New participants and Contact name/email changes appeared only after a manual reload.
  - Fix: the page and the Signings list render from server data. The page runs authorize, then (if Draft) auto-add, then identity sync, then load, all before rendering. A push navigation adopts the new payload, and Back/Forward refreshes once (`useHistoryRestoreRefresh`: `traverse` event plus unchanged `bfcacheId`). There are no timers, polling or reloads.
  - A render can run more than once (in development an extra render may be discarded), so the "Added from the source Packet" notice was lost whenever another render did the add. Auto-add now sets `signing_participants.auto_added_from_packet_at` in the same transaction as the insert, and the notice lists marked participants still present. This supersedes the per-Signing client accumulation noted in the Draft polish tranche.
- **Signing rename.** Operational metadata, allowed in every lifecycle state:
  - Authority is existing manage authority only. Once finished, that means an eligible brokerage admin, active primary or co-agent, or active TC. No Global Admin bypass, and authorization runs before the write.
  - Only `signings.title` changes. One BUSINESS `SIGNING_TITLE_UPDATED` event records the actor, old and new name, lifecycle state and timestamp, with no links or tokens.
  - UI: an inline **Rename** form in the dashboard header (prefilled, trimmed, required, 200 characters max, Save / Cancel, no navigation). The participant ceremony has none.

**Verification (2026-10-09, development).**

- Browser QA (throwaway tranche script, 38/38) with the real Packets:
  - #21: the control is disabled with the owner reason.
  - #12: listed with an Inactive badge; Create enabled.
  - Sync timings, with the change present on the first render: new Packet participant via link about 2.2 s; Contact name and email change on direct open about 2.3 s; Back refresh about 2.4 s.
  - Rename across Draft, In Progress and Complete: the list updates immediately and persists across reload. The participant link still works after the In Progress rename, and the ceremony completes. There are three history events, carrying the actor, old/new name and timestamp, with no links.
- Committed browser QA passed: Prepare (87 checks, including the auto-add notice after reload), ceremony and link-ops. All had zero console / page / server errors.
- Dev validators passed:
  - draft-prep 75. New checks: Inactive allowed twice; Deleted, another brokerage's admin and outsiders denied; the selector is a subset of the list; Draft rename authority and events; the auto-add marker.
  - completion-delivery 32. New checks: rename In Progress and Complete with an evidence snapshot unchanged; blank and 201-character names rejected.
  - Also: stage1 57, stage2 22, stage3 24, stage4 56, tc-authority 27, ceremony 42, stage6 14, recovery-access 22, production-readiness `--target=dev` (inventory 26).
- Suites 51/53 (draft-prep 161 including the new `manager-correctness.test.ts`, production-readiness 56).
  - Stage 1 / Stage 2 fail under `npm run` on a pre-existing `feature-gate.test.ts` ERR_MODULE_NOT_FOUND (`lib/supabase/project-guard`), reproduced on an untouched `f559d5e` worktree.
  - tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean. Full-tree ESLint has 5 errors and 10 warnings, all in untouched files.
- **Dependency advisories (unchanged, not remediated in this tranche):** `npm audit --omit=dev` 3 high (`next`, `sharp`, `source-map-js`); full audit 12 (10 high, 2 moderate).
- **Dev data hygiene:** the completion-delivery validator cleanup was fixed (FK order). It had been leaking fixtures, and about 90 pre-existing "CompDel" Signings (stamps 1789852865515 to 1791515514425) remain in dev for a separate cleanup. All fixtures from this tranche were removed.
- **Flake noted:** one uninstrumented first Back-navigation run failed once and did not reproduce in three instrumented runs.

**Backlog.** **NEXT, after Lee approves this tranche:** the separate dependency-advisory investigation/remediation PR from current `main`, not another Signing feature tranche. Then the earlier backlog: cancellation emails, ceremony UX, Archive Signing, Placement Templates, findings 4 / 7 / 8 / 9, DAST R11 and Gate A.

**Remaining before merge.** Lee's manual QA covering:
- #21 shows the disabled reason, and #12 is listed;
- Create from an Inactive Packet;
- open a Draft after adding a Packet party or editing a Contact;
- Back navigation;
- rename in Draft, In Progress and Complete, with the history check.

### Draft polish tranche (2026-10-08; PR #46)

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `ef43894`). Addresses Lee's QA of the Draft-preparation tranche. Development only (`ewxsxwzezhkeawnjvigx`): migration `20261009120000_native_signing_draft_identity_sync.sql` applied to dev only. Production Supabase, Vercel, env, email and Cron are untouched; Native Signing is off in production; Gate A is paused; PR #46 is not merged.

- **Packet auto-add.** While Draft (no package revision) with an owned source Packet, eligible Packet parties not yet linked are added when the dashboard loads. There is no popup or click, matching is by Contact id only, and ad hoc / agent / broker participants are preserved with no duplicates. Authority is checked before elevation, and nothing syncs after activation. A notice names who was added. The **Add from Packet** button and notice are gone.
- **Removal suppression.** Removing a Contact-linked participant records a Signing-scoped suppression (`signing_draft_packet_participant_suppressions`: Draft-only trigger, forced RLS with deny policies, no client grants). Auto-add skips that Contact until **Restore**, which re-adds them once. The Contact and Packet are untouched. Switching Packets clears the suppressions. The same Packet on another Signing imports normally.
- **Live identity while Draft.** Contact-linked rows follow the Contact (only the sender's, the creator's or the Packet owner's Contacts). **Include me** follows the agent profile and auth email, and **Include broker** follows the organization's active brokerage profile. Sync runs on the dashboard, Prepare Documents and activation loads. Rows show "From Contact" / "From your profile" / "From brokerage profile" / "Entered here".
- **No overrides for linked rows.** The server rejects linked name/email edits, and a linked add ignores browser identity and refuses a duplicate Contact. Ad hoc rows have **Edit details** (name / email). Role stays editable.
- **Activation canonizes identity.** Send / Begin In-Person syncs, freezes the identity into the revision and re-checks the live row against it (mismatch rolls back). The trigger `signing_participants_freeze_identity` rejects any later name or email change. Printed Name and labels show the current name in Draft and are baked at activation.
- **Post-activation correction = Cancel + new Signing.** The In Progress dashboard shows a "Participant details are locked…" note and a **Cancel Signing** button (confirmation, "Keep Signing"). After cancelling it says "Signing cancelled. Create a new Signing to send corrected documents." The old pre-first-mark identity correction path no longer exists for name/email.
- **Date Signed click-to-link.** Root cause: with the Date tool, clicking a Signature/Initials only selected it, and the Date was placed unlinked or on a guessed source. Now the click arms "Linked to: Initials — Page 1", an amber Date ghost follows the pointer, and the next page click places the linked Date. Esc, a type / participant / document change cancels; another participant's field fails visibly; the Link to select converges on the same state.
- **Copy enters paste mode.** Root cause: Copy only filled the clipboard, so a second Paste step was needed. Copy now arms paste mode at once. The ghost follows the pointer across scrolls without placing or cancelling. One click places the copy once; the clipboard remains for Paste / Ctrl+V; Esc cancels.
- **Left-edge anchor.** A new field's left edge sits at the click x and its vertical centre at the click y. It is clamped by sliding, never shrinking. Checkmark stays centred on its box; paste keeps its centre anchor. This is zoom-independent.

**Verification (2026-10-08, development).**

- Browser QA `scripts/qa-signing-prepare-browser.ts` passed with zero console / page / hydration / server errors. Covered: auto-add on reload (no click, no popup, no duplicate on a second reload); remove → not re-added, Contact untouched → Restore once; identity labels, with no edit UI on linked rows and an ad hoc email edit; agent profile and broker profile changes flowing; left-edge anchor (Signature, Initials, Date, Printed Name, the printed lines) at fit and at 125% zoom; right-edge clamp at full width; Copy entering paste mode; Esc keeping the clipboard; Ctrl+V and Paste re-entering; the ghost moving to page 2 on wheel scroll without placing; one click = one group; linked pairs kept; Lee's exact Date flow (Date Signed → click Initials → "Linked to: Initials — Page 1" → ghost follows → click places a linked Date at the click); Esc / ineligible source / participant change / type change / Link to select; Contact rename + email flowing to the participant, the Printed Name and the Signature preview label.
- Ceremony browser QA passed, including the new Signing D: a Contact rename flows while Draft; after Send the locked note shows, there is no edit UI, and a Contact change does not reach the participant; Cancel Signing (Keep Signing keeps it, confirm → CANCELLED). Zero noise. Link-ops browser QA passed.
- Dev validators passed: draft-prep (auto-add, outsider rejection, suppression and Restore authorization, browser-key insert rejected, Contact / profile / broker sync, override rejection, cancelled-Signing writes rejected by action and database), completion-delivery (Contact-linked Printed Name baked as renamed, then frozen against Contact edits, direct DB updates and the action), stage1, stage2, stage3 (suppressions table browser-denied), stage4, stage6, ceremony, tc-authority, recovery-access, production-readiness `--target=dev` (inventory 25).
- Suites: draft-prep 138, ceremony 87 (includes client-boundary), stage3 11, stage4 50, stage6 30, tc-authority 31, completion-delivery 12, recovery-access 7, production-readiness 56. Stage 1 / 2 pass under tsx (24/24); the plain-node runner still hits the known extensionless-import issue. tsc, changed-path ESLint, `git diff --check` and `build:validate` are clean.
- **Dependency advisories (unchanged, not remediated):** `npm audit --omit=dev` 3 high (`next` 16.0.0–16.3.7, `sharp` <0.35.5, `source-map-js` ≤1.2.1); full audit 12 (10 high, 2 moderate, adds `postcss-selector-parser` / `postcss-nested`). For the separate dependency PR.
- Fixed during QA: in development, React Strict Mode runs the dashboard's first load twice, so the load that auto-added a party could be discarded and the notice lost. The notice now accumulates per Signing (and lists only participants still present).

**Known gaps / backlog.**

- **Cancellation:** participants are not emailed when a Signing is cancelled from the dashboard.
- **Ceremony UX:** fixed prepared initials / adoption simplification, a larger Fill-Form-style viewer, first-field auto-scroll and guidance, Finish and done-page wording, Your Fields Remove / Replace navigation, and Lee's manual QA of remote Exit / Decline.
- **Signing list:** Archive Signing.
- **Templates:** Signing Placement Templates.
- **Completed Signing:** the copy-recipient message (finding 7), the pending/failed work explanation (finding 8), and manager View / Download (finding 9).
- **Pre-production:** legal disclosure text (finding 4), dependency advisories, a broader pre-first-mark amendment manager UI if still wanted for non-identity changes, DAST R11, and Gate A.

**Remaining before merge.** Lee's manual QA of this tranche: auto-add / remove / Restore; a Contact rename while Draft; Include me / broker; the Date click flow; Copy → click; anchors; Send, then a Contact edit (it must not change), then Cancel Signing.

### Draft-preparation tranche (2026-10-08; PR #46)

**Status:** Implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `2f8d3f2`). Closes Lee's QA findings 1, 2 and 3 (backlog table below). Development only (`ewxsxwzezhkeawnjvigx`): migration `20261008120000_native_signing_draft_prep_roles_prepared_content.sql` applied to dev only; production Supabase, Vercel, env, email and Cron untouched; Native Signing off in production; Gate A paused; PR #46 not merged.

- **Add from Packet (finding 1).** While Draft, parties added to the source Packet later show a notice ("The source Packet has N new participant(s)") and are added only with **Add from Packet**. Additive, matched by linked Contact; never deletes, merges or overwrites participants (manual names, roles, capacity and wording kept); only the actor's own contacts; idempotent; nothing syncs after activation.
- **Quick Fields removed (finding 2).** No more fixed-coordinate **Add default fields**; placement is visual only.
- **Participant roles.** `role_code` Buyer / Seller / Tenant / Landlord / Agent / Broker / Other plus the optional label; required when adding, editable in Draft, Packet roles mapped (unmapped → Other), frozen at activation into `frozen_role_code`. Option labels read "Name — Role · label". Role is never identity proof or authority.
- **Include me / Include broker.** Real participants (Agent / Broker) from the server session profile or the organization's active brokerage profile; deduped by unique indexes; broker option hidden without a broker name + email; never another organization's broker; no inferred authority.
- **Initials-linked Date Signed.** A deliberately added Date Signed may link to a same-participant Initials (Signature still auto-pairs, Initials never do). Remove / reassign / type-change rules follow the source; the ceremony applies the date with the Initials (sender-local), removal takes it out of effect, reapply gives a fresh date. Database triggers enforce the link in Draft and revision fields.
- **Click-anchored paste.** Paste (button or Ctrl/⌘+V) enters a paste mode with a ghost preview; the click anchors the group (geometry kept, clamped to the page). Esc, a tool change or a participant change cancels; a rejected paste stays in the mode; no extra field is created.
- **Printed Name and Checkmark (finding 3).** Manager-prepared content in `signing_draft_prepared_content` (forced RLS, deny policies, Draft-only trigger), baked into the prepared document version at activation; the final PDF derives from it. Never fields, adopted marks, placements or progress.
- **Readiness.** New blockers: `DATE_SIGNED_NOT_LINKED`, `DATE_SIGNED_PARTICIPANT_MISMATCH` (Signature or Initials source), `PREPARED_CONTENT_DOCUMENT_NOT_INCLUDED`, `PREPARED_CONTENT_PARTICIPANT_UNKNOWN`. Prepared content adds no requirement; every participant still needs a Signature or Initials.
- **Security fix found during the tranche.** Manual participant add accepted a browser-supplied `linkedUserId`; it is now ignored and the link is server-derived only (details in local `security.md`).

**Verification (2026-10-08, development).**

- Browser QA `scripts/qa-signing-prepare-browser.ts` passed: Quick Fields absent; role required; Packet roles; Add from Packet adds only the new party; Include me / Include broker dedupe and disable; role edit persists; paste mode (Esc / button / tool change cancel, Ctrl+V ghosts, click pastes exactly the group, orphan Date rejected); single Initials paste centred on the click; Date linked to Initials; Printed Name follows a rename until activation; Checkmark has no participant; zero console / page / server errors.
- Browser QA `scripts/qa-signing-ceremony-browser.ts` passed (second run): new checks for the Initials-linked Date (apply, remove, reapply) and for Printed Name + Checkmark inside their boxes in the prepared and completed contract with no extra actionable fields; all prior ceremony, finalization, completed-package, link and in-person checks; zero noise. The first run hit one dev-server "The destination stream closed early" line (a client aborting a streamed response mid-navigation, no stack, not reproduced).
- Link-ops browser QA passed.
- Dev validators passed: stage1, stage2, stage3, stage4, ceremony, tc-authority, stage6, completion-delivery (new Draft-prep section: Initials + linked Date + Printed Name + Checkmark through Send, ceremony and final PDF; post-activation prepared write rejected by the action and the database), recovery-access, draft-prep (new: roles, refresh, quick-add, Date→Initials, prepared-content authorization), production-readiness `--target=dev` (inventory 24).
- Validator fixes: the draft-prep and ceremony cleanups now delete `signing_event_chain_state` / `signing_operator_associations` / prepared content (an FK on the event-chain state leaked Signings before); stage3's corrupted-version check now tampers an unchanged document (it was order-dependent: the contract changes in Revision 3, so its old version is correctly not a reuse candidate).
- Suites: draft-prep 106, ceremony 87, stage3 11, stage4 50, tc-authority 31, stage6 30, completion-delivery 12, recovery-access 7, production-readiness 56; stage1 16/16 and stage2 34/34 under tsx (the plain-node runner still hits the known extensionless-import issue). tsc, changed-path ESLint (37 files), `git diff --check`, `build:validate` clean. No leftover QA data.
- **Dependency advisories (upstream, lockfile unchanged):** `npm audit --omit=dev` now 3 high (adds `sharp` / librsvg CVE-2026-96889 to `source-map-js`); full audit 12 (10 high, 2 moderate). Still for the separate dependency PR.

**Follow-ups / backlog (not implemented here).** Ceremony adoption simplification; larger ceremony viewer; auto-scroll; Finish wording; Your Fields navigation; Placement Templates; copy-recipient message (finding 7); pending/failed work explanation (finding 8); manager completed-document View / Download (finding 9, pre-production blocker); production legal / disclosure text (finding 4); dependency remediation PR; Gate A; DAST R11. New: the Add from Packet notice re-offers a Packet participant the manager removed (explicit click still required); consider suppressing removed contacts.

**Remaining before merge.** Lee's manual QA of this tranche (Add from Packet, roles, Include me / broker, Initials + Date, paste mode, Printed Name / Checkmark through a real Send) and of the ceremony; Lee's call on finding 9 timing. Production remains untouched.

### Lee's manual QA findings and document-visible ceremony tranche (2026-10-05; PR #46)

**Status:** Findings 5 and 6 implemented and QA'd on [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) (open, unmerged; started at `46b5cbc`); ready for Lee's manual re-QA of the participant ceremony. Development only; production untouched, Native Signing off there, Gate A paused, PR #46 not merged. Remaining findings are handled one focused tranche at a time.

**QA backlog from Lee's manual QA:**

| # | Finding | Disposition |
|---|---------|-------------|
| 1 | A Draft Signing does not pick up a contact added to its source Packet after the Signing was created | Done 2026-10-08: Add from Packet (Draft-preparation tranche); now automatic with removal suppression (Draft polish tranche) |
| 2 | Quick Fields / Add default fields in Prepare Documents places fixed-coordinate fields, which is not useful production behavior | Done 2026-10-08: control removed |
| 3 | Prepare Documents cannot add an agent-prepared checkmark (e.g. Wire Fraud Warning Buyer / Seller choice beside signature lines) | Done 2026-10-08: Checkmark and Printed Name prepared content baked into the prepared version |
| 4 | Production electronic-signature consent / disclosure copy is still pending from Lee / legal review | Open: the development placeholder is acceptable only in development; production keeps failing closed on a non-production-ready disclosure |
| 5 | Typed Signature adoption looks like an empty field to fill in | This tranche: pre-populated, read-only exact Signing name; exact-match server rule unchanged |
| 6 | The participant cannot see or read the actual documents while signing | This tranche: document-visible ceremony |
| 7 | Completed Signing Copy Recipients panel says "You cannot manage copy recipients for this Signing." although adding a recipient appeared to work | Investigate later |
| 8 | Completed Signing Operations shows "Pending/failed work: 3" with no explanation | Investigate later |
| 9 | Manager has no View / Download for completed signed documents | Known pre-production blocker; separate focused PR after PR #46 |

**Tranche: document-visible ceremony + read-only typed Signature (findings 5 and 6).**

- **Document-visible ceremony.** After consent, the participant sees the actual prepared PDFs of the frozen/current package revision (`signing_document_versions` in the `versions/` namespace, never Draft snapshots, live `packet_forms`, Fill Form or manager prep state). Every document in the Signing is listed and readable, including documents with none of the participant's fields; free scrolling across all pages; zoom (Fit / 125 / 150 / 200%); "Document i of n · N pages". The participant's own Signature / Initials fields are drawn on the page at their stored PDF coordinates as "Sign here" / "Initial here" targets; clicking one (or focusing it and pressing Enter) calls the existing trusted placement action. Applied marks show in Caveat on the page; Date Signed is a non-interactive system box that fills in with the Signature. A side "Your fields" list shows remaining required fields, Applied / dated status, Show on page, Replace and Remove; "Go to next field" and auto-advance after each placement move focus to the next open field (switching documents when needed). No reading timers or forced scrolling. Other participants' fields are never sent to the browser.
- **Viewer implementation.** `components/sign/ceremony-document-viewer.tsx` (react-pdf, client-only through `next/dynamic` with `ssr: false`, `isEvalSupported: false` so pdf.js never probes eval under the `/sign` CSP); geometry, ordering, next-field and accessible-name helpers in `lib/signing/ceremony-field-view.ts`. Bytes only via the existing session-authorized route `/sign/ceremony/document/{revisionDocumentId}` (no-store, no-referrer, noindex, nosniff; bare 404 on every failure).
- **Typed Signature.** "Your signature" is pre-populated with the exact Signing name and read-only, with help text ("This is set by your Signing and cannot be edited. If it is wrong, exit and contact your agent before signing."). The participant still clicks Adopt signature; the server exact-match rule (`adopted-marks.ts`) is unchanged and still rejects any other value. Initials unchanged: suggested, editable before first use, locked after.
- **Defects found and fixed during this tranche's QA.** (1) The proxy matcher gated `/pdf.worker.min.mjs` behind workspace login, so a participant (no workspace session) could not load the pdf.js worker; the worker file is now excluded from the proxy (test added). (2) A background overview refresh could overwrite initials the participant had just edited (pre-existing race in the shell); edits are now never overwritten (test added). (3) Auto-advance focus was lost because targets are disabled while a placement is pending; focus now lands after the placement settles.
- **Route logging.** Routine document-route denials (ended / superseded / foreign session, wrong Signing, malformed id) no longer log server errors; integrity and infrastructure failures still do (`isRoutineCeremonyDocumentDenial`). Response shape unchanged.
- **Durable ceremony rules preserved.** No participant login; own fields only; server Date Signed; no contractual editing; review every document; server-authoritative marks; first mark freezes the package; Finish / Decline / Exit landings; one active session per participant; 60-minute meaningful-activity inactivity; isolation; private server-mediated bytes (0 browser requests to Supabase / Storage in browser QA).

**Verification (2026-10-05, development `ewxsxwzezhkeawnjvigx`).**

- Browser QA `scripts/qa-signing-ceremony-browser.ts` (2-page contract + 1-page addendum, two remote participants, copy recipient; Signing B Resend / Replace / Revoke / Decline; Signing C in person): all checks passed. Highlights: read-only typed Signature (typing does not change it; server rejects other participant's name, lowercase and doubled name with VALIDATION_FAILED); PDF canvases render real text; wheel scrolling page 1 ↔ 2; overlays within 0.91px of stored geometry at Fit and 125% and at phone 390px / tablet 820px (no page-level horizontal scroll); contract ↔ addendum navigation; Sign here → linked Date Signed on the page; keyboard Enter on the auto-advanced Initials target (accessible name "Initial here: Initials, page 1 of Ceremony QA Contract, required", visible focus ring); page-2 optional Initials Remove from list / reapply on page; Signature Replace / Remove / double-click re-sign (one ACCEPTED placement); reload persistence; Finish → `/sign/done?outcome=finished`; P2 sees only its own fields and none of P1's marks, auto-advances to the addendum Initials; document route 200 = prepared version sha256, 404 for no cookie / forged cookie / unknown id / non-UUID, the old cookie after Finish / Exit / Decline, sessions from replaced or revoked links, and cross-Signing ids; finalization VERIFIED with 2 completed documents (marks inside their field boxes on contract pages 1–2 and the addendum), certificate, completed package (both documents byte-identical), event chains verify; in-person Finish → Return to agent with lock intact → unlock returns to the Signing; secrets never in URLs or logs; zero console / page / hydration errors and zero new server ERROR / WARN lines.
- Link-ops browser QA passed. Ceremony validator passed (new: malformed id INVALID_INPUT, unknown id and cross-Signing CEREMONY_FORBIDDEN, superseded session SESSION_SUPERSEDED, post-Decline session SESSION_EXPIRED). Stage 4, Stage 6 and completion-delivery validators passed. Suites: ceremony 87/87 (now includes `ceremony-document-view.test.ts` and `client-boundary.test.ts`), stage3 11, stage4 50, tc-authority 31, stage6 30, completion-delivery 12, recovery-access 7, draft-prep 64, production-readiness 56; stage1 16/16 and stage2 56/56 under tsx (the npm scripts' plain-node runner still hits the known extensionless-import resolution issue). tsc, changed-path ESLint, `git diff --check`, `build:validate` clean. No leftover QA data.
- **New dependency advisories (not introduced by this tranche; lockfile unchanged since `edfc5a7`):** `npm audit --omit=dev` reports 1 high (`source-map-js` ≤1.2.1 via `postcss`, GHSA-68fv-2mgg-jv7q, build-time CSS tooling); the full lockfile audit reports 10 (8 high, 2 moderate, including `braces` and `postcss-selector-parser`). Recommend a separate lockfile-only dependency PR; not fixed here to keep the tranche scoped.

**Remaining blockers / next.** Lee's manual re-QA of the participant ceremony; production disclosure copy (finding 4); manager completed-document View / Download (finding 9, pre-production blocker); dependency advisory PR; findings 1, 2, 3, 7, 8 as later focused tranches. Gate A remains paused; production untouched.

### PR #46 merged with current main (2026-10-02; PR #46)

**Status:** [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) is open, unmerged, and no longer conflicting. `origin/main` `7733493` was merged into `feat/native-signing-manager-qa` (`3f92e48` → merge commit `8769993`, history kept, no rebase). Ready for Lee's manual re-QA. Production untouched (`dpl_E9HTxf45epr8ckKifivWCPNgpFAU`), Native Signing off there, no production Supabase / migration / email / Cron / secret change, Gate A paused.

| Item | Result |
|------|--------|
| Conflicts | `package.json`, `decisions.md`, `project_status.md` (`package-lock.json` merged cleanly) |
| `package.json` | Union of scripts (PR #46 Signing scripts and its superset `test:native-signing-production-readiness`; main's `test:packet-forms-duplicate`, `validate:duplicate-packet-forms-dev`, timestamp tests); dependencies exactly `main` (`next` `^16.3.6`). No upgrades |
| `package-lock.json` | Identical to `main`: Next 16.3.6; `brace-expansion` only 1.1.21 and 5.0.12 |
| Docs | Union of both histories; `main`-side entries carry their current merged / deployed status; no duplicate sections or decisions |
| Fixes A–D | Date Signed beside Signature, remove → reapply, Finish / Decline / Exit server redirects (`/sign/done`, Return to agent), unlock page without lock cookie: all present after the merge, guarded by `test:native-signing-ceremony` (63) |
| Dependencies | Clean `npm ci`; `npm audit --omit=dev` 0; full lockfile audit 0 |
| Unit suites | stage3 11, stage4 50, ceremony 63, TC authority 31, stage6 30, completion delivery 12, recovery access 7, draft prep 64, production readiness 56, duplicate packet forms 18, format-timestamp 6, packet timestamps 3; stage1 16 / stage2 34 / participant-link-qa + draft-multiselect 22 under `tsx` (the plain-`node` stage1 / stage2 scripts still fail on `@/` resolution, pre-existing). All 0 fail |
| Dev validators | stage4, stage6, completion delivery, ceremony, duplicate packet forms pass |
| Browser regression | Ceremony QA (remote P1 / P2 with isolation and Finish → `/sign/done?outcome=finished`, finalization to VERIFIED / COMPLETE, completed package, Decline → "You declined to sign", refused links, in-person Finish → Return to agent with lock intact → password unlock → the Signing) and link-ops QA pass; 0 console errors / warnings, 0 page errors, 0 hydration errors, 0 dev-server ERROR / WARN; no QA fixtures left on dev |
| Admin hydration (from `main`) | `qa-admin-hydration-browser.ts` passes on the merged build (local production server, `TZ=UTC`, browser Chicago). Under `next dev` only, `/admin/audit` and `/admin/users/[id]` log Next's "runtime data during prerendering" (blocking-route) dev message; those pages are identical to `main`, so this is not from the merge |
| Static | `tsc`, ESLint on the 85 changed files, `git diff --check`, `build:validate` pass |

**Manager completed-document access (pre-production blocker, not implemented here):** COMPLETED_DOCUMENT, AUDIT_CERTIFICATE and the optional COMBINED_PACKAGE live in the private `signing-artifacts` bucket (`signings/{id}/artifacts/{completed|certificate|combined}/{artifactId}.pdf`, sha256 + `verified_at` in `signing_artifacts`). The only download path is the recipient route `/sign/package/artifact/[artifactId]` behind a completed-package session (credentials issued only after Complete, access-logged). `canReadCompletedSigningArtifacts()` exists but is unused; the manager Signing page shows delivery rows but no view / download. decisions.md expects authorized agents to view / download completed artifacts through server mediation. Proposed separate PR: a manager-authenticated route (`requireSigningActor` + `canReadCompletedSigningArtifacts`, verified artifacts of the frozen revision only, sha256 readback with a clear integrity-failure label, `no-store`) plus View / Download links on the Complete manager view and tests; no bearer links, no Storage URLs, no RLS change.

**Remaining before merge:** Lee's manual re-QA (remote Finish, Decline, in-person hand-back, Date Signed / remove-reapply spot check); Lee's call on whether the access gap lands before PR #46 merges or as the next PR before production enablement.

### Packet Created/Updated timestamps in Central time (2026-10-02)

**Status:** [PR #52](https://github.com/leeharbaugh/harbaugh-forms/pull/52) (`fix/packet-timestamps-central`, `f1a9a24`, from `main` `edfc5a7`) squash-merged to `main` as `7733493` on 2026-10-02 17:39 UTC (Lee approved); merged tree identical to the PR head; not deployed. Post-merge on `main`: packet-timestamps 3/3, format-timestamp 6/6, packet / UI / admin suites, `tsc`, ESLint, diff check, `build:validate` pass; `npm audit --omit=dev` 0, full lockfile audit 0. Vercel's automatic Git build of `main` (`dpl_5327xDSo5a3YZpg5r3bDfFy4MmTg`) was not promoted; production received the fix through the hotfix lineage instead (see Production rollout below). Lee chose fixed Central time with an explicit zone label (not viewer-local). Independent of Native Signing PR #46.

**Fix:** `formatDateTime()` (`lib/types/packet.ts`) now delegates to the shared `formatTimestamp()` (`lib/format-timestamp.ts`), so date and time both come from the same instant in `America/Chicago` with `CDT`/`CST` (e.g. `10/2/2026, 7:30:00 PM CDT`, previously `10/03/2026 7:30 PM` for a Chicago viewer). Empty input still `-`; unparseable input still falls back to `formatDate()`. No component changes, so the three call sites (also present on PR #46) are untouched.

| Item | Result |
|------|--------|
| Unit tests | New `test:packet-timestamps` (3 tests: evening / next-UTC-day case, CST case, identical output under runtime `TZ` UTC / Chicago / Tokyo / Los Angeles, fallbacks); fails on the previous helper with `10/03/2026 7:30 PM`. `test:format-timestamp` now also bans `toLocale*String(` in `lib/types/packet.ts`, `components/packets`, `components/contacts` (6 tests) |
| Regression | `tsc` pass; ESLint on changed files clean; `git diff --check` clean; packet-forms-duplicate 18, packet-tenant-names 14, packet-form-lifecycle 7, form-controls 23, ui-lists 29, admin-audit 20 pass; `build:validate` pass |
| Browser QA | Production build, server `TZ=UTC`, disposable dev data (cleaned up); browsers UTC / `America/Chicago` / `Asia/Tokyo`: all three routes show identical Central text on hard load, reload, direct URL, client navigation, back/forward; 0 console errors/warnings, 0 page errors, 0 React #418; server log clean |

**Production rollout (2026-10-02, Lee approved):** fixed in production. Not deployed from `main`; Native Signing code and other `main`-only changes excluded.

| Item | Result |
|------|--------|
| Starting point | Production lineage `c25e4c3` (`hotfix/admin-hydration-prod`), deployment `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo` |
| Hotfix | `hotfix/packet-timestamps-prod` `3e5eaa3`: cherry-pick of PR #52 head `f1a9a24`, code and tests only (`lib/types/packet.ts`, `lib/types/packet-datetime.test.ts`, `lib/format-timestamp.test.ts`, `package.json`); rollout record `581a7f4` (docs only, not deployed). Branch pushed and retained |
| Validation | `npm ci` (446 packages, Next.js 16.3.6); packet-timestamps 3/3, format-timestamp 6/6, packet-forms-duplicate 18, packet-tenant-names 14, packet-form-lifecycle 7, ui-lists 29, form-controls 23, admin-audit 20; `tsc`, changed-path ESLint, `git diff --check` pass; `npm audit --omit=dev` 0; full lockfile audit 1 High (dev-only `brace-expansion`, fixed on `main` by PR #51, intentionally not in this hotfix); `build:validate` with `NATIVE_SIGNING_ENABLED=false` pass, 37 routes, no signing routes, pre-existing warnings only |
| Candidate | `vercel deploy --prod --skip-domain` from a clean detached checkout of `3e5eaa3`: `dpl_E9HTxf45epr8ckKifivWCPNgpFAU` (`harbaugh-forms-od5uyq8rp-lee-harbaugh-s-projects.vercel.app`), Next.js 16.3.6, build warning only npm install-scripts notice for `unrs-resolver` |
| Unique URL (before promotion) | Signed in as Lee (one-time link, session revoked after). Packet #12 created `2026-08-11T03:44:45Z` shows `8/10/2026, 10:44:45 PM CDT` on Packets list (and reload), Packet detail, Contact detail (`Updated` / `Created`), identical in `America/Chicago` and `Asia/Tokyo` browsers; old `08/11/2026 10:44 PM` absent. Core smoke (dashboard, Contacts, Properties, Forms, Settings, `/packets`, admin users / organizations / audit) read-only pass; Native Signing routes unavailable; 0 console errors/warnings, 0 page errors, 0 React #418, 0 5xx; runtime logs 0 error / warning / fatal / 5xx |
| Promotion | `vercel promote dpl_E9HTxf45epr8ckKifivWCPNgpFAU`; `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` both inspect to it |
| Post-verify | Same smoke on both domains: HTTPS, login, all three packet views Central with CDT, no rollover, 0 console / hydration / page errors, 0 5xx (58/58 checks each); runtime logs clean |
| Settings / data | `autoAssignCustomDomains=false` re-confirmed after promotion; production Supabase untouched; no migrations; no env var changes; Native Signing off |
| Rollback | `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo` retained (`vercel promote dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo --yes`) |

### Packet-page `formatDateTime` audit (2026-10-02; read-only)

**Status:** Hydration risk disproven. The separate, non-hydration display defect found here is fixed in PR #52 (see section above). Audited on `main` `edfc5a7`; production untouched.

**Helper:** `lib/types/packet.ts` `formatDateTime(date: string | null | undefined)`. `null` / empty returns `—`; unparseable input returns `formatDate(date)`. Otherwise it returns `formatDate(date)` (`lib/types/buyer-rep-agreement.ts`: slices the ISO string's calendar part to `MM/DD/YYYY`, i.e. the **UTC** date for Supabase `timestamptz` values such as `2026-10-03T00:30:00+00:00`) plus `toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })` (runtime locale and **runtime time zone**; no zone label). Used only by packet-facing UI.

**Call sites (all `"use client"`, all data fetched in the browser in `useEffect`, initial render is a loading state):**

| Route | Component | Text |
|-------|-----------|------|
| `/` (Packets list) | `components/packets/packets-page.tsx` | `packet.create_date` |
| `/packets/[id]` | `components/packets/packet-detail.tsx` (via `packet-detail-page.tsx`) | `packet.create_date` |
| `/contacts/[id]` | `components/contacts/contact-detail.tsx` | associated packet `Updated` / `Created` |

**Hydration result:** Safe by architecture. The timestamps never exist in the server HTML or initial RSC payload; they are computed only in the browser after hydration. Reproduction on a production build (`next start`, server `TZ=UTC`, same env as build) with a disposable dev user/contact/packet (`create_date` 00:30 UTC), browsers UTC (control), `America/Chicago`, `Asia/Tokyo`: for all three routes, server HTML contained the loading state and no packet label or timestamp; hard load, reload, direct URL, client navigation (soft, `/` → packet), and back/forward produced 0 console errors/warnings, 0 page errors, 0 React #418; server log clean. Disposable data removed.

**Display defect (not hydration):** The date half is the UTC calendar date while the time half is viewer-local, so evening timestamps in the Americas show the next day: Chicago viewer saw `10/03/2026 7:30 PM` for a packet created 2026-10-02 7:30 PM CDT (00:30 UTC). Tokyo viewer saw `10/02/2026 2:15 AM` for 2026-10-03 2:15 AM JST. Affects every packet created/updated after 7 PM CDT (6 PM CST) for Central viewers, in production today. No time-zone label. No documented display-time-zone rule exists for packet timestamps (the Central-time rule in `decisions.md` covers SSR-visible admin timestamps).

**Remediation options considered (Lee chose fixed Central; implemented in PR #52):** derive date and time from the same instant in one zone. Either viewer-local (consistent with current time-of-day behavior; still client-only, so hydration-safe) or fixed Central with a `CDT`/`CST` label via the shared `formatTimestamp()` (consistent with admin pages and Signing defaults). Small, packet-only change plus unit tests either way.

### Dev-only `brace-expansion` advisories remediated (2026-10-02)

**Status:** Lockfile-only [PR #51](https://github.com/leeharbaugh/harbaugh-forms/pull/51) (`security/brace-expansion-dev-tooling`, `13ffdbe`, from `main` `c2a490a`) squash-merged to `main` as `edfc5a7` on 2026-10-02 17:01 UTC (Lee approved); merged tree identical to the PR head. Post-merge clean `npm ci` on `main`: installed 1.1.21 / 5.0.12 only (hidden lockfile consistent), `npm audit --omit=dev` 0, full lockfile audit 0, `tsc` / source ESLint (unchanged baseline) / 10 test suites / `build:validate` pass. No production action: Vercel's automatic Git build of `main` (`dpl_24CPSQ7JsB2YZDjjPTHqJ2RsaCjL`) was not promoted; production stays on `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`. Closes the reviewed R1 exception carried since the Next.js 16.3.6 patch. Independent of Native Signing PR #46 and of any production rollout.

**Finding:** The full lockfile audit (R1, `npm audit --package-lock-only`) reported one High in `brace-expansion`, present only through ESLint tooling. Advisories (checked 2026-10-02 against the GitHub Advisory Database and the npm registry):

| Advisory | Severity | Affected (relevant lines) | Patched |
|----------|----------|---------------------------|---------|
| GHSA-qhr7-859c-m2p7 / CVE-2026-102278 - uncontrolled recursion on nested brace groups (stack exhaustion) | High (7.5) | `< 1.1.20`; `>= 4.0.0 < 5.0.11` | 1.1.20 / 5.0.11 |
| GHSA-6j4f-fj2g-mc7p / CVE-2026-102276 - uncontrolled recursion in `parseCommaParts` | High (7.5) | `< 1.1.19`; `>= 4.0.0 < 5.0.10` | 1.1.19 / 5.0.10 |
| GHSA-q2hr-2g5m-vwhr / CVE-2026-102277 - quadratic `{a},b}` rewrite (CPU DoS) | Moderate (5.3) | `< 1.1.21`; `>= 4.0.0 < 5.0.12` | 1.1.21 / 5.0.12 |

Both installed major lines were affected (1.1.18 and 5.0.9). Exploitation needs an attacker-controlled glob/brace pattern; here the pattern sources are ESLint config and CLI arguments on developer machines.

**Dependency chains (all `dev: true`):**
- `brace-expansion@1.1.18` <- `minimatch@3.1.5` (`^1.1.7`) <- `@eslint/eslintrc@3.3.5` (direct devDependency, used by `eslint.config.mjs` `FlatCompat`), `@eslint/config-array` (<- `eslint@9.39.4`), `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react` (<- `eslint-config-next@15.3.1`).
- `brace-expansion@5.0.9` <- `minimatch@10.2.5` (`^5.0.5`) <- `@typescript-eslint/typescript-estree@8.63.0` <- `@typescript-eslint/parser` / `type-utils` / `utils` <- `eslint-config-next@15.3.1`.

**Remediation:** In-range transitive refresh, `npm update brace-expansion --package-lock-only`. Both patched versions already satisfy the parents' declared ranges, so no `package.json` change, no `overrides`, and no ESLint package bump. The lockfile diff is exactly the two `brace-expansion` entries (version / resolved / integrity: 1.1.18 -> 1.1.21, 5.0.9 -> 5.0.12); npm's rewrite of the lockfile `name` to the worktree folder was reverted. The existing nested `balanced-match@4.0.4` satisfies 5.0.12's `^4.0.2`.

| Item | Result |
|------|--------|
| `npm ci` (clean `node_modules`) | Pass, 446 packages; installed 1.1.21 / 5.0.12 |
| `npm audit --omit=dev` | 0 vulnerabilities (unchanged) |
| R1 lockfile audit / installed-tree `npm audit` | Before: 1 High (`brace-expansion`). After: 0 of every severity |
| `npm ls` / `npm explain brace-expansion` | Only 1.1.21 and 5.0.12, both `dev`; `npm ls brace-expansion --omit=dev` empty |
| ESLint | Source lint (`app`, `components`, `lib`, `proxy.ts`, `next.config.ts`; 526 files, both `minimatch` paths exercised): 2 errors / 10 warnings, identical file-by-file and line-by-line to a baseline run with 1.1.18 / 5.0.9 swapped back in. Full `npm run lint` still fails on pre-existing `.next` / `_audit_tmp` pollution (out of scope). Brace globs (`**/*.{ts,tsx}`, `file{1..3}.md`) match identically through both `minimatch` versions; 5,000-deep nested braces return without stack exhaustion |
| Type check / diff check | `npx tsc --noEmit --incremental false` pass; `git diff --check` clean |
| Tests | 15 suites, 351 tests, 0 failures (format-timestamp, admin audit / orgs / user lifecycle / invite, auth confirm / bootstrap, Supabase guard, library permissions, secure publish, selective production, UI lists, form controls, form lifecycle, storage paths) |
| Build | `npm run build:validate` pass (Next 16.3.6, dev target `ewxsxwzezhkeawnjvigx`) |

**Production impact:** None. Both packages are `dev: true` in the lockfile and absent from `npm ls --omit=dev`; none of the 57 `.next/**/*.nft.json` server traces reference `brace-expansion`, `minimatch`, or `eslint`; no file under `.next/server` or `.next/static` mentions either package. `next build` (Next 16) does not run ESLint, so the packages are not executed during the Vercel build either. Production (`dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`) is unchanged and needs no redeploy for this.

### Admin pages React #418 hydration fix (2026-10-02)

**Status:** Live in production since 2026-10-02 (Lee approved) via `hotfix/admin-hydration-prod` (`c25e4c3` = `2a92d82` + the fix), deployment `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`. PR #50 (`fix/admin-hydration-errors` from `main` `9f00a80`, head `90ad65f`) squash-merged to `main` as `c2a490a` on 2026-10-02 16:42 UTC (Lee approved); merged tree identical to the PR head. The merge involved no production action: Vercel's automatic Git build of `main` (`dpl_GiZXineDEwVnoxrJH4KGYnD69pdF`) was not promoted, and production stays on `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo` with automatic domain assignment off. Independent of Native Signing PR #46.

**Symptom:** Production showed minified React error #418 (hydration mismatch) on hard load / refresh of `/admin/users` (2×), `/admin/organizations` (1×), and `/admin/audit` (1×), identically on Next 16.3.5 and 16.3.6. Client-side navigation between admin pages was clean; non-admin pages were clean. React recovered by client-rendering the affected boundary, so users saw browser-local times.

**Root cause (shared):** The `"use client"` admin components (`admin-users-page`, `admin-organizations-page`, `admin-audit-page`, and the nearby `admin-user-detail-page`) formatted timestamps with bare `new Date(value).toLocaleString()`. That uses the runtime's locale and time zone: the Vercel server renders in UTC, the browser in the agent's zone (America/Chicago), so the SSR text differed from the initial client render. It never reproduced in local dev because server and browser shared a time zone.

**Reproduction (unchanged `main`, production build, disposable dev admin):** `next start` with `TZ=UTC` + Playwright browser `America/Chicago` → `#418` (`args[]=text`) on hard load and reload of all three routes and direct `/admin`; client nav and back/forward clean. Control with server and browser both in `America/Chicago` → no text mismatch. `next dev` with matching zones → no hydration error (only the known dev-only "runtime data outside `<Suspense>`" diagnostic on `/admin/audit`). `next-themes` is not involved.

**Local-only artifact (not a production cause):** a build made with `NATIVE_SIGNING_ENABLED=false` but served with the dev `.env.local` value `true` adds an `#418` (`args[]=HTML`) on every page: `SigningsNavLink` reads the flag during prerender of the static nav shell, so the request-time render disagrees with the baked shell. Production builds and serves with the same env. Local production-mode QA must run `next start` with the same `NATIVE_SIGNING_ENABLED` value used for the build. Not changed (Native Signing scope).

**Fix:** New shared deterministic formatter `lib/format-timestamp.ts` (`formatTimestamp`): fixed `America/Chicago` zone with an explicit zone label, assembled from `Intl.DateTimeFormat.formatToParts` so ICU spacing differences between Node and browsers cannot leak (e.g. `10/1/2026, 9:16:05 PM CDT`). Empty → `—` (unchanged); the audit page keeps showing the raw value for unparseable timestamps. The four admin components use it; no `suppressHydrationWarning`, no client-only rendering, no effects or `ssr: false`.

**Date/time decision:** Admin timestamps display in Central time (CST/CDT) with the zone label, matching the brokerage's market and the Native Signing audit-certificate default. Before, users effectively saw their browser's local time after React's recovery re-render (unlabeled); for Central-time users the value is unchanged, now with a `CDT`/`CST` suffix.

| Item | Result |
|------|--------|
| Regression (unit) | `npm run test:format-timestamp`: exact Central output (DST / standard / midnight), ASCII-only spacing, fallbacks, identical output under process `TZ` UTC / Chicago / Tokyo, and a source check banning `toLocale*String(` in `components/admin`. Source check fails on unchanged `main`; 5/5 pass after |
| Regression (browser) | `scripts/qa-admin-hydration-browser.ts` (disposable dev admin, local production server): fails on unchanged `main` (7 failing phases); passes after the fix with server `TZ=UTC` and browser Chicago, browser Tokyo, and Chicago with 400 ms network latency — hard load, reload, direct `/admin`, `/admin/users/[id]`, client nav, back/forward: no `#418`, no console error/warning, no page error; user detail shows `… CDT/CST` timestamps |
| R5 / F6 HTML + RSC role matrix (local) | Unauthenticated, ordinary, disabled, inactive-organization, and admin sessions × `/admin`, `/admin/users`, `/admin/organizations`, `/admin/audit`, `/admin/users/[id]`: no privileged marker in any non-admin HTML or RSC body; admin HTML and RSC contain it (positive control) |
| Unit tests | `test:admin-audit` 20, `test:admin-orgs` 4, `test:admin-user-lifecycle` 23, `test:admin-invite` 37, `test:auth-confirm` 30, `test:auth-bootstrap` 7 — all pass |
| Validators / checks | `validate:account-state-dev` pass; `npm audit --omit=dev` 0; `tsc` pass; changed-path ESLint clean; `git diff --check` clean; `build:validate` pass (Next 16.3.6, `NATIVE_SIGNING_ENABLED` off; only pre-existing `MODULE_TYPELESS_PACKAGE_JSON` / npm `devdir` warnings) |
| Unchanged | Auth guards (`requireAppAdmin`, `requireAppAdminPage`), privileged readers, account-state, org authorization, audit access; no schema, migration, env, Native Signing, brace-expansion, or production change |

**Not in scope (noted):** `lib/types/packet.ts` `formatDateTime` uses `toLocaleTimeString(undefined, …)` on packet pages — same class of risk; not changed here. Audited 2026-10-02: not a hydration risk (client-only after data load); separate UTC-date / local-time display defect recorded in the packet-page `formatDateTime` audit section.

**Production rollout (2026-10-02, Lee approved):** Production ran `hotfix/next-16.3.6-prod` (`2a92d82`), not `main` (which carries unreleased Native Signing), so the candidate was `hotfix/admin-hydration-prod` = `2a92d82` + `2e22ea9` cherry-picked with its documentation hunks omitted (commit `c25e4c3`; code patch-id identical to `2e22ea9`; 8 files: the formatter, its test, the four admin components, the browser QA script, one `package.json` test script).

| Item | Result |
|------|--------|
| Hotfix validation | `npm ci` (Next 16.3.6); `npm audit --omit=dev` 0; `test:format-timestamp` 5, `test:admin-audit` 20, `test:admin-orgs` 4, `test:admin-user-lifecycle` 23, `test:admin-invite` 37, `test:auth-confirm` 30, `test:auth-bootstrap` 7 — all pass; `tsc` pass; changed-path ESLint clean; `git diff --check` clean; `build:validate` pass with `NATIVE_SIGNING_ENABLED` off (37 routes, no `/sign` / `/signings`; only pre-existing warnings); local production server (`TZ=UTC`, browser Chicago) hydration QA pass; local R5 HTML/RSC role matrix pass; `validate:account-state-dev` pass |
| Candidate | `vercel deploy --prod --skip-domain` from a clean detached worktree of `c25e4c3` (no env files / `node_modules` / `security.md`): `dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`, `https://harbaugh-forms-1sbmqsmbu-lee-harbaugh-s-projects.vercel.app`, Ready, target production, meta `gitCommitSha` `c25e4c3`, `autoAssignCustomDomains: false`, "Detected Next.js version: 16.3.6". Custom domains stayed on `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf` until promotion |
| Control on previous deployment | Same read-only smoke against `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf`'s unique URL: exactly one `#418` (`args[]=text`) per hard load / reload of each admin page; timestamps unlabeled. The earlier "2× on `/admin/users`" was the smoke loading `/admin` (redirects to `/admin/users`) and then `/admin/users`, with issues tagged by final path — two loads of the same mismatch, not a second cause |
| Unique-URL validation (before promotion) | Read-only, as the existing production admin via a one-time sign-in link, browser `America/Chicago`; session revoked afterwards (local scope). `/admin/users` (hard load + 2 reloads), `/admin/organizations`, `/admin/audit` (hard load + reload), `/admin/users/[id]`, direct `/admin`, client nav Users → Organizations → Audit → Users, back/forward: 0 `#418`, 0 page errors, 0 console errors/warnings. Every timestamp carries `CDT`/`CST` (e.g. `7/31/2026, 2:01:38 PM CDT`) and appears verbatim in the server HTML. Login, logged-out redirects, dashboard / Contacts / Properties / Packets / Forms / Settings, client RSC navigation, client Next 16.3.6, Native Signing routes unavailable. 0 HTTP 5xx; Vercel runtime logs 0 error / warning / fatal |
| Promotion | `vercel promote dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`. `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` both serve it (HTTPS 200, HSTS); project production target = it at `c25e4c3` |
| Post-promotion | Same smoke on both custom domains: all checks pass, 0 `#418`, Central timestamps with labels, 0 console issues, 0 5xx. Runtime logs: 0 warning / fatal / 5xx; one `auth_confirm:token_hash:expired_or_invalid` (307) from a smoke run started in parallel on both domains (the second one-time link invalidated the first; harness race, correct handling); rerun alone passed |
| Auto domain assignment | `autoAssignCustomDomains` = `false` before deploy, on the candidate, after promotion, and on final re-check |
| Rollback target | `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf` (`2a92d82`, Next 16.3.6) retained, Ready |
| Unchanged | No Supabase change, no migrations, production `eetonalyyyssvkyfdoxh` data untouched (only the smoke sign-in events and revoked sessions); Native Signing off (no flag or Signing secrets in production env; Native Signing code absent from the hotfix lineage); no auth / authorization change |

**Follow-ups:** PR #50 merged to `main` (`c2a490a`), done; `main` now contains the fix running in production. Dev-only `brace-expansion` lockfile PR #51 merged to `main` (`edfc5a7`), done (see section above). Packet-page `formatDateTime` audited 2026-10-02: hydration risk disproven; display-zone defect fixed in PR #52, merged to `main` as `7733493` (Central time with CDT/CST; see section above); live in production via hotfix `3e5eaa3` / `dpl_E9HTxf45epr8ckKifivWCPNgpFAU` (2026-10-02), done.

### Next.js 16.3.6 security patch — GHSA-vcvr-r3jv-pc5j (2026-10-01)

**Status:** Deployed to production on 2026-10-01 (Lee approved) from `hotfix/next-16.3.6-prod` (`2a92d82`); PR #49 (`security/next-16.3.6-ghsa-vcvr-r3jv-pc5j`) squash-merged to `main` as `9f00a80` on 2026-10-02 03:35 UTC (Lee approved), so `main` now pins Next 16.3.6; the merge involved no production action and production stays on `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf`. Independent of the Native Signing PR #46 and of the Native Signing rollout. `hotfix/next-16.3.6-prod` is retained as the exact production lineage (`a87b1aa` → `2a92d82`) until `main` becomes the production release baseline.

**Advisory (checked 2026-10-01 against the Vercel repository advisory and the GitHub Advisory Database):** GHSA-vcvr-r3jv-pc5j / CVE-2026-94545, critical. "Remote Code Execution in next/og ImageResponse": a Node.js-runtime `ImageResponse` from `next/og` that passes attacker-controlled values into SVG content, attributes, or styles can lead to RCE (root cause: improper escaping in Satori, GHSA-wx4j-mvgx-mqwp). Affected `next >= 16.2.0 < 16.3.6`; patched `16.3.6` (fix commit `868fad3`, "Harden next/og SVG serialization"; v16.3.5...v16.3.6 changes only the compiled `@vercel/og` bundles plus version bumps). Workaround: do not pass attacker-controlled values to `ImageResponse`.

**Applicability:** The installed version was affected — `main` and the live production deployment (`dpl_4eXrZwG8hJC3UgmPKgRVGDHMpMWX`, hotfix commit `a87b1aa`) both resolve `next@16.3.5`. The application code does not appear to exercise the vulnerable feature: no `next/og`, `ImageResponse`, `@vercel/og`, `satori`, `generateImageMetadata`, or code-generated metadata image routes (`opengraph-image` / `twitter-image` / `icon` / `apple-icon` `.tsx|.ts|.js`) anywhere in source; no route returns generated image content. The build route table's `/opengraph-image.png` and `/twitter-image.png` are static PNG files (`app/opengraph-image.png`, `app/twitter-image.png`, unchanged since the initial commit) served as static file-based metadata, not rendered through `ImageResponse`. Only starter-kit URLs in `README.md` / `components/deploy-button.tsx` mention OG images. Patched anyway because the vulnerable code ships in the production dependency.

| Item | Result |
|------|--------|
| Dependency change | `package.json` `next` `^16.3.5` → `^16.3.6`; lockfile changes only `next`, `@next/env`, and the eight `@next/swc-*` platform binaries (16.3.5 → 16.3.6). No React or other package changes; no `npm audit fix` |
| `npm audit --omit=dev` | Before: 1 critical (`next`, GHSA-vcvr-r3jv-pc5j). After: 0 vulnerabilities |
| R1 lockfile audit | Before: 1 critical (`next`) + 1 high (`brace-expansion`). After: 1 high (`brace-expansion`) — dev-only ESLint tooling (`@eslint/eslintrc` → `minimatch@3` → `brace-expansion@1.1.18`; `eslint-config-next` → `@typescript-eslint/typescript-estree` → `minimatch@10` → `brace-expansion@5.0.9`); ReDoS/stack-exhaustion on crafted brace patterns; not in the production bundle. Reviewed exception; to be fixed in a separate small lockfile PR (patched 1.1.21 / 5.0.12) |
| Type check / diff check | `npx tsc --noEmit --incremental false` pass; `git diff --check` clean |
| Lint | Targeted ESLint (app, components, lib, scripts): 5 errors / 10 warnings, all pre-existing in unchanged files (this change touches only `package.json` / `package-lock.json`) |
| Build | `npm run build:validate` passes on Next 16.3.6 with `NATIVE_SIGNING_ENABLED` off (production parity). Only pre-existing warnings (`MODULE_TYPELESS_PACKAGE_JSON`, npm `devdir`). With the dev `.env.local` flag on, `main` fails to prerender `/sign/[publicId]` (pre-existing; fixed on PR #46 with `instant = false` + `connection()`) |
| Unit / contract tests | All 50 `test:*` scripts pass — 1,117 tests, 0 failures (auth, admin, audit, orgs, storage, secure publish, packet/form lifecycle, duplicate packet forms, user preferences, UI lists, Native Signing stages 1–6 / ceremony / TC authority / completion delivery / recovery access / production readiness) |
| Dev security validators | R2–R8 + duplicate packet forms: all pass (secure publish, account state, final-document immutability, annotation auth, packet-reference ownership, atomic audit logging, brokerage settings by organization). Native Signing dev validators: stage1, stage2, ceremony, TC authority, recovery access pass; stage3, stage4, stage6, completion delivery fail only because the dev database already carries PR #46's Native Signing migrations (`SOURCE_PACKET_DOCUMENT_MISMATCH` comes from that schema and does not exist in `main`'s code); the same validators pass from the PR #46 checkout. Not a Next.js effect (the validators do not load Next) |
| Runtime smoke | Local `next dev` on 16.3.6 with a disposable dev user: unauthenticated redirects to login; password login; dashboard, Contacts, Properties, Packets (redirects to dashboard by design), Forms, Settings render; client-side RSC navigation without document reloads; non-admin denied `/admin`; admin Users / Organizations / Audit render; cleared session redirects to login. No server ERROR/WARN log lines from the run; no hydration errors. One dev-only console diagnostic on `/admin/audit` (runtime data outside `<Suspense>` for instant navigation) reproduces identically on 16.3.5 — pre-existing |

**Production rollout (2026-10-01, Lee approved):** Production ran `hotfix/duplicate-packet-forms-prod` (`a87b1aa`), not `main`, and `main` still carries unreleased Native Signing code, so the production candidate was `hotfix/next-16.3.6-prod` = `a87b1aa` + only the PR #49 `package.json` / `package-lock.json` change (commit `2a92d82`; lockfile byte-identical to PR #49's; no application-code diff). Production Next.js 16.3.5 → 16.3.6.

| Item | Result |
|------|--------|
| Hotfix validation | `npm ci` (Next / `@next/env` / `@next/swc-*` 16.3.6); `npm audit --omit=dev` 0; R1 only the reviewed dev-only `brace-expansion` High; `tsc` pass; `git diff --check` clean; `build:validate` pass with `NATIVE_SIGNING_ENABLED` off (37 routes, no `/sign` / `/signings` — Native Signing code is not in this baseline; only pre-existing warnings); all 40 `test:*` scripts at this baseline 829/0; dev validators R2–R8 + duplicate packet forms pass; local dev smoke incl. non-admin denied `/admin` |
| Candidate | `vercel deploy --prod --skip-domain` from a clean detached worktree of `2a92d82` (no local env files); `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf`, `https://harbaugh-forms-a7scsg8rh-lee-harbaugh-s-projects.vercel.app`, Ready, target production; deployment meta `gitCommitSha` `2a92d82fc9e45e511755850ab94e780ac6b4a74f`, not dirty, `autoAssignCustomDomains: false`; Vercel build log "Detected Next.js version: 16.3.6". Custom domains stayed on `dpl_4eXrZwG8hJC3UgmPKgRVGDHMpMWX` until promotion |
| Unique-URL validation (before promotion) | Read-only, as the existing production admin via a one-time sign-in link; smoke session revoked afterwards (local scope only). Login page (HTTPS 200), sign-in, unauthenticated redirects, dashboard / Contacts / Properties / Packets / Forms / Settings, client RSC navigation without reloads, admin Users / Organizations / Audit, cleared-session redirect, client Next.js 16.3.6, Native Signing routes unavailable. 0 HTTP 5xx; Vercel runtime logs 0 error / warning / fatal. No production business records created or changed |
| Known pre-existing | React #418 hydration text mismatch on `/admin/users` (2×), `/admin/organizations`, `/admin/audit` — identical on the previous 16.3.5 production deployment; core pages clean. Follow-up, not a 16.3.6 regression. Fixed in production 2026-10-02 (`dpl_4ys2PciJMmfdg4QkhZr7dHHeSjyo`; see admin hydration section) |
| Promotion | `vercel promote dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf` after validation. `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` both serve `dpl_DBUMG2wVXxXvzQvhgtf65khSUpWf` (HTTPS 200, HSTS); project production target = that deployment at `2a92d82` |
| Post-promotion | Same read-only smoke on both custom domains: all functional checks pass; 0 5xx; runtime logs 0 error / warning / fatal |
| Auto domain assignment | `autoAssignCustomDomains` = `false` before deploy, on the candidate, after promotion, and on final re-check |
| Rollback target | `dpl_4eXrZwG8hJC3UgmPKgRVGDHMpMWX` (`a87b1aa`, Next 16.3.5) retained, Ready |
| Unchanged | No Supabase change, no migrations, production `eetonalyyyssvkyfdoxh` untouched; Native Signing off (no flag or Signing secrets in production env; Native Signing code absent from the hotfix baseline); no Signing email / Cron / secret change |

**Follow-ups:** PR #49 merged to `main` (`9f00a80`), done. Admin React #418 hydration mismatch fixed in PR #50 and live in production since 2026-10-02 (see section above; PR #50 merged to `main` as `c2a490a`); then a separate small lockfile PR for dev-only `brace-expansion` (PR #51, merged to `main` as `edfc5a7`).

### Duplicate packet forms allowed (2026-09-30; emergency fix)

**Status:** Deployed to production on 2026-09-30. Migration `20260930120000` is applied to development (`ewxsxwzezhkeawnjvigx`) and production (`eetonalyyyssvkyfdoxh`); the production smoke test passed. This was a brief interruption to Native Signing development, which continues from the QA state below. No Native Signing code or schema was promoted with this hotfix.

**Production app and rollback:** PR #47 was squash-merged to `main` as `15e4b7a`; PR #48 recorded the rollout on `main` as `cd7e0f4`. The live app was built from `hotfix/duplicate-packet-forms-prod` at `a87b1aa`: prior live commit `348d309` plus only the duplicate-forms fix, with fix code byte-identical to `main`. `main` has not been deployed. Both production domains (`forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app`) run Vercel deployment `dpl_4eXrZwG8hJC3UgmPKgRVGDHMpMWX`; the prior deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` is the rollback target. Keep the hotfix branch as a record of the exact deployed source until a later `main` release replaces it.

**Production migration:** Applied only `20260930120000_packet_forms_allow_duplicate_forms.sql`, using a temporary migrations directory with the 110 migrations production already had plus this file; the dry run listed only the new file. The unique index is gone; production has 111 applied migrations with no drift. Pre-existing packets, packet forms, field instances, and annotations were byte-identical before and after the rollout. The 20 older Native Signing migrations remain pending in production. Their future rollout must use `supabase db push --include-all` after a dry run, because production already has the later duplicate-forms migration.

**Production smoke and domain behavior:** A temporary packet confirmed first add without a dialog, an already-present form remaining selectable, Cancel creating nothing, and Add Another creating an independent second copy with its own PDF and 38 field instances. A field value and Date Signed annotation on that copy did not alter the original; removing it soft-deleted only the copy. The temporary packet was cleaned up, and the rollout report recorded no production 5xx errors. A second Amendment to Contract was subsequently added to live packet #12. Although automatic domain assignment was disabled for Git-triggered production builds, `vercel redeploy --target production` assigned both domains when Ready; the isolated-URL login check therefore ran after assignment. Future CLI production builds should skip domain assignment, validate the deployment URL, then promote domains explicitly.

**Durable rule:** A packet may contain multiple independent instances of the same form. Form presence in a packet must never make that form unavailable for addition. Duplicate instances are identified and managed by `packet_form.id`, not by assuming `packet_id + form_id` is unique. The UI may warn before adding duplicates but must allow the user to proceed.

| Item | Result |
|------|--------|
| Root cause | Two layers. DB: partial unique index `packet_forms_packet_form_internal_active_uidx` on `(packet_id, form_id) WHERE status='ACTIVE' AND form_id IS NOT NULL` (from `20250610190000`). App: Add Forms disabled forms already present ("In packet"); `addInternalFormToPacket` threw "This form is already in the packet." after a `.maybeSingle()` lookup; `createPacketFromCollection` and the draft editor rejected repeated / collection-overlapping additional forms |
| Migration | `20260930120000_packet_forms_allow_duplicate_forms.sql` — `drop index if exists public.packet_forms_packet_form_internal_active_uidx;` only. Forward-only; no data rewrite. Dev: 356 packet forms / 1,516 field instances hashed before and after — identical |
| UX | Search results always selectable; forms already present show "In packet" (or "In packet (N)" when N ≥ 2 copies exist) and stay selectable. Selecting one opens "This form is already in the packet. Add another copy?" listing the form and count, with Cancel / Add Another (Cancel focused). Non-duplicates add immediately with no dialog. Same behavior in the packet-creation draft editor (entries now removed/keyed by position) |
| New copy | New `packet_forms` row via the normal path: own id, own copied PDF, own field instances on first open (normal defaults, nothing cloned), own lifecycle/annotations/deletion/Signing inclusion |
| Other assumptions checked | Field instances, storage paths, annotations, Signing documents, pending-publication activation, packet-level field-instance ensure, PDF download: all keyed by `packet_form.id` — no change needed. No other `.single()` / `maybeSingle()` / map keyed by `packet_id + form_id` found |
| Coverage | `npm run test:packet-forms-duplicate` (18 unit/contract tests); `npm run validate:duplicate-packet-forms-dev` (real creation / field-instance / soft-delete paths under RLS: normal add, duplicate flagged, cancel creates nothing, distinct second ACTIVE copy with own PDF and 27 own field instances, no value cloning, original row + instances byte-identical at every stage, mixed A-duplicate + B-new, delete one copy leaves others). Pre-migration run failed on the unique index as expected; post-migration run passes. Browser QA on dev: dialog, Cancel (no row), Add Another (second ACTIVE copy), Fill form on the copy |
| Isolation | Shipped from `main` on `fix/duplicate-packet-forms`, independent of the open Native Signing PR #46 branch; no signing/annotation files in the diff |
| Regression | field-instance-sync 17, form/packet-form lifecycle 47, packet-custom + dialogs 19, F5 final-document immutability dev, packet-form annotation auth dev — all pass; `tsc --noEmit`, targeted ESLint, `build:validate` pass |

### Native Signing participant ceremony QA (2026-10-02; PR #46)

**Status:** Development-only. [PR #46](https://github.com/leeharbaugh/harbaugh-forms/pull/46) stays open and unmerged; head moved `4bb2800` → `3f92e48` (four commits: ceremony fixes `0b5b432`, ceremony browser QA `b7e622e`, unlock fix `8fbd588`, in-person QA `3f92e48`). Production untouched (`dpl_E9HTxf45epr8ckKifivWCPNgpFAU`), Native Signing off there, Gate A paused. Dev Supabase `ewxsxwzezhkeawnjvigx` only; email sandboxed; links from the development Copy signing link helper. A random development-only `SIGNING_EVENT_CHAIN_KEY` / `_ID` was added to the gitignored `.env.local` (Lee approved) because finalization requires it.

**QA run:** `scripts/qa-signing-ceremony-browser.ts` (new), all checks pass on the final code, with disposable fixtures cleaned up afterwards. Signing A: P1 "Avery Jordan Stone" (Signature + linked Date, required Initials, optional Initials), P2 "Blake Rivera" (Signature + linked Date, Initials), and one copy recipient. Signing B: Resend / Replace / Revoke, then Decline. Signing C: one in-person participant.

| Area | Result |
|------|--------|
| Entry | Copied link → POST exchange (secret only in the body) → `/sign/continue` without workspace login; HttpOnly entry cookie holds no secret; pre-affirmation shows name / agent / brokerage / title only |
| Affirmation | "I am [Name]" (attestation only) → one ACTIVE ceremony session (60-minute inactivity), presence lease, HttpOnly ceremony cookie; the ceremony is refused without it |
| Consent | Development placeholder disclosure (`dev-placeholder-2026-09-17`, sha256 `a09d0114…`) shown with the dev-copy badge; no marks or Finish before acceptance; reload keeps it unaccepted; acceptance records version id + fingerprint; no re-prompt after reload or Exit |
| Signature | Another participant's name and a wrong-case name are rejected with the exact-match message; the exact name is adopted (unlocked until first use). Caveat appears only in the completed PDF; the ceremony has no rendered mark preview (observation, not a defect) |
| Initials | Suggested "AJS" / "BR"; editable before first use (edited to "AJX", server re-adoption to "AJS" accepted); adopt card hidden after adoption; first use locks it, after which re-adoption returns `MARK_LOCKED` |
| Placement / Date Signed | Sign / Initial here creates ACCEPTED placements on the participant's own fields only; linked Date Signed is a separate placement with the sender-local date (America/Chicago); the completed PDF draws each mark inside its assigned box |
| Remove / Replace | Optional Initials apply → Remove (REMOVED, survives reload) → reapply; Signature Replace (old REPLACED, new ACCEPTED, new Date) and Remove (Date follows) → re-sign; exactly one ACCEPTED per field |
| Freeze | First accepted mark sets `frozen_package_revision_id`; manager Draft field write and amendment lock return `CONFLICT`; document versions unchanged; no preparation controls |
| Finish | Disabled until required fields are done (optional Initials can stay empty); P1 Finish → FINISHED, Signing stays In Progress, no finalization work; reload / return link show no controls; post-Finish writes refused |
| P2 + isolation | P2 sees only its 2 fields (no P1 field ids in the page); P2 session acting on P1 fields → `CEREMONY_FORBIDDEN`; P1 placements unchanged. Exit lands on `/sign/done?outcome=exited`; reopening the link + "I am" resumes with consent and marks kept |
| Finalization | Last Finish → READY, one `FINALIZE_SIGNING` → request-driven worker → VERIFIED / COMPLETE in ~8 s; 1 COMPLETED_DOCUMENT + 1 AUDIT_CERTIFICATE, bytes match sha256, verified before `completed_at`; protected event chain verifies; combined package and three completed-package deliveries SUCCEEDED (sandbox) |
| Completed PDF | HarbaughCaveat embedded; both names, "BR", 2× "AJS", 2× the date inside the assigned boxes; no stale marks; audit certificate names both participants |
| Completed review | Package credentials only after Complete (2 participants + copy recipient); account-free package link lists both artifacts and downloads byte-identical files. Manager: COMPLETE, Finalization VERIFIED, delivery rows, no participant link controls; old invitation link refused |
| Decline | Two-step confirmation with reason; Signing and participant DECLINED; no artifacts / finalization; `PARTICIPANT_DECLINED` by the participant; chain verifies; lands on "You declined to sign"; link refused afterwards; manager sees DECLINED with no completed-package operations |
| Link ops | Resend keeps the link; Replace refuses the old link and the new one reaches affirmation; Revoke refuses. `qa-signing-link-ops-browser.ts` also passes |
| In person | Begin In-Person → hand device → sign → Finish lands on Return to agent with the device lock intact; `/signings` stays locked; password unlock returns to the Signing; finalized to COMPLETE |
| Runtime | 0 unexpected console errors / warnings, 0 page errors, 0 hydration errors, 0 new dev-server ERROR / WARN lines. Expected refusals (replaced / revoked / declined / post-Complete links → 503 unavailable) are classified explicitly |
| Secrets | 7 raw secrets never appeared in ~630 participant request URLs or the dev server log |

**Defects found and fixed (each with regression tests that fail on the old code):**

| Defect | Root cause | Fix |
|--------|-----------|-----|
| Applied Signature never showed its Date Signed | Shell read `renderedSenderLocalDate` from the Signature row, but the date lives on the linked DATE_SIGNED placement | `linkedDateSignedBySignatureField()` (`lib/signing/ceremony-field-view.ts`) |
| A removed field could not be applied again (silent no-op) | Apply used the fixed request id `accept:{field}:new`; the server correctly replayed the earlier (removed) placement | Fresh request id per click, like Replace / Remove |
| Finish / Decline / Exit landed on "Signing access is currently unavailable"; in person this could also clear the device-handoff lock (see security.md R29) | Clearing a cookie in a Server Action re-renders the page; `/sign/ceremony` without its cookie redirected to `/sign/unavailable`, which clears every Signing cookie | Actions redirect server-side: remote → static `/sign/done?outcome=…`, in person → `/sign/return-to-agent` |
| Password unlock landed on `/sign/unavailable` instead of the Signing (lock already released; fail-safe) | Same re-render: Return to agent with no lock cookie redirected before the form's hard navigation ran | With no lock cookie the page renders an "Agent workspace unlocked" notice; unlock keeps its hard navigation (a client-side move would keep the strict `/sign` CSP) |

**Found, not fixed here:**

- **Manager completed-document access gap (pre-existing):** the manager Signing page has no view or download of the completed document or audit certificate. `canReadCompletedSigningArtifacts` is used only in tests, while decisions.md ("Signing artifacts use private immutable storage and server-mediated downloads") expects authorized agents to download. Needs a separate focused PR; likely a production-enablement blocker.
- **Minor wording:** "N of M of your fields complete" counts Date Signed fields.
- **Pre-existing:** `test:native-signing-stage1` / `stage2` run `feature-gate.test.ts` under plain `node --experimental-strip-types`, which cannot resolve `@/lib/supabase/project-guard`. The same files pass 24/24 under `tsx`.

**Validation (QA worktree at `3f92e48`; PR #46's own schema on dev):**

- Unit suites: stage3 11, stage4 50, ceremony 63, TC authority 31, stage6 30, completion delivery 12, recovery access 7, draft prep 64, production readiness 56 (includes bearer transport). Stage1 / stage2 / authority / participant-link-qa / draft-multiselect pass under `tsx`: 64 tests. All 0 fail.
- Dev validators: stage4, ceremony, stage6, completion delivery pass.
- Browser QA: ceremony and link-ops pass.
- `tsc`, changed-path ESLint (10 files), `git diff --check` and `build:validate` pass.
- `npm audit --omit=dev`: 1 critical, GHSA-vcvr-r3jv-pc5j (Next 16.3.5 on this branch; `main` has 16.3.6).

**Merge readiness: do not merge yet.** Remaining blockers:

1. ~~PR #46 conflicts with `main`~~ Resolved 2026-10-02 by merge commit `8769993` (Next 16.3.6, audit clean, full revalidation passed); see "PR #46 merged with current main".
2. Lee's own re-QA of the ceremony, including the new `/sign/done` landing and the in-person hand-back.
3. Lee's decision on the manager completed-document access gap: before merge, or as a tracked follow-up before production enablement.

### Development Copy / Open signing link for participant QA (2026-10-01; PR #46)

**Status:** Development-only QA helper. Production remains OFF/untouched; PR #46 stays open.

| Item | Result |
|------|--------|
| Purpose | Signing email is sandboxed locally, so no invitation arrives. Managers can copy or open the real participant link to QA the ceremony |
| UI | In Progress participant access card, after Resend / Replace / Revoke: **Copy signing link** ("Signing link copied.") and **Open signing link** (new tab, `noopener,noreferrer`). Shown only while the participant has an active link and the helper is enabled. Card note: "Email delivery is sandboxed in development. Use Copy signing link to test the participant ceremony." |
| Gate | `isParticipantLinkQaHelperEnabled()`: `SIGNING_EMAIL_SANDBOX=true`, `VERCEL_ENV` ≠ `production`, and Supabase URL not the production project. The dashboard flag and the server action both use it; the action denies (`FORBIDDEN`) before any lookup |
| Authority / link | Same checks as Resend/Replace/Revoke (`requireInProgressManageableParticipant`: manage authority, In Progress, remote, participant on this Signing); current unrevoked credential only; URL from `buildParticipantInviteUrl` (`/sign/{credential id}#{secret}`), identical to the invitation email |
| Secret handling | Unwrapped only on click; not logged, persisted, evented, or rendered; held only in the click handler |
| Replace / Resend / Revoke | Replace → new link, old refused; Resend → same link; Revoke → controls hidden, action `CONFLICT` |
| Coverage | `lib/signing/participant-link-qa.test.ts` (gate matrix, production denial with no DB access, UI gating, no link in markup/state); Stage 4 dev validator (exact URL, nothing logged, same-org non-manager / other org / Global Admin / other-Signing participant denied, production denial + production dashboard flag off, Resend / Replace / Revoke, no secret in events / work items / instructions); `scripts/qa-signing-link-ops-browser.ts` (copy → participant reaches identity affirmation without login, Open in new tab, Replace → old refused / new works, Resend unchanged, Revoke hides controls; secrets never printed; zero console/server noise; cleanup now also removes ceremony sessions and presence leases) |
| Migration | None |

### Native Signing quality/efficiency closeout (2026-09-30; PR #46)

**Status:** Development-only. Production remains OFF/untouched. PR #46 stays open — technically ready for Lee's final participant-ceremony QA and merge decision; do not merge before that.

| Item | Result |
|------|--------|
| DOMMatrix root cause | `pdfjs-dist/build/pdf.mjs` runs `new DOMMatrix()` at module top level. The Signing dashboard (a Client Component, still server-rendered per request) statically imported the Prepare Documents dialog → `react-pdf` / `lib/pdfjs-setup` → `pdfjs-dist`, so every `/signings/[id]` request failed server rendering (500 + "Please use the legacy build" warning) and the browser recovered by client-rendering |
| Fix | The dashboard loads the dialog with `next/dynamic(..., { ssr: false })` and mounts it only after Prepare Documents is first opened (kept mounted afterwards). No DOMMatrix polyfill; server PDF generation (pdf-lib / fontkit) untouched |
| Script-tag warning | "Encountered a script tag while rendering React component" came from the `next-themes` inline script during that client-side recovery render; gone with the fix |
| Participant routes | `lib/supabase/proxy.ts` redirected `/sign/*` and `/api/sign/*` to workspace login, contradicting "Login is never required to sign". These routes now bypass the workspace-login redirect (device-handoff lock still first); they authenticate with Signing credentials/sessions |
| Dev CSP | `/sign/*` CSP adds `'unsafe-eval'` only when `NODE_ENV=development` (Next dev tooling needs it); production CSP unchanged |
| Lazy viewer | Browser QA: pdf.js is not evaluated on dashboard load, loads on first Prepare Documents open, and reopening reuses the same module instance |
| Boundary guard | `lib/signing/client-boundary.test.ts` walks static imports from every `app/**/page|layout|route` and fails if any reaches `react-pdf`, `pdfjs-dist`, or `lib/pdfjs-setup` |
| Runtime noise | `scripts/qa-runtime-noise.ts` fails both browser QA scripts on any browser console error/warning, page error, or new dev-server ERROR/WARN log line (no allowlist). Link-ops QA now sends through the Draft page Send confirmation and visits the Signings list |
| Batch writes | Not added: group move / multi-delete / paste stay per-field trusted writes on the ordered queue (small selections; each write fully authorized; failures reconcile to server state) |
| Build | `next build` emits no warnings. Remaining non-Next output: Node `MODULE_TYPELESS_PACKAGE_JSON` from the pre-build env guard (repo-wide module type; backlog) and an npm `devdir` env warning from the local shell environment |
| Migration | None |
| Gate A | Remains paused |

### Native Signing manager QA pass 8 (2026-09-28; PR #46)

**Status:** Development-only. Production remains OFF/untouched. PR #46 stays open — do not merge until Lee re-QAs multi-select / group move / copy / paste / delete, Replace signing link feedback, and the remaining Send / In Progress / participant-ceremony flows.

| Item | Result |
|------|--------|
| Multi-select | Click selects one placement; Ctrl-click (Windows/Linux) or ⌘-click (macOS) toggles; Escape or a click on empty page area clears the selection (that click does not place a field); new placements are not auto-selected. Selected placements get a sky ring/fill; the sidebar shows "N placements selected" with Copy / Paste / Remove selected. No marquee |
| Group move | Dragging any selected placement moves the selected placements **on that page** together by one PDF-point delta, clamped as a group to the page so relative geometry is preserved; selected placements on other pages stay put (sidebar says so). No cross-page moves. Followers track live; each moved row persists through the trusted draft-field upsert; no reload, remount, or scroll reset |
| Multi-delete | Delete / Backspace removes the selection via the trusted remove action (a Signature takes its linked Date Signed; Initials and Date Signed remove alone). Ignored while focus is in an input, select, textarea, or contenteditable |
| Copy / paste | Ctrl/⌘+C and Ctrl/⌘+V (plus sidebar buttons) use an in-memory editor clipboard — never the OS clipboard. Paste keeps participant, type, required state, page, size, and relative offsets, shifted 12 pt per successive paste and clamped per page; target is the current document. New rows persist through trusted writes in order (Signatures before Dates) |
| Signature/Date on paste | Copied pair → new linked pair; Signature alone → new paired Date Signed; Date alone → links to its original Signature if still present, else to an undated same-participant Signature on that page, else rejected: "Date Signed needs a Signature for {name}. Copy the Signature with its Date Signed, or place a Signature for {name} first." Never links across participants |
| Geometry | All moves/pastes computed in PDF points via the existing render↔PDF helpers; zoom-independent; browser QA verifies group drag, paste, delete, and close/reopen geometry |
| Replace semantics (audit) | Resend: same credential, new invitation instruction + work item. Replace: prior credential superseded (`is_current=false`, `revoked_at`, `REPLACED_BY_MANAGER`, `replaced_by_credential_id`), new credential in the current access epoch, invitation queued and sent inline; old entry and ceremony sessions fail validation, and old entry sessions are now also explicitly revoked. Revoke: credential revoked + entry sessions revoked, no replacement |
| Replace fix | `replaceParticipantInvitationWithActor` now runs the same In Progress / REMOTE_SEND / active participant / email checks as Resend and Revoke **before** touching credentials (previously a participant without email was revoked and reissued before the enqueue failed) |
| Why Lee saw nothing | The success notice rendered at the page top, away from the participant panel. Now: confirmation dialogs for Replace ("Replace signing link?" — "The participant’s current link will stop working and a new signing link will be sent.") and Revoke; inline status in the participant card ("Signing link replaced." / "The previous link no longer works. A new link has been queued for delivery." / "Email delivery is sandboxed in development."); the panel reloads immediately |
| Access status | Participant card shows Active link / Revoked / No active link, current link issued time, link replaced / revoked times, last invitation queued, last send attempt. Invitation labels are honest: queued, accepted by the email service, accepted by the development sandbox (not sent), failed — never "delivered". No credential ids, tokens, links, or provider references reach the browser |
| Coverage | `lib/signing/draft-multiselect.test.ts` (17); Stage 4 dev validator adds Resend / Replace / Revoke / dashboard-status checks (44 OK); browser QA `scripts/qa-signing-prepare-browser.ts` (multi-select, group drag, paste, typing guard, multi-delete, pair paste, orphan Date rejection, reopen) and new `scripts/qa-signing-link-ops-browser.ts` (Replace/Resend/Revoke UI + DB) |
| Send pending label | Final polish (2026-09-30): the Send confirmation shows "Sending…" while the Send is in progress (was "Activating…", internal lifecycle wording); Begin In-Person keeps its own label. Copy only — activation code and behavior unchanged |
| Migration | None |
| Gate A | Remains paused |

#### Signing Placement Templates — design (not implemented in PR #46)

Audit findings (code/migrations only):

* **Form identity.** `forms` rows are immutable per version once Published; a new revision is a new row (`version_label`, same `form_family_key`, normalized upper-case from `form_code`). Signing documents trace `signing_documents.source_packet_form_id → packet_forms.form_id → forms.id`. Ad hoc uploads have `packet_forms.form_id = null` (and ad hoc Signing documents have no Packet Form).
* **Participant roles.** Packet parties carry `PacketContactRole` (`BUYER`, `SELLER`, `TENANT`, `LANDLORD`, `PRIMARY`, `CO_CLIENT`, `SPOUSE`, `POWER_OF_ATTORNEY`, `OTHER`) from `packet_contacts.packet_role`, or from the representation agreement (BUYER_REP → Buyer, LISTING → Seller), ordered by `sort_order`. Agents/brokers/TCs are never ceremony participants. `signing_participants` keeps only `linked_contact_id` and a human `optional_role` label, not the role code or ordinal.
* **Scope precedent.** `field_defaults` uses PRIVATE (owner) / ORGANIZATION (org) with Private overriding Organization, resolved via `primary_organization_id`.

Recommended design (schema and slot names not locked):

* **Key:** exact `forms.id` (the version row). `form_family_key` is used only to *suggest* a template from an older version ("Template saved for 2024 version — review before applying"), never to auto-apply across versions.
* **Scope / precedence:** Organization templates (org admins) and Personal templates (owner); for a given form version Personal wins over Organization; the manager can choose either explicitly. No Global scope initially.
* **Stored instructions:** per placement — participant slot, field type, page, x/y/width/height (PDF pt), required, linked-Date relationship (template-local id), optional display order. No Contact/User/participant ids, no names, no evidence.
* **Slots:** derived from Packet roles plus ordinal — e.g. Buyer 1 / Buyer 2, Seller 1 / Seller 2, Tenant 1 / 2, Landlord 1 / 2, Client 1 / 2 (PRIMARY/CO_CLIENT). Needs participant role code + ordinal captured at Packet import (new nullable columns on `signing_participants`) so slots resolve without re-reading the live Packet.
* **Save:** from Prepare Documents for a document with a Form version; manager names the template, picks scope, reviews the slot for each participant (defaulted from role + ordinal; unresolved/ad hoc participants must be mapped or excluded).
* **Apply:** explicit "Apply template" per document; mapping dialog shows every slot → participant, highlights unresolved slots, never assigns silently; creates ordinary editable Draft placements through the trusted draft-field writes (Signature + linked Date preserved). No evidence, revisions, or Revision 1 effects. Auto-apply may come later as a suggestion once explicit Apply is proven.
* **Ad hoc PDFs:** out of scope initially (no stable identity); revisit with a content fingerprint later.
* **Next PR:** "Signing Placement Templates (explicit Save/Apply)": migration for `signing_placement_templates` + `signing_placement_template_fields` (deny-by-default RLS, service-role writes) and participant role/ordinal capture; trusted Save/Apply/list/delete actions with `requireSigningActor` + scope checks; Prepare Documents Save/Apply UI with slot mapping; unit, dev validator, and browser QA coverage.

### Native Signing manager QA pass 7 (2026-09-28; PR #46)

**Status:** Development-only. Production remains OFF/untouched. PR #46 stays open — do not merge until Lee re-QAs the content-sized placements.

| Item | Result |
|------|--------|
| Content-driven sizing | New placements are sized from the mark the completed-PDF renderer will draw: expected text (personal signing name, frozen representative `capacity_wording`, shared suggested initials, or the en-CA finalization date) measured with the renderer's font metrics at a target size, plus modest padding, clamped per type; long representative wording caps and shrinks to fit like the renderer. Still resizable |
| Metrics | `lib/signing/mark-metrics-data.ts` generated by `scripts/generate-signing-mark-metrics.ts` from the embedded Caveat font and Helvetica; tests verify it against pdf-lib |
| Canvas labels | Signature/Initials show the expected text in Caveat at the renderer's fitted size and baseline; Date shows "Date"; details in tooltip/aria/sidebar |
| Linked Date | Uses the content-sized Date box; right of the Signature on the same bottom edge when it fits, otherwise below |
| Preview Signing | Standalone Draft-page buttons and "Open Preview Signing…" copy removed. Read-only renderer, route, and dialog mode kept. Readiness stays derived; no preview acknowledgment; Send confirmation unchanged |
| Canonical review | Prepare Documents renders the same selected Draft source snapshot that activation consumes |
| Coverage | `lib/signing/draft-prep-editor.test.ts` (sizing, no-clip against pdf-lib, geometry round trip); browser QA `scripts/qa-signing-prepare-browser.ts` (printed Buyer Rep-style lines, short vs long names, no Preview button, reopen round trip); draft-prep dev validator uses the computed sizes |
| Migration | None |
| Gate A | Remains paused |
### Native Signing manager QA pass 6 (2026-09-28; PR #46)

**Status:** Development-only. Production remains OFF/untouched. PR #46 stays open — do not merge until Lee re-QAs Packet selection / participant population and the new placement defaults.

| Item | Result |
|------|--------|
| Participant-import root cause | Lee's Packet #2 is a Buyer Rep Packet whose parties live in `representation_agreement_clients` (agreement #1); it has no `packet_contacts`. `deriveSigningParticipantsFromPacket` read only `packet_contacts`, derived zero parties, and the bind still committed → "Packet selected, participants missing". Validator fixtures used `packet_contacts`, so they passed |
| Derivation | Now reads ACTIVE `packet_contacts` plus ACTIVE clients of the Packet's representation agreement (BUYER_REP → Buyer, LISTING → Seller); dedupe by contact id; contacts must be ACTIVE and owned by the actor (others skipped with a note) |
| Bind + import | One transaction: parties derived/validated first, then `signing_select_source_packet` RPC (service role only) locks the Signing row, compare-and-sets `source_packet_id` against the value read, and inserts missing parties. Returns the refreshed participant list; the UI reloads before showing the notice |
| Concurrency | Competing selections: exactly one wins; the loser gets CONFLICT/INVALID_PACKET; participants always match the bound Packet. Trigger `signing_documents_enforce_source_packet` rejects inserting/re-including a Packet document from any other Packet in a Draft |
| Participants layout | One **Participants** section in Prepare Signing: Add participant card, then the participant list (role, representative capacity, email or "No email", field warning, Remove participant). The separate bottom Participants card is hidden for a manageable Draft |
| Placement defaults | Signature 150×28, Initials 40×20, Date Signed 72×18 PDF pt (was 160×40 / 80×40 / 100×24), sized from the completed-PDF renderer (Caveat typed marks, Helvetica `YYYY-MM-DD`); linked Date sits right of the Signature on its baseline |
| Labels | Initials show the ceremony's suggested initials (`LH`) via the shared `suggestTypedInitialsFromDisplayName` (moved to pure `lib/signing/initials-suggestion.ts`, re-exported from `adopted-marks.ts`); Signature shows the human signer name; Date shows "Date"; full detail in tooltip/aria/sidebar. Overlays render exact geometry (no minimum inflation) |
| Coverage | `npm run test:native-signing-draft-prep`; `npm run validate:native-signing-draft-prep-dev` (26 checks incl. legacy agreement Packet, races, trigger); browser QA `scripts/qa-signing-prepare-browser.ts` on an agreement-backed Packet |
| Migration | `20260928120000_native_signing_source_packet_selection.sql` (dev only; also binds legacy unbound Drafts whose Packet documents come from one Packet) |
| Known gap | Existing Drafts already bound with Packet documents (e.g. Lee's two Packet #2 Drafts) are not back-filled; add participants manually or start a new Draft |
| Gate A | Remains paused |

### Native Signing manager QA pass 5 (2026-09-28; PR #46)

**Status:** Development-only. Production remains OFF/untouched. PR #46 stays open — do not merge until Lee re-QAs the Draft preparation workflow.

| Item | Result |
|------|--------|
| Prepare Documents layout | Full-viewport workspace reusing the Packet form editor pattern: header with document navigation, zoom / Fit Width / Fit Page toolbar, stacked scrollable pages sized by `computePdfPageWidth` + ResizeObserver, 360px sidebar (participant, field type, selected field, field list) |
| Refresh root cause | Every edit awaited `load()` (set `loading` → unmounted the PDF, reset page/size/selection) then reloaded the dashboard; Rnd reported a drag stop on every click, so selecting persisted + reloaded; the busy re-render disabled **Remove** before its click fired |
| Refresh fix | Local optimistic model + ordered trusted server queue; reconcile from server only on failure; no remount, no page/scroll reset; no-movement drag stops ignored; Remove excluded from drag (`cancel`) and never disabled; press that starts on a field never places a new one |
| Field rules | Removing a Signature removes its paired Date Signed (server + local); Initials / Date Signed remove independently; reassigning a Signature moves its Date Signed to the same participant |
| Dead controls | Decorative Signature / Initials / Date Signed toolbar badges and page-step buttons removed; Participant + Field type dropdowns kept |
| Adoption copy | Only: "Place signing fields for each participant. Participants adopt their signatures and initials when they sign." No Adopt feature in prep |
| One source Packet | Selecting a Packet binds `signings.source_packet_id` (compare-and-set); picker / Add all scoped to it; second Packet rejected server-side; switch allowed only with no Packet documents or Packet-linked participants; first Packet document also binds an unbound Signing; ad hoc PDFs always allowed |
| Participant import | Selecting a Packet imports ACTIVE transaction parties via `deriveSigningParticipantsFromPacket` (dedupe by contact id, missing email allowed, PERSONAL capacity, no agents/brokers/TCs); existing/ad hoc participants never deleted or merged; no live sync |
| Coverage | `npm run test:native-signing-draft-prep`; `npm run validate:native-signing-draft-prep-dev`; browser QA `scripts/qa-signing-prepare-browser.ts` (disposable fixtures) |
| Migration | None |
| In Progress amendment | Still out of scope — no manager UI; never mutate Revision 1 |
| Gate A | Remains paused |

### Native Signing manager QA pass 4 (2026-09-23; PR #46)

**Status:** Development-only. Production remains OFF/untouched. Do not merge until Lee QAs the full Draft document-preparation workflow.

| Item | Result |
|------|--------|
| Ad hoc PDF upload | Draft-only Upload PDF → Signing-owned `AD_HOC_PDF` + `draft-ad-hoc/` snapshot; no Packet/Form/evidence/revision |
| Visual Prepare Documents | Same workspace as Preview; place/move/resize/remove Signature/Initials/Date Signed via `signing_draft_fields` |
| Preview Signing | Remains read-only view of the same Draft source + fields |
| Add default fields | Demoted to optional quick fixture only (removed 2026-10-08) |
| Copy recipients | Configurable in Draft / In Progress / Complete; credentials + delivery only after Complete; fan-out includes preconfigured ACTIVE recipients |
| Migration | `20260923200000_native_signing_ad_hoc_documents.sql` (dev only) |
| In Progress amendment | Still missing manager UI — backend locks exist; do not mutate Revision 1 |
| Gate A | Remains paused |

### Native Signing manager QA pass 3 (2026-09-23; PR #46)

**Status:** Development-only. Production remains OFF/untouched. Do not merge until Lee re-QAs Preview Signing.

| Item | Result |
|------|--------|
| Preview Signing | Manager action near header + Readiness; renders selected Draft source snapshots with Signature/Initials/Date Signed overlays |
| Preview evidence | Non-evidentiary — no revision/version/credential/work item created |
| Field placement edit | Backend upsert/remove exist; manager UI still only **Add default fields** (fixed coords) — visual place/move/resize remains a pre-production gap (visual placement shipped 2026-09-23; Add default fields removed 2026-10-08) |
| Banner copy | Removed general representative-support and typed-adoption banners from Signings list/detail |
| Gate A | Remains paused |

### Native Signing manager QA pass 2 (2026-09-22; PR #46)

**Status:** Development-only UX/product reconciliation. Production remains OFF/untouched. Do not merge until Lee re-QAs.

| Item | Result |
|------|--------|
| Product terminology | User-facing UI uses Signing/Signings; “Native Signing” reserved for internal architecture. Admin → **Signings enabled**. |
| Packet → Create Signing | Owner-only retained. Create action shown only when `packets.owner_user_id` matches the current user (avoids predictable FORBIDDEN). |
| Documents section | Add documents + picker + current Documents list are one continuous Draft section; **Remove document** via Draft path. |
| Add entire packet | Remaining eligible Packet Forms via existing Draft snapshot path; no duplicates; source-packet and standalone modes. |
| Readiness / Send copy | Direct ready/not-ready status language; concise Send confirmation (no representative prose). |
| In Progress ops | Manager panel: delivery status, Resend / Replace / Revoke signing link (no bearer secrets). |
| Copy recipients | Still COMPLETE-only (architectural: add issues completed-package credential + delivery). Pre-Complete config deferred. |
| Pre-first-mark amendment | Backend locks exist; manager amendment UI still missing — next focused PR before production. |
| Gate A | Remains paused |

### Native Signing manager QA follow-up (2026-09-21; in progress on feat/native-signing-manager-qa)


**Status:** Development-only UX/product reconciliation before Gate A. Production remains OFF/untouched.

| Item | Result |
|------|--------|
| Representative signing | Restored as first-class initial-release model (stated capacity; no authority validation). Removed incorrect personal-capacity-only notice. |
| Migration | `20260921200000_native_signing_representative_capacity.sql` applied on **dev** only (21 Native Signing migrations total). |
| Packet → Create Signing | Packet detail **Create Signing** imports eligible Packet Forms + transaction parties |
| Participant removal | Draft **Remove participant** via existing Stage 3 delete path |
| Activated pre-freeze removal | Still unsupported end-to-end (document as follow-up UX gap) |
| Add document | Root cause: picker filtered `packet_forms.status='AVAILABLE'` instead of `ACTIVE` + `availability_state='AVAILABLE'` — fixed |
| Complete list visibility | List now also includes `original_sender_user_id` candidates |
| Signing Controls | Plain-language posture + worker recovery copy |
| User-facing Draft wording | Primary actions say **Create Signing** / **Prepare Signing**; lifecycle badge may still say Draft |
| Gate A | Remains paused pending Lee re-QA |

### Native Signing local development QA enablement (2026-09-21)

**Status:** Local/dev only. `.env.local` sets `NATIVE_SIGNING_ENABLED=true` and `SIGNING_EMAIL_SANDBOX=true` (gitignored). Production remains OFF/untouched.

| Item | Result |
|------|--------|
| Manager entry | Feature-gated **Signings** nav → `/signings` list + Create Draft |
| Detail | `/signings/[signingId]` dashboard + Draft prep panel + Send / Begin In-Person |
| Admin | `/admin/signing-controls` remains system visibility + Run Worker Now |
| Email | Sandbox on — no real Resend delivery from local Send |
| Production | Untouched |

**Recommended next:** Lee visual/functional Native Signing walkthrough in development before Gate A.

Harbaugh Forms is **live** for controlled **Lee-only** production use on `https://forms.harbaughrealestate.com`.

### Native Signing production rollout checkpoint (2026-09-21; audit only)


**Status:** Read-only checkpoint on `main` `fa669c4` (PR #45 squash `01ce26d`). **No production mutation.** **No code blocker remains** before Gate A.

| Item | Result |
|------|--------|
| Code blocker | **None** — bearer transport, Cron `*/2`, manual worker, readiness/migrate-plan helpers are merged |
| Prod readiness `--target=prod` | Refuses when local env points at dev (`ewxsxwzezhkeawnjvigx` ≠ `eetonalyyyssvkyfdoxh`) — correct fail-closed; does not mutate |
| Migrate helper | Dry-run planning OK; `--execute` intentionally refused |
| Remaining blockers | CONFIGURATION + LEGAL/CONTENT + OPERATIONAL (migrations, suspend+bump, secrets, Cron, Resend/DNS/From, site URL, disclosure, backup, security pass, synthetic Signing, deliberate enablement) |
| In-person residual | Classification B retained (not a production enablement blocker) |
| Production | Untouched |

**Gates:** A backup/preflight → B migrate+suspend+bump → C secrets/deploy/email/disclosure → D synthetic Signing → E first real client (Lee approval).

### Native Signing bearer-link transport + Pro Cron recovery (2026-09-21; merged)

**Status:** **Code merged to `main`.** Development code only. **Default-off feature gate still required.** **No production enablement, migrations, secrets, Cron activation, Resend, disclosure, or domain promotion.**

| Item | Result |
|------|--------|
| PR | [#45](https://github.com/leeharbaugh/harbaugh-forms/pull/45) squash-merged `2026-09-21T21:02:51Z` → `main` `01ce26d` (from reviewed `6c9f813`) |
| Feature branch | `feat/native-signing-bearer-transport` deleted after merge |
| Invitation URL | `{base}/sign/{credentialUuid}#{rawSecret}` — path is nonsecret public UUID only |
| Completed-package URL | `{base}/sign/completed/{credentialUuid}#{rawSecret}` |
| Exchange | Client fragment bootstrap → `POST /api/sign/entry-exchange` or `POST /api/sign/completed-package-exchange` → existing HttpOnly sessions → clean `/sign/continue` or `/sign/package` |
| GET landings | Minimal bootstrap pages; **never** authenticate from path alone |
| Legacy path bearers | Old `/sign/<43-char-token>` links fail closed (not a UUID); re-issue invitations/package links in dev after deploy |
| Cron declaration | `vercel.json` schedule `*/2 * * * *` (Pro; **recovery sweep ≤2 min**; primary path remains inline invite + `kickSigningWorkProcessing`) |
| Run Worker Now | Global Admin only on `/admin/signing-controls` → `processSigningWorkBatch` (batch 5); honors feature/work suspension; admin audit `signing_worker_manual_run` |
| Bearer-path logging (emailed links) | **Closed** for participant and completed-package email links — path/query UUID-only; secrets in fragment + POST body; Vercel Runtime/Drains do not auto-log POST bodies |
| Residual | `/sign/in-person/[token]` path-bearer — **acceptable controlled residual / classification B** (supervised, ~15 min, not emailed; not a production blocker) |
| Production migrations | **Not applied**; production `eetonalyyyssvkyfdoxh` remains unlinked/untouched |
| Production Native Signing | **OFF**; no secrets/Cron env/Resend/disclosure enablement from this merge |
| Production Vercel | Merge Ready deployment `dpl_57Rq5QCAkxnasy9tgzScY2BSHcPL` / `3bgi907yf` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` / `oh3z3x7r5`; Auto-assign Custom Production Domains remains disabled |

**Hard production blockers (enablement) remaining:** 20 migrations + suspend/bump; secrets; counsel disclosure; Resend/site URL; feature remains OFF until deliberate enablement. Emailed bearer-path logging mitigation is done for invitation/package links.

**Recommended next:** Begin **Gate A** production rollout preparation (backup/checkpoint verification and final production migration preflight). Do **not** execute migrations until Lee explicitly approves.

### Native Signing production-readiness scaffolding (2026-09-21; merged)

**Status:** **Code merged to `main`.** Development-only scaffolding. **Default-off feature gate still required.** **No production enablement, migrations, secrets, Cron activation, Resend, or disclosure rollout.** Emailed bearer-path logging was a hard enablement blocker at merge time; transport hardening is the follow-on stage above.

| Item | Result |
|------|--------|
| PR | [#44](https://github.com/leeharbaugh/harbaugh-forms/pull/44) squash-merged `2026-09-21T19:01:16Z` → `main` `3ac16c9` (from reviewed `345fed3`) |
| Feature branch | `feat/native-signing-production-readiness` deleted after merge |
| Cron route | `GET /api/internal/cron/signing-worker` — `Authorization: Bearer CRON_SECRET` → `processSigningWorkBatch` (batch 5) |
| Cron declaration (at merge) | `vercel.json` schedule `0 14 * * *` (Hobby daily **sweep**); superseded on transport branch by Pro `*/2 * * * *` |
| Request-driven kick | Finish / Retry Finalization / Resend / Replace / Add Copy → `after()` → same batch processor (kick limit 10); durable queue remains authoritative if kick fails |
| Invitation latency | Send/Begin still delivers invitations **inline** via `deliverEnqueuedParticipantInvitations` |
| Worker feature-OFF | `FEATURE_DISABLED` — no claim/process; queue intact |
| Controls remain distinct | feature / work_suspended / access_suspended+epoch |
| Readiness validator | `validate:native-signing-production-readiness --target=dev\|prod` (read-only; ref-guarded; `vercel.json` ≠ live Cron proof) |
| Migrate helper | `plan:native-signing-production-migrate` dry-run; execute unimplemented |
| Ops UI | Completed-package panel only on COMPLETE (or failed-finalization retry); `/admin/signing-controls` read-only at merge (transport branch adds Run Worker Now) |
| DRAWN | Server reject `DRAWN_MARK_UNSUPPORTED` at adopt |
| Capacity notice | Personal-capacity / typed-only on Draft + Send confirm (warning only; no entity participant type) |
| Bearer path logging (at merge) | Hard production-enablement blocker for emailed links — addressed by transport stage above |
| Production migrations | **Not applied**; production `eetonalyyyssvkyfdoxh` remains unlinked/untouched |
| Production Vercel | Merge Ready deployment `dpl_8oWzhXn8qYfQvgErsMQfk8hoL8Z6` / `606elo9tg` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` / `oh3z3x7r5`; Auto-assign Custom Production Domains remains disabled |

**Hard production blockers (enablement):** 20 migrations + suspend/bump; secrets; counsel disclosure; Resend/site URL; feature remains OFF until deliberate enablement.

**Recommended next:** See bearer-link transport stage above.

### Native Signing production-readiness design audit (2026-09-21, read-only)

**Status:** Audit complete — findings incorporated into scaffolding above. Baseline `main` bookkeeping `b074d7f`; recovery-access squash `cd63d26`.

**Migration inventory (authoritative):** **20** `native_signing*.sql` files (prior “19” estimate superseded). Stage 2 has no migration. First unapplied on production (once linked): `20260914200000_native_signing_stage1_foundation.sql`. Last pre-Signing migration: `20260913200000_scope_brokerage_settings_to_organization.sql`. No post-recovery unrelated migrations.

**Safe post-migrate controls posture (before feature on):** `work_suspended=true` + `access_suspended=true` + fresh bumped production access epoch. Do **not** rely on `20260920180000` existing-row seed (`access_suspended=false`); immediately suspend+bump after that migration applies.

**Control roles (durable):**
| Control | Responsibility |
|---------|----------------|
| `NATIVE_SIGNING_ENABLED` | Product creation / workspace Signing UI / `/sign/*` route entry / worker permission (exact `"true"`) |
| `work_suspended` / `SIGNING_WORK_SUSPENDED` | Parks finalization, combined, invitation, completed-package workers |
| `access_suspended` / `SIGNING_ACCESS_SUSPENDED` + `access_epoch` | Denies external bearer/session auth; parks invitation/package email |

**Hard blockers before production enablement:**
1. Apply all 21 Native Signing migrations to production (with immediate recovery suspend+bump).
2. Install secrets: event-chain HMAC, participant wrap, completed-package wrap, worker secret, `CRON_SECRET`; set `NEXT_PUBLIC_SITE_URL`; Resend From/domain.
3. Counsel-approved disclosure with `is_production_ready=true`.
4. ~~Resolve emailed bearer-path platform logging~~ — closed on transport branch (UUID path + fragment secret); residual in-person path-bearer remains documented.
5. Focused manual security pass; unique Vercel URL then promote (auto-assign custom domains stays disabled).

**Genuine Lee decisions remaining:** (1) Signing email From/domain identity; (2) disclosure approval source/process; (3) confirm typed-only / personal-capacity-only first rollout.

### Native Signing recovery credential/session access gate (2026-09-20; merged 2026-09-21)

**Status:** **Code merged to `main`.** Development migrations applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** **No production enablement, Cron, secrets, Resend, or disclosure rollout.** Completes the non-authorizing half of the approved recovery decision (work suspension already existed).

| Item | Result |
|------|--------|
| PR | [#43](https://github.com/leeharbaugh/harbaugh-forms/pull/43) squash-merged `2026-09-21T15:02:08Z` → `main` `cd63d26` (from reviewed `bd613a3`) |
| Feature branch | `feat/native-signing-recovery-access` deleted after merge |
| Migrations (dev) | `20260920180000_native_signing_recovery_access.sql` + `20260920190000_native_signing_recovery_access_controls_guard.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; production remains unlinked/untouched |
| Access gate | `signing_system_controls.access_suspended` **OR** `SIGNING_ACCESS_SUSPENDED=true`; missing controls row = deny |
| Access epoch | Stamped onto credentials/sessions/handoffs at issuance; immutable on those rows; bump invalidates prior bearers |
| Epoch anti-rollback | Retired epochs in `signing_access_epoch_history`; controls epoch cannot be restored to a retired value; controls row cannot be deleted |
| Pre-migration rows | Backfilled to sentinel `pre-recovery-access-v0` (fail closed) |
| Dev seed caveat | `20260920180000` sets existing default row `access_suspended=false` for active development; **production apply must immediately suspend + bump epoch before any enablement** |
| Email workers | Invitation + completed-package park/requeue on access suspension; finalization/combined do **not** block on access suspension alone |
| Device-lock recovery | `/sign/unavailable` clears entry/ceremony/handoff/package/device-lock cookies; return-to-agent/ceremony forbidden → unavailable |
| Work suspension | Unchanged (`work_suspended` / `SIGNING_WORK_SUSPENDED`) |
| Production Vercel | Merge Ready deployment `dpl_9NBku1spZRNznq9Be63BAQCzaB4Y` / `ozc8enchb` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment; Auto-assign Custom Production Domains remains disabled |
| Validators | `validate:native-signing-recovery-access-dev`; `test:native-signing-recovery-access` |

**Deferred:** production enablement; production worker cron/secrets/Resend; production recovery migrations; drawn evidence v2; representative signing; polished delivery UI; provider webhooks; DAST.

**Recommended next:** Re-baseline the merged recovery-access repository and prepare the production-readiness implementation/design stage. Do not apply production migrations or configure production Native Signing yet.

### Native Signing completion delivery + copy recipients (2026-09-19; merged 2026-09-20)

**Status:** **Code merged to `main`.** Development migration applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** **No production enablement, drawn UI, or polished manager delivery UX.** Completed-package delivery (account-free links), copy recipients, purpose-separated credentials/sessions, durable worker dispatch, and recovery work suspension are implemented on development.

| Item | Result |
|------|--------|
| PR | [#42](https://github.com/leeharbaugh/harbaugh-forms/pull/42) squash-merged `2026-09-20T15:29:44Z` → `main` `f68d8bb` (from reviewed `4275ae8`) |
| Feature branch | `feat/native-signing-completion-delivery` deleted after merge |
| Migration (dev) | `20260919180000_native_signing_completion_delivery.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; production remains unlinked/untouched |
| Delivery policy (v1) | Account-free **links only** (attachments deferred; channel column reserved) |
| Credentials | `signing_completed_package_credentials` — hash auth + purpose-separated wrap for same-link resend; soft-remove copy recipient revokes access |
| Sessions | Bearer → HttpOnly `hf_signing_completed_package` (Path `/sign/package`, 60 min) → `/sign/package` |
| Copy recipients | `signing_copy_recipients` soft-remove; post-Complete manage via `canManageCompletedSigningOperations` |
| Fan-out | After Complete: enqueue `DELIVER_COMPLETED_PACKAGE` (never blocks Complete) |
| Worker | POST `/api/internal/signing-worker` + `x-signing-worker-secret`; batch claim for finalize/combined/delivery/invitation |
| Recovery gate | `signing_system_controls.work_suspended` or `SIGNING_WORK_SUSPENDED=true` (workers); credential/session access gate implemented separately (see recovery access section above) |
| Drawn | Still typed-only UI; finalizer fail-closed on DRAWN |
| Production Cron/keys/Resend | **Not configured** |
| Production Vercel | Merge created Ready deployment `dpl_3PJ1TFZdC8YbhGwF85BDDh4Dda6H` / `l1xx1uw19` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment; Auto-assign Custom Production Domains remains disabled |
| Validators | `validate:native-signing-completion-delivery-dev`; `test:native-signing-completion-delivery` |

**Deferred:** production enablement; production worker cron/secret/completed-package wrap keys/Resend; email attachments; drawn evidence v2; representative signing; polished delivery UI; provider webhooks; DAST.

**Recommended next:** After recovery access gate merge, production readiness scaffolding — do not begin production enablement until an explicit prompt is issued.

### Native Signing Stage 6 — finalization (2026-09-18; merged 2026-09-19)

**Status:** **Code merged to `main`.** Development migrations applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** **No production enablement or polished TC UX.** Completed-PDF finalization, one immutable audit certificate, protected event chain, and optional combined package are implemented on development. Completion delivery is separately merged (see above).

| Item | Result |
|------|--------|
| PR | [#41](https://github.com/leeharbaugh/harbaugh-forms/pull/41) squash-merged `2026-09-19T18:06:20Z` → `main` `1b86aa8` (from reviewed `4c89cc5`) |
| Feature branch | `feat/native-signing-stage-6-finalization` deleted after merge |
| Migrations (dev) | `20260918160000_native_signing_stage6_finalization.sql`; `20260919120000_native_signing_stage6_completed_at_immutability.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; production remains unlinked/untouched |
| Work-item lease | `claimed_by` / `claimed_until` / `processing_started_at` on `signing_work_items` |
| Finalization | `FINALIZE_SIGNING` worker: READY/FAILED → IN_PROGRESS → VERIFIED + lifecycle `COMPLETE`; Complete-then-`SIGNING_COMPLETED` with idempotent repair |
| Completed PDFs | Signing-specific renderer from prepared versions + ACCEPTED placements only; DRAWN fail-closed until richer evidence schema |
| Audit certificate | Exactly one verified `AUDIT_CERTIFICATE` per Signing + frozen revision; sequence boundary before Complete |
| Event chain | HMAC-SHA-256 keyring (`SIGNING_EVENT_CHAIN_KEY_*`); genesis/checkpoint; protected append; MAC-covered `eventOccurredAt` |
| Artifact reads | `canReadCompletedSigningArtifacts` is COMPLETE-only (not Cancelled/Declined) |
| Combined PDF | Optional `GENERATE_COMBINED_PACKAGE` after Complete; failure cannot block Complete |
| Retry | Primary / co-agent / TC / ORG_ADMIN via `requestFinalizationRetryWithActor` |
| Production Vercel | Merge created Ready deployment `dpl_F9h6ybtjXVMeJ4LjbiUDvkbryyHE` / `iyxfqjpn3` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` (`oh3z3x7r5`); Auto-assign Custom Production Domains remains disabled |
| Validators | `validate:native-signing-stage6-dev`; `test:native-signing-stage6` |

**Deferred after Stage 6 (partially addressed by completion-delivery merge):** production rollout/enablement; reminders; representative signing model; drawn-mark evidence schema upgrade (UI remains typed-only; server DRAWN accept + finalizer fail-closed); polished TC UI; admin artifact remediation; authenticated DAST; external timestamp anchoring; full restore credential/session gate; durable production worker scheduling/secrets.

**Recommended next:** Re-baseline after recovery-access merge and prepare production-readiness scaffolding (keys/cron/Resend/docs + recovery suspend+bump checklist). Do not begin production enablement or drawn-signature implementation until an explicit prompt is issued.

### Native Signing pre-production blocker audit (2026-09-20, read-only)

**Status:** Audit only — no schema/code/production changes. Current `main` bookkeeping HEAD `5a841ff`; completion-delivery squash `f68d8bb`.

**Hard blockers before any production Native Signing enablement:**

1. ~~Recovery **credential/session access gate**~~ — merged to `main` `cd63d26` (reviewed `bd613a3`); still must be included in production migration plan with immediate suspend+bump after apply.
2. Production Native Signing migrations (Stages 1–6 + TC + completion delivery + recovery access) not applied.
3. Production secrets/config: event-chain HMAC, participant wrap, completed-package wrap, worker secret, `NEXT_PUBLIC_SITE_URL`, Resend, feature gate still off.
4. Production worker scheduling (no `vercel.json` cron; worker route is POST-only so Cron needs an authenticated GET→batch adapter).
5. Counsel-approved electronic-signing disclosure marked `is_production_ready` (seeded text is explicit development placeholder; production runtime fails closed).

**Hard blockers before external participant use (after schema/keys exist):** production Resend From/domain; synthetic then Lee-owned email smoke; feature-on with work still deliberately controlled; first controlled Signing plan.

**Strong pre-production requirements:** minimal delivery/ops UI or documented ops path for copy/resend/replace/revoke after Complete; stuck-work visibility; backup + restore runbook tying suspension + access epoch; focused manual security pass; Vercel unique-URL then promote pattern.

**Can follow controlled rollout:** provider webhooks (ACCEPTED ≠ inbox); polished TC Settings UI; DAST breadth; package Close UX; attachments; delivery-contact override; monitoring polish.

**Optional later / case-specific:** drawn v2 (typed-only ships); representative signing (product-approved model exists, unimplemented — blocks representative cases only); external timestamping.

**Recommended next implementation stage:** **B — Production-readiness scaffolding** (cron adapter, secrets inventory, disclosure publication path, ops checklist including recovery suspend+bump after migrate). Do not apply production Native Signing migrations or enable the feature until an explicit prompt.

**Recommended full sequence:** ~~recovery access gate~~ → production readiness scaffolding (cron adapter, secrets inventory, disclosure publication path, ops checklist) → focused pre-production security → controlled Lee-only production enablement → representative signing as needed → drawn v2 later.

### Transaction Coordinator / operator authority foundation (2026-09-18)

**Status:** **Code merged to `main`.** Hybrid `signing_operator_delegations` + `signing_operator_associations`; create-on-behalf splits creator vs responsible PRIMARY; honest `TRANSACTION_COORDINATOR` event attribution; Cancel; historical read after revoke; provenance immutability; revoke releases TC amendment locks. Development migrations applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** Stage 6 finalization is separately merged (see above). Production Native Signing remains unavailable (no Native Signing schema there).

| Item | Result |
|------|--------|
| PR | [#40](https://github.com/leeharbaugh/harbaugh-forms/pull/40) squash-merged `2026-09-19T01:14:28Z` → `main` `5ec0b97` (from reviewed `df32ab5`) |
| Feature branch | `feat/native-signing-tc-authority` deleted after merge |
| Migrations (dev) | `20260917150000_native_signing_tc_operator_authority.sql`; `20260918120000_native_signing_tc_provenance_immutability.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; prod still has no Native Signing schema |
| TC model | Persistent many-to-many delegations + Signing-scoped operator associations; `signing_agent_associations` remain PRIMARY/CO_AGENT only |
| Create-on-behalf | Creator = TC; PRIMARY/`original_sender_*` = responsible User; operator association = TC |
| Actor precedence | PRIMARY → CO_AGENT → TRANSACTION_COORDINATOR → ORG_ADMIN |
| Ceremony | TC manage never authorizes participant ceremony writes |
| Production Vercel | Merge created Ready deployment for `5ec0b97` (`harbaugh-forms-74yck7g2v…`) — **not promoted** to custom domains |
| Live domains | Remain on previously approved production deployment (auto-assign custom production domains disabled) |

**Deferred:** polished TC Settings/team UI; production Native Signing enablement.

### Native Signing Stage 5 — participant ceremony (2026-09-17)

**Status:** **Code merged to `main`.** Development migrations applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** **No completed-PDF finalization, audit certificate, reminders, copy recipients, or production enablement.** Production Native Signing remains unavailable (no Stage 1–5 schema there).

| Item | Result |
|------|--------|
| PR | [#39](https://github.com/leeharbaugh/harbaugh-forms/pull/39) squash-merged `2026-09-17T21:13:11Z` → `main` `8c18c7d` (from reviewed `d950f6b`) |
| Feature branch | `feat/native-signing-ceremony` deleted after merge |
| Migrations (dev) | `20260917120000_native_signing_ceremony_foundation.sql`; `20260917130000_native_signing_ceremony_disclosure_fingerprint.sql`; `20260917140000_native_signing_ceremony_device_handoff_lock.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; prod still has no Stage 5 ceremony tables / no production Native Signing enablement |
| Session model | **Model B** — Stage 4 `hf_signing_entry` is pre-ceremony only; after **I am [Name]** authority is `hf_signing_ceremony` / `signing_browser_sessions` |
| One-active-session | Unique partial index + transactional supersession; old tab gets `SESSION_SUPERSEDED` |
| Presence | `signing_participant_presence_leases` begin only after affirmation; heartbeat renews lease only |
| Inactivity | 60 minutes from last meaningful activity; heartbeat does not extend inactivity |
| Pre–I am UI | Participant name, sending agent, brokerage, optional Signing title; no docs/PDF/progress |
| Consent evidence | `signing_consent_disclosure_versions` + participant `consent_disclosure_version_id` / `consent_content_sha256`; timeout does not re-prompt when version unchanged |
| Full names | Free-form display name (no first/middle/last schema); multi-middle, hyphenated, apostrophe, prefix/suffix supported |
| Mark locking | Per participant + mark type; typed Signature exact match; typed Initials suggested and editable until first use; package freeze remains global on first accepted mark |
| Date Signed | Linked automatic date follows Signature remove/replace with fresh acceptance time |
| Finish vs Complete | Last Finish sets `finalization_condition=READY` + enqueues `FINALIZE_SIGNING` work item; lifecycle stays `IN_PROGRESS` (not `COMPLETE`) |
| Decline | Whole-Signing terminal `DECLINED` with confirmation; ends sessions/leases |
| In-person | `signing_in_person_handoffs` + `/sign/in-person/{token}` → same pre-affirm / ceremony model |
| Shared-device isolation | HttpOnly `hf_device_handoff_lock` + proxy redirect; readable companion `hf_device_handoff_active`; private workspace `Cache-Control: no-store`; `pageshow`/bfcache guard → `/sign/return-to-agent`; handoff/unlock use `location.replace`; path allowlist uses `/sign` segment boundaries so `/signings` stays blocked |
| Device-lock scope | **Browser/device cookie scoped** (not account-global); second independent device remains usable |
| Browser/RLS | All new ceremony tables deny-by-default + FORCE RLS |
| Production Vercel | Merge created Ready deployment `dpl_D4CZgESYkyiVkxQoghgnXgtvHy4o` / `9i5ao5ynn` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` (`oh3z3x7r5`); Auto-assign Custom Production Domains remains disabled |
| Tests | Pre-merge on `d950f6b`: `test:native-signing-ceremony` 60/60; Stage 1–4 green; `validate:native-signing-ceremony-dev` green on `ewxsxwzezhkeawnjvigx`; audit 0; tsc; ESLint; `git diff --check`; `build:validate` |

**Settled ceremony decisions (documented before implement):** Model B sessions; one active ceremony session; presence after I am; pre-affirmation disclosure; meaningful-activity inactivity; consent resume after timeout; mark-type locking; Date Signed follows Signature; typed **Signature** exact match without OCR; typed **Initials** suggested and editable until first use; multi-participant names without truncation; in-person **device handoff lock** + **Return-to-Agent** unlock (password re-verify; not finalization); production refuses non-`is_production_ready` disclosure via `assertProductionDisclosureReady`; consent version+fingerprint evidence; shared-device Back/bfcache isolation via no-store + lifecycle guard.

**Return-to-Agent / shared-device residual limitations:** Not OS kiosk mode; does not disable browser chrome or prevent a determined local attacker with physical access; bfcache/history isolation relies on no-store headers, history.replace on handoff/unlock, and a client `pageshow` guard that leaves restored workspace pages when the companion flag is set (HttpOnly lock remains authoritative on fresh requests). Unlock requires the issuing agent session + password re-verify. Device-lock TTL is **240 minutes** (independent of the shorter handoff entry-token TTL).

**Still deferred after this stage:** completed signed PDFs, audit certificate generation, finalization worker beyond pending/enqueue, reminders, overdue, copy recipients, completed-package delivery, admin integrity remediation, production migrations/enablement, drawn-mark UI surface (server accepts drawn paths; typed path is the shipping UI).

**Recommended next:** Await an explicit Native Signing finalization design/implementation prompt. Do not begin finalization or production enablement. Do not promote Vercel.


### Native Signing Stage 4 — Draft source snapshots + activation foundation (2026-09-16)

**Status:** **Code merged to `main`.** Development migrations applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** **No participant signature/initials ceremony, Finish Signing, finalization, or production enablement.** Production Native Signing remains unavailable (no Stage 1–4 schema there).

| Item | Result |
|------|--------|
| PR | [#38](https://github.com/leeharbaugh/harbaugh-forms/pull/38) squash-merged `2026-09-16T22:17:02Z` → `main` `751dde6` (from reviewed `b10a38d`) |
| Feature branch | `feat/native-signing-stage-4` deleted after merge |
| Migrations (dev) | `20260915160000_native_signing_stage4_draft_snapshots_activation.sql`; `20260915161000_native_signing_stage4_credential_wrap.sql`; `20260915162000_native_signing_stage4_wrap_key_version.sql`; `20260915163000_native_signing_stage4_entry_sessions.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; prod still has no `signing_*` tables / no `signing-artifacts` / no `NATIVE_SIGNING_ENABLED` / no wrap keys |
| Draft source snapshots | `signing_draft_source_snapshots`: exact source PDF in `signing-artifacts` + `field_views_json` + `annotations_json` + `content_fingerprint`; selected via `signing_documents.selected_draft_source_snapshot_id`. Immutable preparation history — **not** evidentiary `signing_document_versions` |
| Drift | Server fingerprint of live render inputs vs selected snapshot; `CURRENT` / `SOURCE_CHANGED` / `SOURCE_UNAVAILABLE`; Keep Current acknowledges one live fingerprint; Update to Latest inserts a **new** snapshot |
| Re-include | Preserves selected Draft snapshot; surfaces Source Changed if live drifted; no silent refresh |
| Prepared PDF | Promotion/activation renders from selected Draft snapshot (not live `packet_form`); snapshot bytes are hash-verified before rendering and fail closed |
| Dashboard / readiness | `/signings/[signingId]` + derived preflight (never a Ready lifecycle state) |
| Activation | Common `activateSigningWithActor` (`REMOTE_SEND` \| `IN_PERSON`); idempotency via `signing_operation_idempotency`; Revision 1 + credentials then Draft → In Progress |
| Credentials | `signing_participant_credentials`: `token_hash` verifier (authentication never decrypts) + server-only `token_wrapped` for invitation retry, AAD-bound to `credentialId\|signingId\|participantId\|wrapKeyId` and stamped with `wrap_key_id`; unusable until In Progress |
| Credential wrap key | **Dedicated and required:** `SIGNING_CREDENTIAL_WRAP_KEY_ID` + `SIGNING_CREDENTIAL_WRAP_KEY`, optional decrypt-only `SIGNING_CREDENTIAL_WRAP_PREVIOUS_KEYS`; **no Supabase-key fallback**; missing/malformed fails closed. Not configured in production |
| Delivery | Outbox `signing_work_items` + instructions/attempts; email failure does not undo activation; IN_PERSON skips invitation emails |
| Entry exchange | `/sign/{token}` Route Handler validates the credential, creates a `signing_entry_sessions` row, sets `hf_signing_entry` (HttpOnly, Secure, SameSite=Lax, Path=/sign, 30 min), 303 → `/sign/continue`; all failures are a bare 404 |
| Entry shell | `/sign/continue` re-validates the cookie session (unexpired, unrevoked, In Progress, credential still current); “I am [Name]” disabled; ceremony pending |
| Referrer / caching | `/sign/:path*` sends `Referrer-Policy: no-referrer`, `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow` |
| Object-key namespaces | Preparation history `.../draft-snapshots/{id}/source.pdf` vs evidence `.../versions/{id}.pdf`, with `isDraftSourceObjectKey()` / `isPreparedVersionObjectKey()` predicates |
| Browser/RLS | Stage 4 tables (including `signing_entry_sessions`) deny-by-default + FORCE RLS; grants revoked |
| Production Vercel | Merge created Ready deployment `dpl_TCezQbmLTEhnYVdkqUGJxq3n6SyZ` / `3ngjvvg09` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` (`oh3z3x7r5`); Auto-assign Custom Production Domains remains disabled |
| Tests | Pre-merge: `test:native-signing-stage4` 50/50; Stage 1 13; Stage 3 11; validators Stage 1–4 green on reviewed `b10a38d` |

**Architecture/security review fixes (included in merge via `b10a38d`):**

1. **Dedicated wrapping key.** Credential wrapping no longer falls back to `SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY`. Purpose-separated key + `wrap_key_id` + previous decrypt-only keys for rotation.
2. **AAD row binding.** Ciphertext bound to `credentialId|signingId|participantId|wrapKeyId`. Envelope `v2.`.
3. **Draft snapshot vs evidence.** Immutable snapshot bytes are preparation history, not evidentiary versions. Distinct Storage namespaces.
4. **Token exchange.** `/sign/{token}` → HttpOnly entry session → `/sign/continue`.
5. **Retention.** Superseded Draft snapshots retained as preparation history until a later policy; evidence-free document hard-delete cleans snapshot rows/objects.
6. **Stage 3 validator Stage 4-aware.** Update to Latest before version-change promotion; cleanup clears Stage 4 snapshot pointers/objects.

**Still absent (next stage / later):** participant Signature/Initials ceremony, Finish Signing, Decline UX, amendment lock UI, reminders, completed PDFs/audit certificate, completion emails, copy recipients, admin integrity UI, protected-key event chain, Draft-snapshot retention policy, production enablement.

**Recommended next:** Await an explicit participant-ceremony design/implementation prompt. Do not begin that stage. Any environment that activates a Signing must set `SIGNING_CREDENTIAL_WRAP_KEY_ID` and `SIGNING_CREDENTIAL_WRAP_KEY` before enablement.

### Native Signing Stage 3 — Draft preparation + activation-snapshot primitives (2026-09-15)

**Status:** **Code merged to `main`.** Development migrations applied to `harbaugh-forms-dev` only. **Default-off feature gate still required.** **No Send / Begin In-Person Signing / ceremony UI / credentials / email / production enablement.** Production Native Signing remains unavailable (no Stage 1 schema there).

| Item | Result |
|------|--------|
| PR | [#36](https://github.com/leeharbaugh/harbaugh-forms/pull/36) squash-merged `2026-09-15T19:02:58Z` → `main` `cbc593c` (from reviewed `bf949a1`) |
| Feature branch | `feat/native-signing-stage-3` deleted after merge |
| Migrations (dev) | `20260915120000_native_signing_stage3_draft_preparation.sql`; `20260915130000_native_signing_stage3_draft_document_inclusion.sql`; `20260915140000_native_signing_stage3_draft_display_order_partial.sql` applied to `ewxsxwzezhkeawnjvigx` |
| Production migrations | **Not applied**; prod still has no `signing_*` tables / no `signing-artifacts` / no `NATIVE_SIGNING_ENABLED` |
| Draft model | Mutable `signing_documents` (+ display metadata + `included_in_draft`), `signing_participants`, and new `signing_draft_fields`; revision-scoped `signing_fields` remain immutable evidence |
| Draft ops | Trusted server document add/remove/reorder/metadata; participant add/update/remove; Signature/Initials/DATE_SIGNED draft fields; Stage 3 server actions authorize-then-elevate |
| Prepared PDF | `renderPreparedPacketFormPdf` reuses `getFilledPacketFormPdfBytes` / Fill Form pipeline; stale `update_date` guard; ceremony marks not applied |
| Document versions | `ensurePreparedDocumentVersion`: render → SHA-256 → opaque Storage key → upload/verify → insert; same-document reuse only; mismatch fails closed |
| Package promotion | Internal `promotePackageRevisionFromDraftWithActor` only (not browser-exported): prepare versions first, draft fingerprint TOCTOU checks, complete revision snapshot, advance `current_package_revision_id` last; incomplete revision abandoned; pointer rollback is CAS-scoped to this promotion only |
| Browser/RLS | Stage 1 deny-by-default preserved; `signing_draft_fields` deny + FORCE RLS + grants revoked |
| Production Vercel | Merge created Ready deployment `dpl_7csiAdX8pP61MBR6AyB6vJkw7j4P` / `13rpdi82n` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` (`oh3z3x7r5`); Auto-assign Custom Production Domains remains disabled |
| Tests | Pre-merge review on `bf949a1`: `test:native-signing-stage3` 11/11; `validate:native-signing-stage3-dev`; Stage 1–2 tests/validators; R3/R5/R7/R8/R9/R10 + annotation-auth + secure-publish + PDF regressions; `npm audit --omit=dev` 0; `tsc`; Stage 3 ESLint; `git diff --check`; `build:validate` |

**Draft preparation representation:**

* Logical documents: `signing_documents` (mutable Draft inclusion via `included_in_draft`; soft-exclude after versions/revision history exist).
* Participants: `signing_participants` (Signing-owned name/email/role; optional User/Contact links).
* Signer fields: **`signing_draft_fields`** (additive) — not `signing_fields`.
* Ordinary Draft editing creates **no** `signing_document_versions` and **no** `signing_package_revisions`.
* **Approved product model (documentation 2026-09-15):** adding a document selects a Signing-owned **Draft source snapshot** that must remain stable if the live `packet_form` later changes; Keep Current / Update to Latest is explicit; activation renders the selected Draft snapshot, not live form drift. That Draft source snapshot is preparation state—not a `signing_document_version`, not a package revision, and not Revision 1.

**Stage 3 implementation gap vs approved Draft source-snapshot model:**

* **Closed by Stage 4 (merged to `main` via PR #38).** Stage 3 historically stored only live `source_packet_form_id` and rendered the current `packet_form` at promotion. Stage 4 adds reproducible Draft source snapshots, drift detection, Keep Current / Update to Latest, and snapshot-based promotion/activation.

**Immutable activation-snapshot machinery (internal only):**

* Exact prepared PDF bytes + SHA-256 fingerprint + private `signing-artifacts` objects.
* Same-logical-document version reuse; no cross-document hash dedupe.
* Integrity verification preserves expected hash and fails closed for promotion/reuse.
* Complete package revision freeze (documents/versions, participants, evidence `signing_fields`, pointer advance).

**Explicitly still unavailable on `main` (Stage 4+):** reproducible Draft document source snapshots; source-change detection + Keep Current / Update to Latest; Signing dashboard readiness/preflight; common activation; participant credentials + dedicated credential wrap key; delivery outbox; `/sign` entry exchange and shell; ceremony; production enablement. See Stage 4 section above for the feature-branch implementation.

**Recommended next:** Review/merge Stage 4 when ready; do not begin the ceremony stage until an explicit prompt.

### Native Signing Stage 2 trusted server authority (2026-09-14)


**Status:** **Code merged to `main`.** **Default-off feature gate still required.** **No ceremony UI, credentials, PDF preparation, email, or production rollout.** Production Native Signing remains unavailable (no Stage 1 schema there).

| Item | Result |
|------|--------|
| PR | [#34](https://github.com/leeharbaugh/harbaugh-forms/pull/34) squash-merged `2026-09-14T23:27:50Z` → `main` `18adfb7` (from reviewed `4729d19`) |
| Feature branch | `feat/native-signing-stage-2` deleted after merge |
| Migration | **None** — Stage 1 schema sufficient; no Stage 2 migration |
| Server layer | `lib/signing/actor.ts`, `eligibility.ts`, `authority.ts`, `operations.ts`, `actions.ts` |
| Operations | `createDraftSigningAction` / `createDraftSigningWithActor`; `getSigningAction` / `getSigningForActor`; `updateDraftSigningTitleAction` / `updateDraftSigningTitleForActor` (Draft title only) |
| Feature gate | Every operation calls `assertNativeSigningEnabled()`; production remains unset/off |
| Authority | Current management = eligible primary/co-agent association or originating `ORG_ADMIN`; historical read retained for former associated agents; UUID possession alone is insufficient |
| Originating org (create) | `profiles.primary_organization_id` when among ACTIVE memberships; else sole ACTIVE membership; else fail closed — never browser-chosen, never arbitrary multi-org pick. Read/update do not re-derive create-time org. |
| Browser/RLS | Stage 1 deny-by-default unchanged; service-role used only after `requireSigningActor` |
| Production Vercel | Merge created Ready deployment `dpl_6AM37WRqM7h6Mwh7bRpw6Vf6ArB3` / `766sx3lox` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` (`oh3z3x7r5`); Auto-assign Custom Production Domains remains disabled |
| Tests | Pre-merge review: `test:native-signing-stage2`; `validate:native-signing-stage2-dev`; Stage 1 R12; R3/R5/R6/R8/R9 + annotation-auth + R1 audit + `tsc` + Stage 2 ESLint + `git diff --check` + `build:validate` |

**Explicitly still unavailable:** participant credentials/sessions, `/sign` routes, Send/In Progress ceremony, package revisions/PDF snapshots, artifacts, email/reminders, work queues/idempotency, co-agent management UI, production enablement.

**Recommended Stage 3:** Merged to `main` (PR #36 → `cbc593c`). See Stage 3 section above.

### Native Signing Stage 1 foundation (2026-09-14)

**Status:** **Code merged to `main`.** Development database has Stage 1 migrations. **Production database does not.** **Native Signing is not feature-enabled in production.** **No ceremony UI.** Stage 2 trusted server authority is also merged (see above); ceremony/package preparation has not started.

| Item | Result |
|------|--------|
| PR | [#32](https://github.com/leeharbaugh/harbaugh-forms/pull/32) squash-merged `2026-09-14T21:33:35Z` → `main` `6730534` (from reviewed `8c3dfa0`) |
| Feature branch | `feat/native-signing-stage-1` deleted after merge |
| Development migrations | `20260914200000` + `20260914210000` + `20260914211000` applied to `harbaugh-forms-dev` (`ewxsxwzezhkeawnjvigx`) |
| Production migrations | **Not applied** to `harbaugh-forms-prod` (`eetonalyyyssvkyfdoxh`); no production `signing_*` tables; no production `signing-artifacts` bucket |
| Feature gate | Server env `NATIVE_SIGNING_ENABLED` — enabled only when exactly `true`; default off; **not configured in production** |
| Storage (dev) | Private bucket `signing-artifacts`; no authenticated-browser Storage policies; restrictive deny policies for anon/authenticated |
| Browser access | All Stage 1 Signing tables: RLS enabled + FORCE RLS; restrictive deny for `anon`/`authenticated`; grants revoked from browser roles |
| Production Vercel | Merge created Ready deployment `dpl_78nXhcLTLd6d24nEXcxmjLtqGAWX` / `od5w4a7mo` — **not promoted** to custom domains |
| Live custom domain | Remains prior approved deployment `dpl_2CMdac6EViudwyp6TgoQbHf8htiM` (`oh3z3x7r5`); Auto-assign Custom Production Domains remains disabled |
| Fill Form | Unchanged — `typed_signature` / `date_signed` remain agent markup |

**Tables introduced (13):** `signings`, `signing_agent_associations`, `signing_documents`, `signing_document_versions`, `signing_package_revisions`, `signing_package_revision_documents`, `signing_participants`, `signing_package_revision_participants`, `signing_fields`, `signing_adopted_marks`, `signing_field_placements`, `signing_artifacts`, `signing_events`.

**Intentionally deferred (later stages):** participant/completed-package credentials, browser sessions, copy recipients, delivery instructions/attempts, presence leases, amendment locks, work items, idempotency records, `/sign` routes, Resend, finalization, protected-key event-chain verification behavior.

**Implementation choices recorded for Stage 1:** UUID PKs; readable CHECK vocabularies; composite `(signing_id, id)` FKs for same-Signing integrity; root current/frozen revision and primary-agent pointers use composite `(signings.id, pointer)` FKs so they cannot reference another Signing; package-revision document snapshots require the version to belong to the cited logical document; signer fields require revision document/participant snapshots from the same package revision; `ON DELETE RESTRICT` / `SET NULL` only (no CASCADE); `signing_events` server-assigned `sequence_number` + update-blocked append-only; nullable `content_sha256` / integrity digest columns reserved but **not** claimed as implemented verification; `drawn_path_json` supplemental only.

**Validation (development):**

* `npm run test:native-signing-stage1` — 13/13
* `npm run validate:native-signing-stage1-dev` — passed (deny-by-default tables/Storage; cross-Signing root pointers rejected; Fill Form DRAFT annotations still work)
* R1–R10 applicable suite: `npm audit` 0 vulns; secure-publish / account-state / final-immutability / packet-reference / audit-atomic / brokerage-org / annotation-auth validators passed; `test:secure-publish` 12; `test:auth-confirm` 30; `test:auth-bootstrap` 7; `test:admin-audit` 20; `test:admin-orgs` 4; `test:admin-invite` 37; `test:storage-paths` 18; `test:packet-form-lifecycle` 7; `test:date-signed-annotation` placement suite; `tsc --noEmit`; ESLint on Stage 1 files; `git diff --check`; `npm run build:validate` passed

**Recommended Stage 2:** Trusted server-side Signing authorization helpers and operational foundations (create/read Signing rows only through server paths gated by `assertNativeSigningEnabled()`, originating-brokerage / agent-association authority checks, still no participant credentials or ceremony UI).

### Native Signing Stage 2 note

Stage 2 trusted server authority is merged to `main` (PR #34 → `18adfb7`). See **Native Signing Stage 2 trusted server authority** above. Stage 3 Draft preparation + activation-snapshot primitives are merged to `main` (PR #36 → `cbc593c`); Stage 3 database changes remain development-only.

### Signatures orientation and repository audit (2026-09-14)

**Status:** Complete. Superseded for implementation status by **Native Signing Stage 1 foundation** above. Orientation findings remain valid: Fill Form annotations are not legal Signing evidence; F1–F11 remain non-regression invariants; external participant auth is a later boundary.

### Native e-signature architecture design (2026-08-19)

**Status:** Domain/architecture design recorded in `decisions.md`. **Stage 1 foundation schema is implemented in development** (see above); ceremony, credentials, delivery, and production enablement have not started.

A read-only immutable-document audit is complete. Durable architecture decisions are recorded in `decisions.md`; no signing implementation or schema exists yet. The approved working table model separates `signings`, logical Signing Documents, immutable document versions, package revisions and their frozen document/participant snapshots, participants, signer fields, adopted marks, placements, generated artifacts, append-only events, scoped participant and completed-package credentials, copy recipients, temporary browser sessions, delivery instructions/attempts, agent associations, participant-presence leases, and amendment locks. Durable rows use UUID relationships; Signing event order uses a server-assigned bigint sequence; controlled values are readable constrained text; and JSON metadata is sanitized, supplemental, and non-authoritative. Evidence-bearing Signing records never cascade-delete or disappear through ordinary application actions; defect remediation is narrowly system-admin-only and auditable. The server is the final authority for every Signing write; browser clients receive only narrowly scoped access and cannot directly mutate Signing evidence. Raw bearer tokens are not stored or logged, sessions are server-controlled and invalidated with their source link, and requests revalidate authority and current state. Email-link-only access remains an intentional usability/security tradeoff, with revocation and replacement if a link is exposed. Signing artifacts use a dedicated private immutable store; long-lived recipient links receive only short-lived, artifact-specific download authorization after server validation. Signing-owned current state remains authoritative and meaningful changes append server-sequenced immutable events. Event and actor values are human-readable, controlled, and extended only through additive, version-controlled migrations; historical meanings are never repurposed. Prepared and completed PDFs receive SHA-256 fingerprints, and a protected-key-authenticated per-Signing event chain is verified during finalization and later read-only integrity checks. Raw bearer tokens are not stored; signing and completed-package credentials have separate scopes. Locks and leases always expire under server control and stale editors cannot save. Field saves and Finish Signing are server-authoritative and idempotent; reconnecting participants recover confirmed progress and see an accurate remaining-field count. Finalization is deterministic, resumable, and administratively retryable without permitting evidence edits or a manual Complete override; Complete occurs only after every individual completed PDF and the Signing-wide certificate are stored and verified, while email delivery remains separate. Existing product decisions remain: brokerage oversight and co-agent authority, permanent historical agent access, dedicated signature/initial-only ceremony, automatic dates, reusable User presets, daily reminders, optional non-terminal Overdue, separate completed PDFs, non-expiring revocable recipient links, and no user-facing Void. Remaining work after the 2026-09-14 orientation is staged implementation beginning with the approved Stage 1 foundation (see above), not further open-ended redesign of settled decisions.

Initial Signing infrastructure choices are now settled: immutable Signing artifacts use a dedicated private Supabase bucket, and transactional Signing email starts on Resend's free tier behind a provider-neutral delivery boundary. Remaining provider work is configuration, monitoring, and implementation—not selection of the initial vendors.

Participant electronic consent is likewise settled as one retainable, plain-language disclosure and affirmative access-and-consent action per Signing; final counsel-approved text and paper-record handling remain pre-release work.

The Signing ceremony has an approved accessible interaction baseline; exact compliance standard and verification remain implementation and pre-release work.

**Workspace refinement (2026-09-14):** Packet Form instances can be renamed without changing canonical Forms, and Settings can save a personal “Show only my data” view filter for owned business records. These changes support clearer packet composition and day-to-day administrator focus alongside the planned Signing work.

### Packet property picker production rollout (2026-08-18)

**Status:** **Complete.** Two related UI/state improvements are live. **No schema, migration, RLS, or packet/property relationship changes.**

**App commit:** `c208ad36e37f97379b6b433339a05608f26cb484` (`c208ad3`)  
**Also pushed:** prior unpushed `4a7f7dcd910d4bf31dd398f99bff91ad0675cc1b` (`4a7f7dc`, documentation/audit trail only)

| Item | Result |
|------|--------|
| Unique deploy URL | `https://harbaugh-forms-avuwhz2w9-lee-harbaugh-s-projects.vercel.app` |
| Deployment ID | `dpl_85mK8L8SEkLungQ84anWhSK8FoVx` |
| GitHub Production deployment | SHA `c208ad3` |
| Production project | `harbaugh-forms-prod` / `eetonalyyyssvkyfdoxh` |
| Migrations | **None** |
| Env-var changes | **None** |
| Custom domain | `forms.harbaughrealestate.com` + `harbaugh-forms.vercel.app` serve `dpl_85mK8L8SEkLungQ84anWhSK8FoVx` |
| New production baseline | `c208ad3` / `dpl_85mK8L8SEkLungQ84anWhSK8FoVx` |

**1. Hide initial property list.** Choosing **Select existing property** still shows the search box. A blank/whitespace query does not list all properties and does not show an empty-results message. Matching results appear only after the user types. The assigned property stays visible independently of the search query.

**2. Preserve assigned property while toggling modes.** The packet’s assigned `property_id` is independent of picker UI mode. Switching **Select existing property** ↔ **Create new property** (including re-clicking the active mode) does not clear assignment. Typing a new-property draft does not clear assignment. Replacement happens only at a commit point (selecting another existing property, **Save and select property**, or optional/custom parent-form save of a filled new-property draft). Edit Packet continues saving `propertyId` regardless of which picker mode is open.

| Validation | Result |
|------------|--------|
| Local | `npx tsc --noEmit`; targeted ESLint; `npm run test:form-controls` (23/23); `npm run build:validate` against development |
| Unique URL | Login HTML `data-dpl-id=dpl_85mK8L8SEkLungQ84anWhSK8FoVx`; browser SSO Deployment Protection blocked authenticated unique-URL UI (`vercel curl` bypassed protection for HTML checks) |
| Live domain | Login; Collections; Packets; Edit Packet **11** (505 Valley Spring Drive / `#8`): blank search shows no full list; “Presidio” returns 5444 Presidio Dr; clearing search keeps `#8`; Create new → Select existing keeps `#8`; packet `property_id` unchanged (`update_date` still 2026-08-09). New Packet listing: blank search empty; search + select `#8`; mode toggle preserves it; cancelled without creating. Buyer Rep: no property picker. No packet data mutations. |

**Unexpected:** When the Production deployment became Ready, Vercel auto-assigned `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` to it before unique-URL authenticated UI smoke. Policy remains: unique-URL validation first, then **manual** custom-domain promotion; automatic custom-domain assignment should stay disabled. Verify the Vercel project domain setting before the next production push.

Shared component: `components/properties/property-picker.tsx`. Consumers: New Packet (`create-custom-packet-form.tsx`, `create-packet-from-collection-form.tsx`) and Edit Packet (`packet-edit-form.tsx`).

### Packet property-entry mode no longer clears the assigned property (2026-08-18)

Implemented in `c208ad3` and included in the production rollout above.

### Packet existing-property search hides the full list until the user types (2026-08-18)

Implemented in `c208ad3` and included in the production rollout above.

### TXR-1957 T-47.1 Residential Real Property Declaration in Lieu of Affidavit (2026-08-17)

**Status:** Production Draft catalog complete. Form remains **ACTIVE + DRAFT**. **Not published.** Development does not contain this form shell.

| Item | Result |
|------|--------|
| Production form ID | **53** |
| Stable identity | `TXR-1957` · `TXR-1957-11-1-2024` · family `TXR-1957` |
| Title | T-47 In Lieu of Affidavit |
| PDF | `global/forms/53/T-47-not-affidavit.pdf` · 2 pages · 159938 bytes · MD5 `779f199830e4d6a470654b67d46fb93f` · AcroForm **0** |
| Related shell | DELETED Private form **52** (copy source; 0 ACTIVE mappings; not used) |
| New Global fields | **19** `txr_1957_*` |
| Reused Globals | `property_legal_description`, `property_county`, `seller_name_1`, `seller_name_2` |
| ACTIVE mappings | **23** (p1:7 · p2:16) |
| Signatures / initials | **none** (Authentisign / annotation exclusion) |
| Lee Personal defaults | **3** — exceptions `None`; execution states `Texas` (form 53 only) |
| Schema / migrations | **None** — data-only apply via `scripts/txr1957-apply-production.ts` |
| Isolation | packets **9**, packet_forms **28**, FI **528** fingerprint `6067a650…f320c7` unchanged; other-form ACTIVE mappings **2075** unchanged |
| Tests | `test:txr-1957-manifest` 11; field-instance-sync 17; source-registry 10; field-defaults 77; `tsc`; ESLint; `build:validate`; production phase-6 `ok` |
| Map Fields | `/forms/53/editor` — Lee visual review still required before Publish |

Automatic sources: property legal description, property county, seller 1/2 names, seller 1/2 dates of birth. Page-1 combined Declarant, GF number, survey date, both addresses, and execution county/day/month/year remain `manual_only`.

### Production rollout — Fill Form presentation + Date Signed (2026-08-06)

**Status:** **Complete.** PR #31 squash-merged to `main`, production migrations applied, mapping flags set, unique-URL validated, then custom domain manually promoted.

| Item | Result |
|------|--------|
| PR | [#31](https://github.com/leeharbaugh/harbaugh-forms/pull/31) squash-merged |
| Merge commit | `d93cc5936f511c561f7538a5d035126ed2976cc9` (`d93cc59`) |
| Unique deploy URL | `https://harbaugh-forms-8m60uqcrp-lee-harbaugh-s-projects.vercel.app` (`dpl_EcDG5xuCGTA9VrmKDVWF2irn1Qtb`) |
| Prior rollback baseline | `6ef2453` / `dpl_3q2vJRK9Z2ruvD7WRci5cwVjjL3j` (`87xmn84pt`) — kept on custom domain until promotion |
| Production project | `harbaugh-forms-prod` / `eetonalyyyssvkyfdoxh` |
| Migrations (exact order) | `20260805220000` → `20260805230000` → `20260806150000` (all applied; history aligned) |
| Mapping config (initial rollout) | Form **15** Residential Lease Listing · `lease_non_real_estate_items` · mapping **`f7f8e678-43f3-4f9a-9cb2-f1c9bb6b9f05`** · page 1 · `470×28` · **`is_multiline=true`**, **`mask_background=true`** (coords unchanged) |
| Mapping config (2026-08-07 workbook apply) | **79** additional ACTIVE mappings set `is_multiline=true` + `mask_background=true` from Lee’s approved workbook (geometry unchanged); see section below |
| Integrity | packets **7**; field_instances **248** fingerprint **`7883c5d5d0dfe138134e9eb3a90ef8e9`** (unchanged); packet_forms fingerprint **`d43b3a72003eae61747ede6dffeb3424`** excluding soft-deleted QA pf **39**; generated-documents storage **15** after smoke PDF cleanup |
| Schema/RLS/trigger | `packet_form_annotations` + creator trigger `packet_form_annotations_enforce_created_by` (INVOKER, safe search_path); types `typed_signature` \| `date_signed`; RLS via `owns_packet` / `is_app_admin` |
| Unique-URL smoke | Login/collections/packets/Fill Form chrome; Caveat font 200/297900; API annotation create/move/PDF/soft-delete; Deployment Protection bypassed via `vercel curl` / `x-vercel-protection-bypass` for browser |
| PDF artifact | `_audit_tmp/prod-rollout-d93cc59/prod-smoke-lease-listing-fill.pdf` — HarbaughCaveat + FontFile2 + Helvetica present |
| Custom-domain promotion | ~2026-08-06 23:50 UTC — `forms.harbaughrealestate.com` + `harbaugh-forms.vercel.app` → `8m60uqcrp` / `d93cc59`; HTTPS/HSTS OK; unique URL remains available |
| Live smoke | Login, collections, packets, Fill Form open, Signature + Date Signed dialogs, Caveat font asset, no schema-cache errors, **0 ACTIVE** annotations remaining |
| Promotion policy | **Manual domain assignment remains required** for future production releases (auto custom-domain assignment stays disabled) |

**Smoke leftovers (soft-deleted only):** packet_form **39** (`DELETED`); **3** `DELETED` annotations from QA. No ACTIVE annotations. Temporary smoke storage objects removed.

### Multiline / mask mapping audit + Lee approval apply (2026-08-06 → 2026-08-07)

**Status:** Lee completed manual review; workbook is the authoritative approval source; **approved flag updates applied in production** (no deploy, no migrations).

| Item | Result |
|------|--------|
| Audit folder | `audits/prod-multiline-mask-2026-08-06/` |
| Original candidates | **164** rows (HIGH 4 + MEDIUM 42 + REVIEW REQUIRED 118); LEAVE UNCHANGED excluded |
| Authoritative workbook | `audits/prod-multiline-mask-2026-08-06/multiline-mask-manual-review.xlsx` (Lee-edited; preserved) |
| Applied audit trail | `audits/prod-multiline-mask-2026-08-06/multiline-mask-manual-review-APPLIED.xlsx` |
| Rows with ≥1 Lee `1` | **80** (original-audit **60** + Lee-added **20**) |
| Resolved / unresolved | **80** / **0** (0 conflicts) |
| Unique mappings changed | **79** (`is_multiline=true` + `mask_background=true`); **1** already correct (`f7f8e678-…` form 15 Non-Real Estate Items) |
| Geometry changes | **0** — Dimension Review `1` on **80** rows held as backlog (no explicit Lee Notes dimensions) |
| Prod integrity | packets **7**, packet_forms **20**, FI **248** fingerprint **`381dc622427952a1bec693b842efb0d1`** unchanged; ACTIVE mappings **2075**; annotations ACTIVE **2**; mapping presentation fingerprint `5d5a7ea5…` → `dd8806ae…` explained exactly by the 79 flag updates |
| Dev mirror | **26** mirrored by mapping ID on `harbaugh-forms-dev`; **53** exceptions (no matching id/identity — do not guess) |
| QA | Structural PASS on all **80**; 14 in-memory fill PDFs + Acrobat/PNG sample (damages, Special Provisions, tall narratives, Lee-added); no packet/FI/storage writes |
| Deploy / migrations | **None** |

### Fill Form Date Signed placement fix (2026-08-06)

**Status:** Included in PR #31 merge `d93cc59` and now live in production (see rollout section above).

| Item | Result |
|------|--------|
| Symptom | Date Signed dialog + placement banner OK; PDF click showed red `Unsupported annotation type.` |
| Exact error source | `validatePacketFormAnnotationInput` → `isPacketFormAnnotationType` in `lib/types/packet-form-annotation.ts` (message `"Unsupported annotation type."`) |
| Supported allowlist | Explicit only: `typed_signature`, `date_signed` (no deferred kinds) |
| Fix | Shared click factory `buildAnnotationInputFromPlacementClick` used by the editor; early allowlist check; explicit create payloads (no spread that can drop type); Helvetica date defaults vs Caveat signature defaults kept separate |
| Regression test | `lib/packet-form-annotation-placement.test.ts` / `npm run test:annotation-placement` (same factory as browser click) |
| Live factory→persist QA | `scripts/qa-date-signed-placement-path-53.ts` — pages 1 + 11 place/move/resize/reload/PDF/soft-delete; Caveat signature retained |
| Artifact | `_audit_tmp/pdf-regression/qa-pf53-date-signed-placement-path.pdf` (Acrobat) |

### Fill Form Date Signed annotation (2026-08-06)

**Status:** Live in production (PR #31 / `d93cc59`). Production migration applied:

- `20260806150000_packet_form_annotations_date_signed.sql` (widens `annotation_type` CHECK to include `date_signed`)

| Item | Result |
|------|--------|
| Type | `date_signed` on existing `packet_form_annotations` (not a field/field_instance) |
| Storage | `text_value` = formatted display string chosen at placement (calendar date, not timestamp); `font_id` = `helvetica` |
| Formats | `MM/DD/YYYY` (default), `M/D/YYYY`, `Month D, YYYY` |
| UI | Fill Form toolbar **Date Signed** beside Signature; dialog date + format + preview → place |
| Render | Helvetica, black, transparent; shared annotation overlay/PDF drawer; independent of signature |
| Auth/lifecycle | Same as typed signatures (`owns_packet` / admin; creator trigger; DRAFT-editable only) |
| Tests | `test:date-signed-annotation` (includes placement factory); `test:annotation-placement`; `test:pdf-text-layout`; `test:fill-form-pdf-download`; auth validate; smoke; sync; lifecycle; `tsc`; ESLint; `build:validate` |
| Artifact | `_audit_tmp/pdf-regression/manual-qa-pf53-date-signed.pdf` + placement-path PDF (Acrobat) |
| Deferred | See **Future Product Roadmap**: free text, strikethrough, initials, and signer fields are planned under Imported Packet Documents + PDF Annotation / Markup Tools (and e-signature), not implemented in this tranche |

### Fill Form download regressions: multiline wrap + Caveat spacing (2026-08-06)

**Status:** Live in production (PR #31 / `d93cc59`). Production form **15** mapping `f7f8e678-43f3-4f9a-9cb2-f1c9bb6b9f05` configured with `is_multiline=true` and `mask_background=true`.

| Item | Result |
|------|--------|
| Authoritative browser Download PDF path | Packets → Fill Form → `downloadFilledPacketFormPdf` → `getFilledPacketFormPdfBytes` → `fillPacketFormPdfBytes(fields, annotations)` with live draft values + Caveat bytes; `save({ useObjectStreams: false })` |
| Multiline root cause | Not a missing `is_multiline` select/serialization bug. Residential Lease Listing “Non-Real Estate Items” mapping `f7f8e678-…` was `is_multiline=false`, so `layoutTextInBox` emitted one line and pdf-lib drew one overflowing `drawText`. Browser CSS wrap still looked OK. |
| Multiline fix | Enable Map Fields **Multiline** for narrative blanks (prod+dev: mapping `f7f8e678-…` set `is_multiline=true`). Download path already honored the flag when true. |
| Caveat root cause | Embedding Caveat under its default PostScript name **alongside Helvetica** in the filled packet PDF corrupted cmap/advances (extract looked like `KenƑetƋ…` / visually spaced fragments). Not glyph-by-glyph drawing. |
| Caveat fix | `embedFont(bytes, { subset: true, customName: "HarbaughCaveat" })`; still one intact `drawText(text)`; keep fontkit + `useObjectStreams: false` + public font proxy exclusions |
| Preprinted-line mask root cause | **Configuration, not rendering.** Mapping `f7f8e678-…` had `mask_background=false` after multiline enable. Download path already draws opaque white placement rectangle before text when the flag is true (empty and populated). |
| Mask fix | Map Fields / DB: retain `mask_background=true` with `is_multiline=true` on `f7f8e678-…`. No renderer change required. |
| Tests | `test:fill-form-pdf-download` (multiline + Caveat + mask on/off/empty); `test:pdf-text-layout`; annotation auth validate; presentation smoke; field-instance-sync; packet-form-lifecycle; `tsc`; targeted ESLint; `build:validate` |
| Manual artifact | `_audit_tmp/pdf-regression/manual-qa-pf53-multiline-mask-caveat.pdf` (+ empty-mask / mask-off control) — opened in Adobe Acrobat DC |
| Migrations | Forward `20260806150000` for `date_signed`. Existing `20260805220000` / `20260805230000` unchanged. |

**Production mapping `f7f8e678-43f3-4f9a-9cb2-f1c9bb6b9f05`:** `is_multiline=true`, `mask_background=true`, `470×28` (height unchanged; enlarge in Map Fields only if more printed-line rows must be covered).

**Remaining preview vs PDF differences (acceptable):** CSS Caveat vs embedded subset metrics can differ slightly; Non-Real Estate box height remains **28pt** so vertical capacity / printed-line coverage is limited to that rectangle.

### Fill Form presentation: multiline, line mask, typed signatures, font scaling (2026-08-05)

**Status:** **Live in production** (migrations + app via PR #31 rollout 2026-08-06).
- `20260805220000_fill_form_presentation_and_annotations.sql`
- `20260805230000_packet_form_annotations_created_by_immutable.sql` (creator attribution hardening)

| Item | Result |
|------|--------|
| Multiline wrapping | Placement flag `form_field_mappings.is_multiline`; shared `lib/pdf-text-layout.ts`; Fill Form overlay + pdf-lib generation |
| Cover preprinted lines | Placement flag `form_field_mappings.mask_background` (opaque white under text; Map Fields control; default off) |
| Typed signatures | New `packet_form_annotations` (typed_signature only); Fill Form toolbar; Caveat OFL font; soft-delete; RLS via `owns_packet` |
| Creator attribution | DB trigger `packet_form_annotations_enforce_created_by` (INVOKER): INSERT forces `created_by_user_id = auth.uid()`; UPDATE preserves OLD; client UUID is not trusted |
| Preview font sizing | Overlay fonts scale with `renderedHeight/originalHeight`; clamp in PDF space then × scale |
| Caveat PDF embed | Requires `@pdf-lib/fontkit` + `PDFDocument.registerFontkit`; embed with `subset: true` + `customName: "HarbaughCaveat"` when Helvetica is also present |
| Tests | `test:pdf-text-layout`; `test:fill-form-pdf-download`; annotation contract tests; `validate:packet-form-annotation-auth-dev`; `smoke:fill-form-presentation-dev`; field-instance-sync; packet-form-lifecycle; storage-paths; `tsc --noEmit`; `build:validate` |
| Font license | `public/fonts/Caveat-Regular.ttf` + `public/fonts/OFL.txt` (SIL OFL 1.1, Caveat Project Authors) |
| Deferred | Drawn signatures, uploaded signature images, and reusable saved signatures were all outside this completed tranche. Later native Signing design includes typed/drawn adoption and one optional reusable signature/initials preset for authenticated Users; uploaded images remain deferred. Authentisign remains prior research, not a committed vendor architecture. |

**Root causes addressed:** (1) Multiline clipped because preview used `truncate`/`input` and PDF used a single `drawText` with no wrap. (2) Undersized preview text because display used fixed CSS `10px` while boxes scaled with zoom; clamp was also incorrectly applied after zoom scale (fixed: clamp in PDF space, then multiply by scale). (3) Creator spoof residual: UPDATE could rewrite `created_by_user_id` without DB enforcement (fixed by forward migration trigger). (4) Caveat custom-font embed failed without fontkit and fell back to Helvetica silently. (5) 2026-08-06: narrative downloads without Map Fields multiline flag stay single-line; Caveat+Helvetica default-name embed corrupted advances (fixed via `HarbaughCaveat` customName). (6) Preprinted lines through wrapped Non-Real Estate text: mapping lacked `mask_background` (enabled and retained).

**Manual QA (development, 2026-08-05 / continued 2026-08-06):**
- Zoom policy verified at 75 / 100 / 150 / 195 / 250% (configured 10pt → 7.5 / 10 / 15 / 19.5 / 25 CSS px; multiline derived sizes scale linearly; padding uses the same scale factor). Stored PDF coordinates are independent of zoom.
- Caveat embedding confirmed on real DRAFT packet form **62** (Third Party Financing Addendum): signatures drawn on pages 1 and 2; smoke PDF contains `HarbaughCaveat` + `FontFile2`. Artifact: `_audit_tmp/fill-form-presentation-smoke-62.pdf`.
- Annotation RLS/auth live probes on packet form **62**: spoofed INSERT creator rewritten to `auth.uid()`; UPDATE cannot transfer creator; move/resize/text/soft-delete work; cross-owner non-admin INSERT blocked; DELETED excluded from ACTIVE reads.
- **Browser visual QA (packet 19 / packet_form 53 / form 15 / mapping `7d480d19-…` Lease Special Provisions, page 8):** temporary `is_multiline=true` + `mask_background=true` (restored to false/false afterward).
  - Natural wrap (≥3 lines), explicit newlines, long unbroken URL hard-break, and vertical clipping all passed in preview at ~80 / 100 / 156 / 195 / 244% zoom.
  - Empty + mask: opaque white covers preprinted lines inside the placement; mask-off empty restores visibility of underlying lines (filled fields still use light `bg-white/85` readability wash by design).
  - Download PDF with mask+wrap materially matched preview; source template PDF unchanged after flag restore.
  - Typed signatures: Caveat dialog preview; place on pages 1 and 11; move persisted; aspect-locked resize persisted; zoom did not mutate stored PDF coords; soft-delete (`status=DELETED`) removed from UI/PDF; replacement download embeds Caveat.
  - DRAFT editable; open/refresh created no automatic annotations; field-instance QA values cleared afterward.
- **Non-Real Estate Items (mapping `f7f8e678-…`, 2026-08-06):** retained `is_multiline=true` + **`mask_background=true`** (470×28). Download artifacts: populated mask, empty mask, mask-off control; Acrobat opened for line-cover QA. Caveat signature remains intact.
- **Blocking fixes from browser QA:** (1) auth `proxy.ts` matcher excluded `.ttf`/`.otf`/`.woff`/`.woff2`/`.txt` so `/fonts/Caveat-Regular.ttf` is not redirected to login HTML; browser loader rejects non-sfnt payloads. (2) `pdfDoc.save({ useObjectStreams: false })` so Caveat `FontFile2` actually persists on filled downloads for some source PDFs. (3) Caveat embed `customName: "HarbaughCaveat"` + `subset: true` so Helvetica+Caveat fills do not corrupt signature spacing.

**Production deploy (completed 2026-08-06):** Migrations `20260805220000` → `20260805230000` → `20260806150000` applied first; schema/trigger/RLS validated; app deployed via PR #31 (`d93cc59`); form **15** Non-Real Estate Items mapping flags applied; unique-URL validated; custom domain manually promoted. See rollout section above.

### Packet Tenant Names + Map Fields hardening — Vercel Production deploy (2026-08-05)

**Status:** Application code deployed to Vercel Production. Production app and database metadata are aligned for `tenant_names`.

| Item | Value |
|------|--------|
| Commit | `d89d3c78532ab4ea6c5f977c1c75891975f0308c` on `main` |
| Message | Add packet tenant names resolver and harden field source editing |
| Vercel Production deployment | `dpl_HhZjE2dWumGVxRPmEfyx2WKWu2WD` |
| Deployment URL | https://harbaugh-forms-guve6fsw2-lee-harbaugh-s-projects.vercel.app |
| Status | **Ready** (GitHub Production deployment success) |
| Custom domain | `https://forms.harbaughrealestate.com` aliased to this deployment |
| Serving | `https://forms.harbaughrealestate.com` |
| Migration `20260805210000` | Already present on production and development (no push during deploy) |
| Form 51 | Remains **`ACTIVE` + `DRAFT`** (`published_at` null) — not published |

**Pre-deploy validation:** `test:packet-tenant-names` 14; `test:source-registry-cleanup` 10; `test:field-instance-sync` 17; `tsc --noEmit`; targeted ESLint; `build:validate` — all passed.

**Resolver smoke (production, read-only):** No ACTIVE multi-tenant packet currently exists in production (packet-contact roles present: `SELLER`×2 on one packet, lone `PRIMARY` on another). Synthetic join check matches canonical formatter: `Alice Tenant, Bob Tenant` (two names) and `A, B, C` (three+). Field `txr_2216_tenant_names` remains `custom_resolver` / `tenant_names`; no packet_forms yet instantiate form 51. **PRIMARY/OTHER note:** role set matches `tenant_1`/`tenant_2`; a lone `PRIMARY` on a non-lease packet would be included if that packet resolved `tenant_names` — no multi-tenant lease packet available to exercise TENANT/CO_CLIENT/SPOUSE in production today.

**Field-editor smoke:** Deployed commit includes catalog-miss fetch-by-id, unmapped Section B hide, linked-field identity lock, and field-key case preservation. Production DB field key remains lowercase `txr_2216_tenant_names` (unchanged). Interactive Map Fields save was not performed (no unnecessary production structural writes); unauthenticated `/forms/51/editor` correctly gates to login (307).

**Availability:** `/auth/login` 200; `/`, `/packets`, `/collections`, `/forms/51/editor` unauthenticated → 307 `/auth/login`.

### Packet Tenant Names resolver + TXR-2216 source update (2026-08-05)

**Status:** No existing all-tenant aggregation source was found (`buyer_names` joins buyers; lease `txr_2001_tenant_names` uses only `packet_contact` / `tenant_1.full_name`). Implemented reusable custom resolver **`tenant_names`** (display label **Packet Tenant Names**), registered in `CUSTOM_RESOLVER_KEYS`, wired in `resolveCustomResolverKey`, and catalogued via migration `20260805210000_packet_tenant_names_resolver.sql` (applied on development and production).

Production form **51** field `txr_2216_tenant_names` (`2b103fac-…`) source changed from `manual_only` → `custom_resolver` / `resolver_key=tenant_names`. Field key, label, type, widget, placement, and defaults were unchanged. Form **51** remains **`ACTIVE` + `DRAFT`** (not published).

| Item | Result |
|------|--------|
| Existing tenant aggregate? | **No** |
| Resolver key / label | `tenant_names` / **Packet Tenant Names** |
| Role set | Same as `tenant_1`/`tenant_2`: TENANT, CO_CLIENT, SPOUSE, PRIMARY, OTHER |
| Join format | Comma-separated (matches `buyer_names`) |
| Editor defect | Map Fields edit forced `field_key` uppercase on save and presented editable identity fields; fixed by preserving key case + locking key/label/types when editing a linked field; catalog miss now fetches by id; unmapped placements hide Section B |
| Tests | `test:packet-tenant-names` 14 pass; source-registry 10; field-instance-sync 17; `tsc`; targeted ESLint; `build:validate` |
| Runtime | Prefill is live on Vercel Production as of commit `d89d3c7` / deployment `dpl_HhZjE2dWumGVxRPmEfyx2WKWu2WD`. |

### TXR-2216 Itemization of Security Deposit — Option 1 draft placements applied (2026-08-05)

**Status:** Phase 1 coordinate blocker **resolved**. Lee authorized underline/glyph-derived **initial draft** placements (same method as TXR-2217 / batches 38–50). Production form **51** now has **60** new `manual_only` Global fields + **65** ACTIVE draft mappings (3 reuse Globals; `PROPERTY_FULL_ADDRESS` ×3). Form remains **`ACTIVE` + `DRAFT`**. **Not published.** Development mirror **deferred**. Lee’s visual Map Fields review is still required — these coordinates are draft, not final human-verified placements.

| Item | Verified value |
|------|----------------|
| Starting branch / commit | `main` @ `6ef2453d0ddfa1113e7786990fb2e6a31351836b` |
| Ending branch / commit | `main` @ same commit (docs/scripts uncommitted; production DB updated) |
| Production form ID | **51** |
| Identity | `TXR-2216` · Itemization of Security Deposit · `TXR-2216-01-05-2026` |
| Status / publication | `ACTIVE` + **`DRAFT`** (`published_at` null) |
| PDF path | `global/forms/51/ItemizationOfSecurityDeposit.pdf` |
| PDF MD5 / bytes | `599fdccc5c3e551f9360e152d1e50a6a` / **181660** — **unchanged** |
| New fields | **60** `txr_2216_*` · `manual_only` · no defaults / paths / resolvers |
| Reused Globals | `PROPERTY_FULL_ADDRESS` · `AGENT_NAME` · `BROKERAGE_NAME` (unchanged defs) |
| Logical fields | **63** |
| ACTIVE placements | **65** (p1:27 · p2:21 · p3:17) |
| Calculations / defaults / resolvers / schema / migrations | **None added** |
| Packets / field_instances / other-form mappings | **Unchanged** (apply isolation OK) |
| Development TXR-2216 | **Absent** (not mirrored) |
| Coordinate manifests | `_audit_tmp/txr2216_initial_placement_manifest.json` (+ `.csv`) |
| Apply / Phase 6 artifacts | `_audit_tmp/txr2216_apply_result.json`, `_audit_tmp/txr2216_phase6_final_validation.json` |
| Review renders | `_audit_tmp/txr2216_validation_annotated_full.pdf`, `txr2216_validation_page_{1,2,3}.pdf/.png` |
| Docs | `TXR_2216_FIELD_INVENTORY.md`, `TXR_2216_APPROVAL_MEMO.md` (implementation appendix) |

**Pre-write refinement (before DB write):** page-1 `PROPERTY_FULL_ADDRESS` used first-line `x=238.5` / `width=337.5` (label-prefixed underline convention from TXR-2217) instead of `min(x0)` across continuation lines. No post-render coordinate edits after apply.

**Still required:** Lee visual Map Fields review at `/forms/51/editor` before any Publish. Do not publish. Do not mirror to development until Lee approves placements.

### TXR-2216 discovery + decision review (2026-08-05)

### Test-user hard-deletion production smoke failure (2026-07-30)

**Status:** **Fixed and deployed to production.** Lee’s deletion retest remains **pending**.

| Item | Value |
|------|--------|
| Feature/fix branch commit | `b48d2acb5d6df9125910ac7007c41f48c3837171` |
| PR | [#29](https://github.com/leeharbaugh/harbaugh-forms/pull/29) — squash-merged |
| Final `main` commit | `0f80dea9bdf20bc3a91b4b14f7110619aa07fba9` |
| Branch cleanup | Bug-fix branch deleted locally and on `origin` |
| Vercel Production deployment | `dpl_A9j1QAgwws6RrLxirvH3Yo8jcJ4H` (`harbaugh-forms-3dzqqmzqz-…`) |
| Production deployment commit | `0f80dea9bdf20bc3a91b4b14f7110619aa07fba9` |
| Serving | `https://forms.harbaughrealestate.com` |
| New migration | **None** — no schema change required |

**Observed:** Lee’s first deletion smoke test stopped with the incomplete UI message `User_Agent_Settings:` while opening the deletion dependency summary.

**Root cause:** The generic dependency counter selected `id` from every table. The actual private configuration table is `public.user_agent_settings`, whose primary/ownership key is `user_id` and whose FK is `user_id → auth.users(id) ON DELETE CASCADE`. Production and development both return an error with an empty message for the invalid `select id` count, so string concatenation collapsed to `user_agent_settings: `. The failure occurred during preview, before permanent cleanup.

**Production read-only state verification:**

* Production ref `eetonalyyyssvkyfdoxh` was explicitly verified before queries; CLI remained linked to development `ewxsxwzezhkeawnjvigx`.
* Exactly one marked test user was present; Auth account, profile, one membership, and one agent-settings row remained.
* No private contacts, properties, packets, defaults, representation agreements, forms, collections, or fields were present for that user.
* No deletion snapshot and no `test_user_deletion_failed` audit existed, confirming that no cleanup or Auth deletion was attempted.
* No production user was modified, deleted, or recreated during diagnosis.

**Fix:**

* Dependency descriptor explicitly separates `agent_settings` (summary key), `user_agent_settings` (table/cleanup step), `user_id` (ownership/count column), and `Agent settings` (label).
* Counts select the real ownership column instead of assuming `id`.
* Identity cleanup checks every delete result, treats zero rows as retry-safe success, and calls `deleteUser(userId, false)` only after memberships, agent settings, preferences, and profile cleanup succeed.
* Other private-data reads and retained historical-reference updates now fail closed instead of allowing Auth deletion after an unobserved query/update error.
* Browser failures are structured and sanitized with dependency label, stage, explanation, optional DB code, retry guidance, completed steps, and `DEL-…` log reference. Empty/raw DB messages are not exposed.

**Validation:** `tsc --noEmit`, targeted ESLint, `npm run build:validate`, admin lifecycle/invite (37 passed), auth confirm (27), auth bootstrap (6), admin audit (11), admin org (4), library permissions (13), secure publish (11), UI lists (29), field defaults (77), form-copy/global packet regressions (89), form lifecycle (47), storage (18), Supabase guard (8), user preferences (5), and packet lifecycle (7) all passed. Focused lifecycle suite: 23 passed, including agent-settings success, missing-row retry, no-Auth-on-failure, email reuse, safeguards, and sanitized error regressions.

**Non-destructive availability after deploy:** login 200; `/` and `/admin/users` gate to login; `/auth/change-password` 200. No production deletion retry was performed.

Lee’s production deletion retest remains pending.

### Global Admin test-user cleanup + manual create — production rollout (2026-07-30)

**Status:** **Complete on production** (schema + application). Lee’s interactive smoke test remains **pending**.

| Item | Value |
|------|--------|
| Feature branch commit | `666cff117eb08bd05330063d27f235bae0977804` |
| PR | [#28](https://github.com/leeharbaugh/harbaugh-forms/pull/28) — squash-merged |
| Final `main` commit | `67cb5a6fdae696a1bbba3e63c75ed1724b037d5a` |
| Branch cleanup | Feature branch deleted locally and on `origin` |
| Production Supabase migration | `20260730120000_admin_test_user_manual_create.sql` — already applied earlier (no rewrite; no second push) |
| Dev Supabase | Migration present on `ewxsxwzezhkeawnjvigx`; CLI remains linked there |
| Vercel Production deployment | `dpl_7FBiCh7HuXdjSnmAetbADerXVNDB` (`harbaugh-forms-86gmcayuy-…`) |
| Production deployment commit | `67cb5a6fdae696a1bbba3e63c75ed1724b037d5a` (matches `main`) |
| Serving | `https://forms.harbaughrealestate.com` (alias on this deployment) |
| Admin-user app features on this deploy? | **Yes** |

#### Pre-merge validation (re-run 2026-07-30)

| Check | Result |
|-------|--------|
| `test:admin-user-lifecycle` | 17 passed |
| `test:admin-invite` (includes lifecycle) | 31 passed |
| `test:auth-confirm` | 27 passed |
| `test:auth-bootstrap` | 6 passed |
| `test:admin-audit` | 11 passed |
| `test:ui-lists` | passed |
| `test:library-permissions` | passed |
| `test:secure-publish` | passed |
| `test:field-defaults` / `test:form-copy-global` | passed |
| `test:storage-paths` | 18 passed |
| `test:supabase-guard` | 8 passed |
| `test:user-preferences` / `test:packet-form-lifecycle` | passed |
| `tsc --noEmit` | passed |
| Targeted ESLint | passed |
| `npm run build:validate` | passed |

#### Non-destructive production availability checks

| Check | Result |
|-------|--------|
| `https://forms.harbaughrealestate.com/auth/login` | 200 — login form loads |
| `/` (unauthenticated) | 307 → `/auth/login` |
| `/admin/users` (unauthenticated) | 307 → `/auth/login` (route present / gated) |
| `/auth/change-password` (unauthenticated) | 200 — “Sign in to change your password” (new route live) |
| Server / build errors | None observed |

No production users were created, marked, unmarked, or deleted during rollout. Lee manual smoke test: **not performed** (deferred to Lee).

### Production admin-user migration (2026-07-30)

**Status:** Applied earlier the same day; histories aligned; schema verified. Remains the live production schema for this feature.

| Item | Value |
|------|--------|
| Production Supabase | `harbaugh-forms-prod` / `eetonalyyyssvkyfdoxh` |
| Migration applied | `20260730120000_admin_test_user_manual_create.sql` only |
| CLI after ops | Relinked to development `ewxsxwzezhkeawnjvigx` |

#### Migration history (production)

**Before push:** all prior versions matched local/remote through `20260730010000`; `20260730120000` local-only (remote empty). No older pending migrations or history mismatches.

**Dry-run:** would push only `20260730120000_admin_test_user_manual_create.sql`.

**Push:** applied successfully (`supabase db push --yes` while linked to `eetonalyyyssvkyfdoxh`). Notices only: drop-if-exists for new trigger/policy (expected first apply).

**After push:** local and remote both include `20260730120000`; histories match.

#### Schema verification (production, read-only)

| Object | Result |
|--------|--------|
| `profiles.is_test_user` | boolean NOT NULL default `false` |
| `profiles.must_change_password` | boolean NOT NULL default `false` |
| Indexes `profiles_is_test_user_idx`, `profiles_must_change_password_idx`, `deleted_user_snapshots_deleted_by_idx` | present |
| Trigger + function `profiles_protect_admin_user_flags` | present |
| `forms_published_by_user_id_fkey` / `form_state_events_performed_by_user_id_fkey` | ON DELETE SET NULL |
| `deleted_user_snapshots` | table present; RLS on; `deleted_user_snapshots_admin_select`; `authenticated` SELECT grant |

### Global Admin user cleanup and manual creation (2026-07-30)

**Status:** Merged to `main` and deployed to Vercel Production (`67cb5a6` / `dpl_7FBiCh7HuXdjSnmAetbADerXVNDB`). Migration already on development and production.

**Feature branch:** `feature/admin-test-user-cleanup-manual-create` (deleted after squash merge of PR #28)

#### Dependency graph (documented before hard delete)

Hard Auth deletion does **not** cascade safely for all owned business data. Actual FK / ownership map used by the cleanup:

| Class | Tables / resources | Handling |
|-------|--------------------|----------|
| CASCADE with `auth.users` | `profiles`, `organization_members`, `user_agent_settings`, `user_preferences` | Explicit delete then Auth hard-delete (idempotent) |
| Safe private owner data | contacts, properties (+ HOAs), packets (+ packet_forms, packet_contacts, field_instances/mappings), representation_agreements, field_defaults, PRIVATE forms/collections/fields (+ private form mappings), Storage `users/{uid}/**` | Hard-deleted in FK-safe order before Auth delete |
| Blocking | GLOBAL/ORGANIZATION forms, collections, or fields still owned by the user (non-DELETED) | Blocks streamlined deletion until reassigned/removed |
| Historical retain | `audit_events` (soft actor refs), `form_state_events`, `forms.published_by_user_id` | Rows retained; actor/publisher FKs nulled (`ON DELETE SET NULL`); `deleted_user_snapshots` written |
| Guards | Self, non-test users, final active Global Admin | Rejected server-side |

#### Schema

* Migration: `supabase/migrations/20260730120000_admin_test_user_manual_create.sql`
* `profiles.is_test_user boolean not null default false`
* `profiles.must_change_password boolean not null default false`
* Trigger `profiles_protect_admin_user_flags` (service-role / `auth.uid() is null` allowed; users may clear own `must_change_password`)
* `deleted_user_snapshots` (admin SELECT; service-role writes)
* `forms.published_by_user_id` and `form_state_events.performed_by_user_id` → `ON DELETE SET NULL`

#### Application surfaces

* Admin Users: separate **Invite (send email)** vs **Create manually (no email)**; Test user badge; mark/unmark test user; permanent delete with dependency summary + exact-email confirmation
* Manual create uses `auth.admin.createUser` with `email_confirm: true`, provisions profile/membership/agent settings, sets `must_change_password=true`, returns temporary password **once**
* Forced password change: `/auth/change-password` + proxy gate + login redirect; cleared after successful `updateUser` password
* All create/delete/preview/test-flag actions call `requireAppAdmin()`; create/delete rate-limited; CSRF remains Next.js server-action Origin protection
* Hard Auth delete: `deleteUser(userId, false)` so email can be reused (no Auth soft-delete)

#### Validation (development / pre-merge re-run 2026-07-30)

| Check | Result |
|-------|--------|
| `test:admin-user-lifecycle` | 17 passed |
| `test:admin-invite` (includes lifecycle) | 31 passed |
| `test:auth-confirm` | 27 passed |
| `test:auth-bootstrap` | 6 passed |
| `test:admin-audit` | 11 passed |
| `test:ui-lists` | passed |
| `test:library-permissions` | passed |
| `test:secure-publish` | passed |
| `test:field-defaults` / `test:form-copy-global` | passed |
| `test:storage-paths` | 18 passed |
| `test:supabase-guard` | 8 passed |
| `test:user-preferences` / `test:packet-form-lifecycle` | passed |
| `tsc --noEmit` | passed |
| Targeted ESLint | passed |
| `npm run build:validate` | passed |
| Dev migration `20260730120000` | present local+remote on `ewxsxwzezhkeawnjvigx` |
| Prod migration `20260730120000` | already applied (no rewrite; no second push) |

#### Deferred / production

* Production **schema** migration applied 2026-07-30 (see section above)
* Application merge to `main` + Vercel Production deploy completed 2026-07-30 (`67cb5a6` / `dpl_7FBiCh7HuXdjSnmAetbADerXVNDB`)
* Interactive browser smoke of manual create + delete deferred to Lee

### Production authenticated-page outage hotfix (2026-07-29)

**Status:** **Resolved.** Code hotfix deployed, automated production authentication verified, and Lee confirmed successful normal password login on 2026-07-29 at approximately 23:06 America/Chicago.

**Symptom:** Valid password submission on `https://forms.harbaughrealestate.com/auth/login` completed authentication, then the first authenticated page displayed `This page couldn’t load.`

**Failed deployment:**

- Deployment: `dpl_7NdwNKcQBtA2YbfJCkstfFXog3Jk`
- URL: https://harbaugh-forms-fh0syajov-lee-harbaugh-s-projects.vercel.app
- Commit: `fe10271d43591974845f7cf98639cb5ba05c5723`
- Created: 2026-07-29 21:09:55 America/Chicago
- Custom domain was confirmed to point to this deployment.
- Correlated login at approximately 21:14:21: `POST /auth/login` → 303, then authenticated `POST /` → 200. No serverless or middleware 5xx, request error ID, or server error digest was emitted.

**Exact client error:**

`Error: Refusing to use the production Supabase project outside Vercel Production. Local development, tests, and feature-branch builds must use development (.env.local → ewxsxwzezhkeawnjvigx). Production operational scripts must load .env.ops.production explicitly.`

The source stack was:

1. `assertAppSupabaseTargetAllowed` (`lib/supabase/project-guard.ts`, throw at original line 44)
2. `assertSupabaseEnv` (`lib/supabase/env.ts:25`)
3. browser `createClient` (`lib/supabase/client.ts:5`)
4. first authenticated client initialization (`components/ensure-profile.tsx:17`; packet loading uses the same client)

**Root cause:** `NEXT_PUBLIC_SUPABASE_URL` was correctly compiled into the browser bundle, but the guard also consulted server-only `VERCEL_ENV`. Browser runtime has no `process`/`VERCEL_ENV`, so every authenticated browser client creation misclassified the real Production deployment as non-production and threw. The Vercel server/build environment was valid; the defect was the browser/server runtime boundary.

**Authentication findings:**

- Supabase password authentication succeeded.
- The server action wrote the production `sb-eetonalyyyssvkyfdoxh-auth-token` cookie.
- The following request read the session successfully.
- The active profile and active Davey Goosmann Realty `ORG_ADMIN` membership resolved.
- `app_role=ADMIN` Global Admin navigation resolved.
- Audit code was not called by login or initial application rendering.
- No live application query referenced removed office/TREC columns.
- The deterministic browser guard failure affected all authenticated users, not only Lee.

**Hotfix:**

- Branch: `hotfix/authenticated-page-load`
- Commit: `c34874fa16e9cb9655f98f6d080272d3c226ea64`
- PR: [#25](https://github.com/leeharbaugh/harbaugh-forms/pull/25)
- Squash merge: `d40fe11fc03c7a035daf38e120b668b5ebb28259`
- Production deployment: `dpl_DXQNcgWNyJocvswASrZvGQQFmGEw`
- URL: https://harbaugh-forms-m0ywpeatl-lee-harbaugh-s-projects.vercel.app
- Created: 2026-07-29 22:12:11 America/Chicago
- Custom domain confirmed on the hotfix deployment.
- Application rollback was not performed. Confirmed rollback candidate was `dpl_Fo3BCQKfDHJwQ41Ywnm57qN5TDez` / commit `7a7bace`; it was compatible with the final additive audit-only schema but unnecessary after the exact defect was proven.

**Validation:**

- `test:supabase-guard`: 8 passed
- `test:auth-bootstrap`: 6 passed
- `test:auth-confirm`: 27 passed
- `test:admin-audit`: 11 passed
- `test:admin-invite`: 14 passed
- `test:admin-orgs`: 4 passed
- `test:ui-lists`: 29 passed
- `test:user-preferences`: 5 passed
- TypeScript, targeted ESLint, and `npm run build:validate`: passed
- Vercel Preview: Ready; browser access was protected by Vercel team authentication, so the same built code was authenticated locally against development Supabase.
- Production one-time auth confirmation succeeded twice, including logout/re-login; the authenticated packet landing page rendered and loaded rows.
- Lee confirmed normal email/password login successfully reached the authenticated application.
- `Admin → Organizations`, `/admin/audit`, packets 2 and 5, and one generated-document download passed.
- Hotfix deployment runtime error logs: none.
- Packet fingerprints remained exactly unchanged: packets `48e3a3b…4b442`, packet forms `6d24214…8a42`, field instances `162b214…1511aa`.
- Audit schema remained present (`audit_settings` singleton and `audit_events` readable); `brokerage_offices` remained absent (`PGRST205`).
- No schema change, migration, seed, import, audit toggle, or production business-data mutation was performed.

### Admin audit logging — production rollout complete (2026-07-29)

**Feature branch:** `feature/admin-brokerage-trec-audit` (deleted after merge)  
**PR:** [#24](https://github.com/leeharbaugh/harbaugh-forms/pull/24) — **squash merge**  
**Final `main` commit:** `3b81840767ef661a2ab8e6103e0e28fc9d7cd5ce`  
**Approved Preview (pre-merge):** https://harbaugh-forms-r82v16w95-lee-harbaugh-s-projects.vercel.app  
**Lee Preview manual checks:** passed (all checklist items)

#### Production application deployment

| Item | Result |
|------|--------|
| Vercel Production deploy | **Ready** — https://harbaugh-forms-l10501kxw-lee-harbaugh-s-projects.vercel.app |
| Public URL | https://forms.harbaughrealestate.com |
| Env scope | Vercel **Production** vars (project `eetonalyyyssvkyfdoxh`) |
| Auto DB migrate | **No** — migrations applied manually |

#### Production database migrations

| Step | Result |
|------|--------|
| Linked project before push | `eetonalyyyssvkyfdoxh` (`harbaugh-forms-prod`, us-east-1) |
| Applied | `20260729210000_brokerage_offices_trec_audit.sql` then `20260730010000_remove_brokerage_offices_and_trec.sql` |
| Migration history | both versions present on remote; no pending for this rollout |
| Final schema | **audit-only**: `audit_settings` + `audit_events` present; `brokerage_offices` absent; no office FK; no TREC verification columns; no `audit_events.brokerage_office_id` |
| Audit setting | `ordinary_logging_enabled = true` (ACTIVE singleton) |
| Protections | append-only trigger live; RLS policies present; anon insert denied; anon settings update affects 0 rows |

#### Production data preservation (before = after)

| Metric | Count / fingerprint |
|--------|---------------------|
| Auth users | 6 |
| profiles | 6 |
| organizations (non-DELETED) | 1 (DGR only) |
| organization_members | 6 |
| user_agent_settings | 6 |
| brokerage_settings | 1 |
| contacts | 10 |
| properties | 7 |
| packets | 6 |
| packet_forms | 18 |
| field_instances | 185 |
| forms | 46 |
| collections | 4 |
| storage buckets / listed entries | form-templates + generated-documents / 3 |
| packets fingerprint | `48e3a3b2e7fe82870903f70c46d1b71990ce724e080579fe703d2c9774b4b442` (unchanged) |
| packet_forms fingerprint | `6d2421499781ca2186c926051408ea30c931f6081360d31bf39dfa6934083a42` (unchanged) |
| field_instances fingerprint | `162b2140ea26dd0bdb9a0324c52d5eaf5fe0376f0a4e3819fb5d36925e5151aa` (unchanged) |

#### Identity checks

| Check | Result |
|-------|--------|
| DGR | once — license `9006865` |
| Dee broker | `0283607` (Dee Davey) |
| Lee agent | `0712335` (Kenneth Harbaugh) |
| Packets 2 & 5 | ACTIVE |
| Packet 2 DELETED forms | ids 25, 26, 35 retained |

#### Production smoke / security

| Check | Result |
|-------|--------|
| Ordinary audit while enabled | recorded |
| Disable ordinary logging | setting false + mandatory `audit_logging_disabled` recorded |
| Ordinary while disabled | suppressed |
| Re-enable | setting true + mandatory `audit_logging_enabled` recorded |
| Append-only update/delete | blocked by trigger |
| Anon insert audit_events | denied (RLS) |
| Anon update audit_settings | no row change (enabled remains true) |
| Anon select audit tables | empty |
| Brokerage/Offices UI | not in app; unauthenticated `/admin/*` redirects to login |
| TREC lookup | absent |
| Manual license fields | retained |
| Authenticated browser UI walkthrough | API/RLS smoke completed; full interactive UI login handoff via magic-link hash was not established in automation (Lee Preview UI already passed equivalent app code) |

#### Cleanup

| Item | Result |
|------|--------|
| Feature branch local/remote | **deleted** |
| Supabase CLI after rollout | relinked to **development** `ewxsxwzezhkeawnjvigx` |
| Local branch | `main` @ `3b81840` |

#### Deferred

- Broader audit event coverage beyond current modest set
- Form resolvers still use legacy `brokerage_settings` singleton
- Optional future authenticated UI re-check on production by Lee

### Admin audit logging phase (development history — revised 2026-07-29)

Historical development/Preview notes for the feature branch remain below for audit trail. **Production rollout is complete** as of the section above.

**Feature branch:** `feature/admin-brokerage-trec-audit`  
**Starting commit:** `7a7baced48d2631167fdb6d82c29479a41912e07` (main tip at branch create)  
**Branch status:** merged via PR #24; feature branch deleted after production validation.

#### Lee Preview review (2026-07-29)

Lee decided:

1. Existing `Admin → Organizations` is sufficient for creating/maintaining multiple brokerages.
2. The new Brokerage/Offices administration feature is unnecessary and removed.
3. TREC license lookup/autofill is unnecessary and removed.
4. Basic audit logging is retained (modest scope; expand later).

#### Environment verification

| Check | Result |
|-------|--------|
| Git branch | `feature/admin-brokerage-trec-audit` (not `main`) |
| Supabase CLI linked project | `ewxsxwzezhkeawnjvigx` (`harbaugh-forms-dev`) |
| Local `.env.local` URL host | `ewxsxwzezhkeawnjvigx.supabase.co` |
| Production project `eetonalyyyssvkyfdoxh` | **not** queried; **not** modified; CLI `linked: false` |
| Production scripts (`migrate:approved-auth`, `import:approved-production-data`, `sync:condo-txr-1605-prod`, etc.) | **not** run |

#### Vercel / CI-CD behavior (repository inspection)

| Question | Finding |
|----------|---------|
| Vercel production branch | `main` (documented; no `vercel.json` in repo) |
| `.github/workflows/` | **Absent** — no GitHub Actions workflows in this repo |
| Feature-branch push | Creates a **Vercel Preview** only; Preview is configured to use **development** Supabase (`harbaugh-forms-dev`) |
| PR open/update | No repo-local automation applies production migrations |
| Merge/push to `main` | Triggers Vercel **Production** deploy of application code; does **not** auto-apply Supabase migrations |
| Supabase production migrations | **Manual / deliberate only**. Never automatic on git push |
| Env distinction | Preview/local → `harbaugh-forms-dev` / `ewxsxwzezhkeawnjvigx`; Production → `harbaugh-forms-prod` / `eetonalyyyssvkyfdoxh` |

**Safeguard used:** verified CLI link + `.env.local` host before development `db push`; refused any production target; no merge to `main`.

#### Schema (development)

Original migration (immutable; already applied to development): `20260729210000_brokerage_offices_trec_audit.sql`

Cleanup migration (forward-only; applied to development only): `20260730010000_remove_brokerage_offices_and_trec.sql`

| Final object | Status |
|--------------|--------|
| `audit_settings` | **Retained** |
| `audit_events` | **Retained** (without `brokerage_office_id`) |
| `brokerage_offices` | **Removed** |
| `organization_members.brokerage_office_id` | **Removed** |
| TREC verification columns on `user_agent_settings` / `organizations` | **Removed** |
| Preexisting manual license fields (`trec_license_number`, `broker_license_number`, etc.) | **Preserved** |
| `organizations` / memberships / invitations / packets | **Preserved** |

**Migration strategy:** Do not edit the already-applied combined migration. Cleanup is a new forward-only migration without `CASCADE`. If this branch is later merged, both migrations run together and yield the audit-only schema.

#### Routes / UI

| Item | Status |
|------|--------|
| `/admin/audit` | **Retained** (Global Admin) |
| `/admin/organizations` (+ detail) | **Preserved** (authoritative multi-brokerage admin) |
| `/admin/users` invite | Restored to manual license entry; no office / no TREC lookup |
| `/admin/brokerages` | **Removed** (stale URL → normal not-found) |
| Brokerages nav item | **Removed** |
| `POST /api/admin/trec-lookup` | **Removed** |

#### Authorization / RLS (retained audit)

- Audit settings / cross-org audit events: app admin only
- Audit event insert via authenticated role: **denied** (trusted service-role writes only)
- Audit append-only trigger blocks UPDATE/DELETE
- All `/admin/*` routes gated by `requireAppAdminPage()` in admin layout

#### Env vars

| Variable | Status |
|----------|--------|
| `TREC_SODA_APP_TOKEN` / `TEXAS_OPEN_DATA_APP_TOKEN` | **Abandoned** — not part of the application |
| Existing Supabase + site URL vars | unchanged |

#### Tests / build (cleanup validation)

| Suite | Result |
|-------|--------|
| `npm run test:admin-audit` | **11 pass** |
| `npm run test:admin-invite` | **14 pass** |
| `npm run test:admin-orgs` | **4 pass** |
| `npm run test:field-defaults` | **77 pass** |
| `npm run test:field-defaults-management` | **43 pass** |
| `npm run test:form-copy-global` | **89 pass** |
| `npm run test:field-instance-sync` | **17 pass** |
| `npm run test:library-permissions` | **13 pass** |
| `npx tsc --noEmit` | **pass** (after clearing stale `.next/types`) |
| ESLint on changed sources | **pass** |
| `npm run build` | **pass** — routes include `/admin/audit`; no `/admin/brokerages` or `/api/admin/trec-lookup` |

#### Development data checks

| Check | Result |
|-------|--------|
| DGR org (license 9006865) | **1** remains |
| Dee broker on org | remains (`0283607`) |
| Lee agent | remains (`0712335`) |
| `brokerage_offices` table | gone (PostgREST PGRST205) |
| Office / TREC verification columns | gone |
| `audit_settings` / `audit_events` | present (8 events retained) |
| Dev packets / packet_forms / field_instances | **21 / 68 / 1502** (field_instances unchanged from prior recorded 1502; packet counts grew independently of this cleanup) |

#### Commit / push / Preview

| Item | Status |
|------|--------|
| Cleanup commit | `862f3b480f0f3cbf1bf0051a730805ff92757e95` |
| Env-safety commit | `6ebeb1351fa3ebac0639e6c9987034193d16c3d5` |
| Remote branch | `origin/feature/admin-brokerage-trec-audit` |
| Preview Deployment | **success / safe for manual testing** — https://harbaugh-forms-r82v16w95-lee-harbaugh-s-projects.vercel.app (dashboard: https://vercel.com/lee-harbaugh-s-projects/harbaugh-forms/BNUFPH1ApWFMvCVkW61KdjFurdxf); Preview env → development Supabase `ewxsxwzezhkeawnjvigx` |
| Production rollout | **complete — see section above** |

#### Remaining Preview smoke tests

Lee should confirm Organizations admin, invite with manual license, Audit Log toggle, non-admin denial, and existing packets on the new Preview.

#### Unresolved risks / deferred

- Form resolvers still use legacy `brokerage_settings` singleton
- Broader audit event coverage intentionally deferred
- No production rollout yet

#### Environment-loading safeguard (2026-07-29)

**Risk assessed:** `npm run build` previously printed `Environments: .env.production.local, .env.local` because Next.js auto-loads `.env.production.local` whenever `NODE_ENV=production`.

**Assessment findings (names/refs only; no secret values):**

| Question | Finding |
|----------|---------|
| Why loaded | Next.js production build env precedence includes `.env.production.local` |
| Vars in that file | `TARGET_SUPABASE_URL`, `TARGET_SUPABASE_SECRET_KEY`, `TARGET_SUPABASE_PUBLISHABLE_KEY`, `TARGET_DB_PASSWORD`, `SOURCE_SUPABASE_URL`, `SOURCE_SUPABASE_SECRET_KEY` |
| Point at production? | TARGET_* → `eetonalyyyssvkyfdoxh`; SOURCE_* → `ewxsxwzezhkeawnjvigx` |
| App keys overlapped? | **No** — app uses `NEXT_PUBLIC_SUPABASE_*` / `SUPABASE_SECRET_KEY` from `.env.local` (dev) |
| Build-time DB init | Clients create on call; admin pages can run during static generation/PPR using app env |
| Build mutates DB? | No intentional mutations in build; risk was silent credential mix |
| Prior build prod network? | No evidence of production app-client use (app URL remained development) |
| Vercel Preview | Separate Preview-scoped vars → **development** `ewxsxwzezhkeawnjvigx` (verified via `vercel env pull`) |
| Vercel Production | Production-scoped vars → `eetonalyyyssvkyfdoxh` |
| `.env.production.local` tracked? | No (`.env*.local` gitignored) |
| Scripts needing prod creds | Explicit ops scripts only (`migrate:approved-auth`, export/import/validate/copy approved production data, condo TXR-1605 prod sync/rollback, forensic/repair helpers) |

**Fix applied (Option A + Option C):**

* Renamed local ops file to gitignored `.env.ops.production` (Next does **not** auto-load it)
* Production-ops npm scripts and runbook now load `.env.ops.production` explicitly
* `npm run build:validate` refuses a present `.env.production.local` and requires development app URL
* `assertAppSupabaseTargetAllowed` blocks production app URL outside Vercel Production

**Documented validation command:** `npm run build:validate` (not bare `npm run build` when validating features locally).

#### Production rollout steps (**completed 2026-07-29**)

1. Lee review of revised branch + Preview smoke tests — **done**
2. Merge to `main` (PR #24 squash) — **done** (`3b81840`)
3. Link CLI to `harbaugh-forms-prod`; verify ref `eetonalyyyssvkyfdoxh` — **done**
4. Apply both migrations — **done**
5. Smoke-test Organizations/audit (API + RLS) — **done**
6. Confirm DGR / Lee / Dee + packet fingerprints unchanged — **done**
7. Relink CLI to development — **done**

### Form #1 Buyer Rep placement corruption — investigated and repaired (2026-07-28)

**Symptom:** Production Form #1 (Buyer Representation Agreement) appeared to have mangled/scattered field placements. Spot checks of other forms looked normal.

**Form identity (unchanged):**

| Attribute | Value |
|-----------|--------|
| Form id | `1` |
| Code / version | `TXR-1501` / `TXR-1501-01-05-26` |
| Name | Buyer Rep Agreement |
| Scope | `GLOBAL` (no owner) |
| Status / publication | `ACTIVE` + `PUBLISHED` |
| PDF path | `global/forms/1/BuyerRepAgreement_202601.pdf` |
| PDF | 6 pages, 612×792, MD5 `5524a91e07baec4ce16dee0ba38209ba` (identical in development and production) |

**Root cause (database, not PDF/UI scaling):** On **2026-07-23T16:30:45Z**, production received **142 orphan ACTIVE `form_field_mappings`** for Residential Lease catalog keys (`txr_2001_*`) incorrectly attached to **form_id = 1**. Those mappings pointed at **duplicate catalog fields** that are now `DELETED`. Genuine TXR-1501 placements (55) remained intact and matched development / `MAPPING_INTEGRITY_AUDIT.md`. Form **18** (TXR-2001 Residential Lease) still held its correct **140** ACTIVE mappings. The Map Fields UI loads all ACTIVE mappings, so the lease overlays (including pages 7–16 on a 6-page PDF) made Form #1 look corrupted.

**Ruled out:** PDF replacement; coordinate corruption of the 55 Buyer Rep rows; Personal placement overrides (deferred; none on Form #1 packets in production); invitation-auth repair (2026-07-28); batch draft-template import (forms 28–50 only); TXR-1605 sync; Git migrations after launch that retarget Form #1.

**Recovery source:** Soft-delete the 142 orphan mapping IDs on form_id=1 only. Do not rewrite the 55 genuine placements (already known-good). Development Form #1 fingerprint was the proof target.

**Repair:** Audited script `scripts/repair-form1-txr2001-orphans.ts` with `--confirm SOFT_DELETE_FORM1_TXR2001_ORPHANS` (service-role soft-delete; no CASCADE; no other forms).

**Backup / evidence (gitignored `_audit_tmp/`):**

- `form1-placement-backup-2026-07-28T21-54-39-138Z.json`
- `form1-repair-result-2026-07-28T21-54-39-138Z.json`
- Forensic dumps: `form1-placement-forensic-*.json`, `form1-placement-analysis.json`, `form1-txr2001-ownership.json`

**Validation after repair:**

| Check | Result |
|-------|--------|
| Production Form #1 ACTIVE mappings | **55** (was 197) |
| Dev ↔ prod Form #1 mapping fingerprint | **match** `e1531fae…533421` |
| PDF checksum | unchanged / identical |
| Non–Form-#1 ACTIVE mapping fingerprint | unchanged `ffc7925473a4596b79ca019efb8cfed2c25b98df7ae0db5f00b319ca551e6aa0` (1956 rows) |
| Packet `field_instances` count probe | unchanged **173** |
| Orphan `txr_2001_*` ACTIVE on Form #1 | **0** |
| Form 18 TXR-2001 ACTIVE mappings | untouched **140** |
| Production visual inspection (Lee, 2026-07-28) | **Passed** — Form #1 placements render correctly after orphan soft-delete |

**Local forensic artifacts (gitignored `_audit_tmp/`; not committed — contain full row-level production mapping UUIDs):**

| File | SHA-256 |
|------|---------|
| `form1-placement-backup-2026-07-28T21-54-39-138Z.json` | `a3e3f16b3a2454e8def54df05509d39df79f64a2565928df83d7e7ae81e6af16` |
| `form1-repair-result-2026-07-28T21-54-39-138Z.json` | `64fae4a284233d0d4a6d9faeef14be09dc8f10336e507252532608f9ad2f67f8` |
| `form1-placement-forensic-2026-07-28T21-55-03-102Z.json` (post-repair) | `cef1342887586640cb9392e3f7c2807d1baba4ec250680b58240a86733d5304d` |

**Deferred prevention:** Add a guard that rejects mapping inserts when `page_number` exceeds the form PDF page count, and/or when `field_key` family does not match the form’s `form_code` family. Exact 2026-07-23 interactive writer was not found in Git history (live DB write).

### Invitation confirmation repair (2026-07-28)

Production invitees who clicked **Accept Invitation** previously saw `Error: No token hash or type` because invite emails used Supabase’s `ConfirmationURL` / `redirectTo` path into `/auth/confirm` **without** `token_hash` and `type`, while the app only called `verifyOtp`.

**Fix (application):**

- `/auth/confirm` now validates supported email OTP types, calls `verifyOtp({ token_hash, type })` for token-hash links, and separately supports PKCE via `exchangeCodeForSession` when only `code` is present
- Invite verification defaults to `/auth/update-password`; recovery uses the same password page
- Existing `/auth/update-password` flow was hardened (session required, confirm password, server-side policy, `updateUser`, activate invited profile)
- User-facing auth errors no longer expose raw “No token hash or type” text

**Required Supabase Dashboard settings (Lee must verify manually):**

| Setting | Value |
|---------|--------|
| Site URL | `https://forms.harbaughrealestate.com` |
| Invite user email link | `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=invite&next=/auth/update-password` |
| Recommended recovery email link | `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/auth/update-password` |
| Redirect allowlist | `https://forms.harbaughrealestate.com/**`, `https://harbaugh-forms.vercel.app/**`, and local `http://localhost:3000/**` as needed |

Custom SMTP via Resend is already configured. The invite template must use **TokenHash** (not ConfirmationURL alone).

**Failed prior invitations:** Do not recreate Auth users. Prefer **Resend invitation** if `email_confirmed_at` is still null; if already confirmed without a usable password, send **Forgot password** / recovery instead. Then have the user open the new email link and set a password.

**Changed files:** `app/auth/confirm/route.ts`, `lib/auth/email-otp.ts`, `lib/auth/password-policy.ts`, `lib/auth/auth-confirm.test.ts`, `app/auth/actions.ts`, `app/auth/update-password/page.tsx`, `app/auth/error/page.tsx`, `components/update-password-form.tsx`, `components/forgot-password-form.tsx`, `lib/admin/invite-user.ts`, `package.json`, `project_status.md`, `decisions.md`.

**Validation:** `npx tsc --noEmit`; `npm run test:auth-confirm` (27); `npm run test:admin-invite` (14); `npm run test:form-controls`; `npm run test:ui-lists`; `npm run test:library-permissions`; ESLint on changed auth sources; `npm run build` — all passed.

### Form publication lifecycle

Draft / Published / Retired form templates are live in development and production:

- **Status:** `ACTIVE` (current), `INACTIVE` (retired), `DELETED` (soft-delete)
- **Publication:** `DRAFT` / `PUBLISHED` — only `ACTIVE` + `PUBLISHED` forms are selectable for new collection use and immediate packet instantiation
- **Packet-form availability:** `AVAILABLE` / `PENDING_PUBLICATION` (orthogonal to document `DRAFT`/`FINAL`/`SIGNED`/`VOID`)
- Explicit actions: Publish, Unpublish, Retire Version, Restore Retired Version (restore is application ADMIN + reason only)
- New forms start as Draft; Published forms require Unpublish before structural edits (including shared field source/metadata through Map Fields); Retired forms are read-only including form-specific defaults
- Publish validates the actual stored PDF server-side (Storage download + page count) and rejects out-of-range ACTIVE mappings
- **Secure publish (production):** PR **#20** merged at `ef37b34099f5a295c0e77276ec6c3a39305c3ef8`. Migration `20260725180000_secure_publish_form_template.sql` is applied in production. Production Publish uses the restricted trusted-server pathway: `anon` and `authenticated` cannot execute `publish_form_template`; only `service_role` has EXECUTE. Actor verification and structural fingerprint checks are live. Production rollout and smoke validation completed successfully.
- Collections may retain Draft/Retired references; packet creation skips retired versions and creates pending placeholders for Draft collection forms
- Lifecycle migration: `20260725120000_form_publication_lifecycle.sql` (applied in development and production)

### Development condo contract catalog (2026-07-24)

Development work on `harbaugh-forms-dev` created ACTIVE Global form **TXR-1605** / TREC 30-18 (development form id **24**, version `TXR-1605-05-04-2026`) with Lee’s supplied `CondoListing.pdf`, **13** new Global condo fields, and **158** ACTIVE mappings. See `CONDO_TXR_1605_FIELD_INVENTORY.md` and `CONDO_TXR_1605_DEVELOPMENT_IMPLEMENTATION.md`.

### Production TXR-1605 sync (2026-07-25)

Lee finalized Map Fields placement and Organization defaults in development. That final state was selectively synchronized onto the **existing** production form id **20** (same stable identity; not recreated). PDF already matched (`REUSE`). Packet snapshots unchanged. See `CONDO_TXR_1605_PRODUCTION_SYNC_AUDIT.md`.

### Production URLs

| Role | URL |
|------|-----|
| Primary | https://forms.harbaughrealestate.com |
| Fallback | https://harbaugh-forms.vercel.app |

### Environments

| Environment | Supabase project | Ref | Role |
|-------------|------------------|-----|------|
| Production | `harbaugh-forms-prod` | `eetonalyyyssvkyfdoxh` | Live app data (East US / North Virginia) |
| Development | `harbaugh-forms-dev` | `ewxsxwzezhkeawnjvigx` | Local development and Vercel Preview |

- Vercel project: **`harbaugh-forms`** (team: Lee Harbaugh’s projects). Do not confuse with `harbaugh-dfw-market-dashboard`.
- Production branch: `main` (GitHub `leeharbaugh/harbaugh-forms`).
- Production `NEXT_PUBLIC_SITE_URL` and Supabase Auth Site URL use the primary custom domain.
- Vercel fallback remains on the Auth redirect allowlist.
- DNS for the custom subdomain is managed at HostPapa (CNAME to Vercel).
- Production and development credentials remain isolated.
- At rollout, all **87** migrations were applied and production migration history was aligned. Historical migrations remain immutable; future schema changes use forward-only migrations.

### Live production data (evolving)

Production is now a live, evolving Lee-managed dataset. The exact current counts of contacts, properties, packets, forms, collections, defaults, and storage objects are intentionally not maintained in this document. The documented counts below represent the validated rollout baseline immediately after migration.

Lee may invite additional users later; do not assume Auth remains Lee-only without checking operational records outside this file.

### Validated rollout baseline (historical)

At the completion of the July 2026 selective production migration and custom-domain launch validation, the validated rollout baseline contained the following. These figures are **historical rollout evidence only**, not present-day live counts.

#### Auth (at launch)

- Lee was the only Auth user
- email: `lee@leeharbaugh.com`
- UUID: `e26c8f57-c0aa-4474-b43e-6e15f0260e99`
- identity ID: `b1c72b22-2835-44d9-afd4-294fc21d1ca5`
- Application ADMIN / Global Admin and Davey Goosmann Realty ORG_ADMIN
- Dee Davey existed as broker/business profile data, not as an Auth user

#### Selective public data (at launch)

| Area | Rollout baseline |
|------|------------------|
| Contacts | 2 Frank Hernandez; 3 Lisa Ann Ellison Hernandez; 4 Abbas Q Lotia; 6 Munira Abbas Lotia |
| Properties | 1 — 6308 Plainview Dr., Arlington, TX 76018; 3 — 5444 Presidio Dr., Grand Prairie, TX 75052 |
| Packets | 2 and 5 |
| Forms | 1–18 (excluded 21, 22, 23 — Lee may create a condo form manually) |
| Collections | 1, 2, 3, 5 (excluded 4, 7, 9, 12, 14) |
| Defaults | 101 ACTIVE approved (56 Lee Personal all-forms; 41 Lee Personal form-specific; 4 Davey Goosmann Realty Organization) |
| Storage | 30 private objects (18 Global form PDFs; 12 generated documents for packets 2 and 5) |

#### Packet fingerprints (at launch)

- **Packet 2:** 65 field instances; packet forms 7–12 ACTIVE; packet forms 25 and 26 preserved as DELETED; Buyer Rep agreement 1; contacts 2 and 3; buyer_rep_details 1
- **Packet 5:** 107 field instances; 16 manual overrides; contacts 4 and 6; property 3

### Launch validation (completed)

- Selective Auth + public-data import + allowlist storage copy validated via repository tooling
- Both storage buckets private; anon object download denied; service-role access used by the app as designed
- Vercel Production deployed; custom domain DNS/SSL verified; HTTP→HTTPS; smoke tests on primary domain and fallback passed
- Artifacts: `PRODUCTION_DATA_SELECTION_MANIFEST.json`, `SELECTIVE_PRODUCTION_DATA_MIGRATION_AUDIT.md`, `PRODUCTION_ROLLOUT_RUNBOOK.md`, `PRODUCTION_READINESS_AUDIT.md`

### Stack

Next.js · Supabase · Vercel · GitHub · Cursor

---

## Current Architecture

### Database

- Supabase PostgreSQL with Row Level Security
- Soft deletes via status fields; `CREATE_DATE` / `UPDATE_DATE`
- User preferences in `public.user_preferences`
- Preferences for form completion live in scoped Personal and Organization `field_defaults` (never Global catalog literals)

### Removed architectures (do not revive)

- **`contract_details`** — table, source type, resolvers, and related application wiring removed
- **Legacy Listing workflow** — `listing_agreement_details`, `/listing-agreements` UI, Listing-specific resolver/source paths, and agreement-linked Listing wizard branch removed
- **Brokerage legacy defaults** — seven obsolete `brokerage_settings.default_*` columns removed; genuine brokerage identity/contact fields retained

### Current Listing and Buyer Rep

- Listing packets are **collection-based**
- Buyer Rep agreement architecture remains (tables, route, packet generation from Buyer Rep agreements)

### HOA

- `property_hoas` is authoritative
- UI uses the first ACTIVE HOA row (`ORDER BY create_date, id`) as a temporary single-record convention
- Multi-HOA UI remains deferred

### Source registry

Removed as selectable source types: `packet`, `static_default`, `contract_details`, `listing_agreement_details`.

Historical instance provenance `source='packet'` remains display-compatible as “From packet.”

### Resolvers

TypeScript custom resolvers remain accepted for concatenation, formatting, selecting rows from multi-row results, composite business values, and Buyer Rep / related logic. Resolver-catalog unification is optional future maintenance, not a production blocker.

### Form and collection scope

- Forms: `GLOBAL` or `PRIVATE` (create UI offers Private for all users; Global only for application `ADMIN`, with server-side enforcement)
- Collections: `ORGANIZATION` or `PRIVATE` (never `GLOBAL`)
- Organization members may view, use, and privately copy organization collections
- `ORG_ADMIN` manages collections for their own organization; application admins may manage across organizations
- Packets may be collection-backed or **Custom** (`packet_type = custom`, no collection, zero initial forms; documents via existing external upload on `packet_forms`). First-class import of one-off received PDFs into collection-backed packets (without a reusable Form/Collection) is planned; see Future Product Roadmap.
- The global Fields catalog page is removed from product navigation; field work stays on Map Fields / form templates (`/forms/fields` redirects to Templates)

### Form defaults

- Defaults: `PRIVATE` or `ORGANIZATION` only — never `GLOBAL`
- Private overrides Organization
- Product precedence (after current/manual override and mapped transaction data): mapping-scoped Personal → form-scoped Personal → legacy field-only Personal → mapping-scoped Organization → form-scoped Organization → legacy field-only Organization → blank
- Persisted packet field instances are **immutable on ordinary open**; missing instances may be inserted; existing values change only via explicit edit or Refresh

### Administrative roles

- `profiles.app_role`: `USER` | `ADMIN`
- Organization membership: `MEMBER` | `ORG_ADMIN`
- Axes are distinct; Copy to Global Library requires application `ADMIN`

### Property address uniqueness

Owner-scoped uniqueness on normalized street, unit, city, state, ZIP5. Deleted records do not block replacement.

### PDF forms

Visual PDF field editor is the primary workflow for **reusable form templates**. Ignore signature/initial lines for standard catalog extraction (current Authentisign-exclusion inventory policy). Do not pursue AI-generated coordinates as the primary path. Packet-document annotations and a native e-signature workflow are planned separately from the reusable field catalog (see Future Product Roadmap).

### Map Fields

One Forms → Map Fields workspace for structure and scoped defaults. Terminology: **Filled from** / **Default if blank** / **Default source**. Fill Form: **Current value** / **Value source** (legacy generic snapshots display **Default**).

---

## Production Migration Tooling

Repository tooling (guards, dry runs, allowlists) supports:

- UUID-preserving Lee Auth migration
- Selective public-data export/import
- Manifest-driven storage copy with checksum verification
- Sequence resets and source/target environment guards
- Packet fingerprint validation and full production validation scripts

Primary paths: `lib/selective-production/*`, `scripts/migrate-approved-auth.ts`, `export-approved-production-data.ts`, `import-approved-production-data.ts`, `copy-approved-storage.ts`, `validate-production-migration.ts`, `PRODUCTION_DATA_SELECTION_MANIFEST.json`.

Do not re-run production validation against live data for documentation updates after Lee has begun legitimate post-launch edits.

---

## Completed Features (product)

- Multi-user auth and ownership; clients/contacts; properties; Buyer Representation Agreements
- Form templates; Global/private libraries; visual PDF field editor; field mappings
- Packet templates and generated packets; empty Custom Packet creation; organization/membership administration
- Organization-scoped collections and private collection copying
- Soft-delete patterns; database-backed user preferences; resizable column preferences
- Scoped Private/Organization field defaults; unified Map Fields (PR #2)
- UI refresh Phases 1–4; Global form-copy traceability
- Architecture cleanup: contract details removal, legacy Listing workflow removal, brokerage legacy defaults removal, HOA consolidation, source-registry cleanup
- Production selective migration + Vercel deploy + custom domain launch (July 2026)

---

## Recent Schema Cleanup Migrations (dev → prod at rollout)

Forward-only migrations applied on development and carried into production at rollout include (non-exhaustive):

- `20260717120000`–`20260717230000` — catalog default clears, packet-instance repairs, packet-form lifecycle locking
- `20260721190000` — abandoned `contract_details` sources → `manual_only`; Buyer Rep broker checkbox reactivation
- `20260722120000` — property HOA consolidation onto `property_hoas`
- `20260722180000` — `contract_details` architecture removal
- `20260722190000` — legacy Listing workflow removal
- `20260722200000` — brokerage legacy `default_*` column removal
- `20260722210000` — unused source-registry metadata removal

Do not edit already-applied migrations. Add a new corrective migration when needed.

---

## Next Steps (operations)

*Updated 2026-10-28 after the Native Signing launch. Gate A production rollout preparation is done: Gates A–E are complete and Native Signing is live. Production backup and restore procedures are established; see the 2026-10-26 and 2026-10-28 recovery snapshots.*

1. **Native Signing first real transactions:** follow the launch operating conditions (`decisions.md` "Native Signing launch operating conditions").
   - Watch invitation acceptance and arrival, completed-package delivery, completion and runtime errors.
   - Keep the emergency suspension ready.
   - Take periodic encrypted recovery snapshots so newly completed Signing documents are backed up independently.
2. **Post-launch backlog:** `backlog.md`.
   - **Item 1**, removing the "DEV QA Test Signing" default title, is completed and live in production since 2026-10-29 03:15 UTC (`dpl_DGk3zdeNY7rcvY6eFTdwwcPdTwsC`).
   - **Item 2**, the critical multi-agent identity correction, is live in production (`dpl_DhZ5sJg7tL949hdcQEviLAfAAvpz`, `1ebbca9`, since 2026-10-30 04:29 UTC). Packet #13's agent fields were remediated and verified on 2026-10-30. **Completed 2026-10-30**; the Global template footer finding is tracked separately as item 10.
   - **Item 10**, removing personalized footers from shared templates: the method is merged (PRs #73, #74), and the production procedure and Susan's copy plan are prepared. 31 of 33 templates are clean (TXR-1501, 29 TCPDF templates and TXR-1506), and Susan's 5 Draft copies are footer-free (2026-10-30). Remaining: #2 and #4 only, after item 7. **Not complete.**
   - **Item 7** (zero-mapping publishing) now also blocks the footer cleanup of #2 and #4. *2026-10-31: fixed in development (PR open); release and the #2/#4 republish are next.*
   - **Item 3**, Help & Getting Started, is the highest-priority enhancement.
   - **Items 4–8** remain; **item 9** is deferred.
3. **Synthetic production test data:** done. Lee approved the record-level cleanup plan, and it was carried out on 2026-10-28, 20:22–20:30 UTC; see "Post-launch cleanup (2026-10-28)".
4. **TXR-1957 / T-47.1:** Lee visual Map Fields review at `/forms/53/editor`; keep DRAFT; do not publish until placements approved. Development mirror remains deferred.
5. **TXR-2216:** Lee visual Map Fields review at `/forms/51/editor`; keep DRAFT; do not publish until placements approved. Development mirror remains deferred. Optional: smoke multi-tenant `tenant_names` on a DRAFT lease packet with two TENANT contacts when such a packet exists.
6. Monitor real-world production use; review runtime logs periodically
7. Verify production invite email template uses TokenHash + `type=invite` + `next=/auth/update-password`, then run one brand-new invitation smoke test
8. Treat the two previously failed invitees with Resend invitation or password recovery (do not create duplicate Auth users)
9. Add error tracking before broader multi-user exposure
10. Consider paid tiers only when recovery, usage, or SLA requirements justify them
11. Review Mapbox domain restrictions if map behavior fails on the custom domain

## Future Product Roadmap

Two **major** planned feature areas. They are related through the packet/document model, but they are **distinct product efforts**. Native Signing architecture is recorded in `decisions.md`; Stages 1–6, TC/operator authority, and completion delivery are merged to `main` (DB development-only). *Update 2026-10-28: Native Signing is live in production (see "Native Signing launch (2026-10-28)").* Drawn UI and representative signing remain deferred. Imported-document markup remains separate.

### Native E-Signature Workflow

A native e-signature capability is one of the larger planned product areas. High-level intent:

- Users should eventually prepare packet documents for signature **inside Harbaugh Forms**.
- Signature preparation should support assigning signature and initial **locations to specific parties/signers**.
- The workflow should cover both:
  1. documents already generated by Harbaugh Forms (collection/template-based packet forms), and
  2. one-off PDFs imported into a packet (see the distinct feature area below).
- The system should distinguish:
  - a **placed annotation** that already contains a signature or initial (for example, “Lee’s initials LH are already here”), versus
  - a **signer field** that marks a location where a particular signer still needs to sign or initial (for example, “Seller 1 must initial here”).
- E-signature design should integrate with the **packet/document model**, not force signature locations through the reusable form-field catalog.
- Auditability will matter in a future implementation: signer identity, document version, timestamps, completed-signature state, and a reliable record of what was signed.

**Current related state (not the full feature):** Fill Form already supports packet-form **typed signature** and **Date Signed** annotations (`typed_signature` | `date_signed`) with persisted position/size, PDF embedding, and soft deletion. Packet forms already have `document_state` values `DRAFT` / `FINAL` / `SIGNED` / `VOID`; the UI still does not transition into `SIGNED` because a real signing workflow does not exist yet. Native Signing evidence will live in dedicated Signing tables and private artifacts, not by promoting Fill Form annotations into legal Signing state.

**Vendor / architecture:** Do **not** treat a specific external e-signature vendor as committed. Prior documentation assumed **Authentisign** for signature/initial handling (catalog extraction skips those lines; deferred “Authentisign integration (may set `SIGNED`)”). That research and the current inventory-exclusion policy are preserved. Native in-app e-signature is the planned product capability.

**Relationship to markup/import:** Agent markup continues to extend `packet_form_annotations` where appropriate. Ceremony **signer fields**, placements, and completed marks belong to the approved Signing data model (`signing_fields`, adopted marks, placements, artifacts, events). Imported Packet Documents + PDF Annotation / Markup Tools is **not** a minor bullet under e-signature; it is a separate feature area that Signings should later be able to consume.

### Imported Packet Documents + PDF Annotation / Markup Tools

A distinct future feature for **one-off PDFs received during a real transaction**, plus fast document-specific markup on Fill Form.

**Design rationale (real-world example):** An agent receives a contract offer from a buyer’s agent for one of the agent’s listings. The seller’s name may be misspelled. The listing agent needs to import that received contract into the **existing listing packet**, strike through the incorrect seller name, type the corrected name next to it, and place initial boxes beside the correction for each party who must initial the change.

**Imported documents**

- A packet should eventually contain both:
  1. reusable/template-based documents generated from Harbaugh Forms forms/collections, and
  2. one-off externally supplied PDFs imported **directly into that specific packet**.
- Importing a received PDF must **not** require creating a reusable Form record, adding it to the global/private form library, mapping fields, publishing it, or adding it to a Collection first.
- Imported PDFs should participate in the packet’s document-editing and (future) signature workflow similarly to generated packet documents.

**Current related state (not the full feature):** Custom packets (`packet_type = custom`) already attach user documents as `packet_forms` with `origin = external_upload`. Collection-backed packets (for example an existing listing packet) still need a first-class “import this received PDF into this packet” product path that does not go through the reusable form library.

**Quick PDF annotations**

Fill Form / PDF editing should eventually include fast, **document-specific** tools such as:

- Add Text
- Strikethrough
- Initial field / initial box
- Signature field / signature box

Possible later tools (checkmark, X, underline, highlight) are **not** first-iteration requirements.

These quick annotations are **not reusable Harbaugh Forms fields**. If an agent clicks Add Text and types a corrected seller name onto page 4 of a particular received offer:

- Harbaugh Forms should not match that text to an existing catalog field such as `SELLER_NAME`.
- It should not create a new reusable field in the field catalog.
- It should not participate in form-field defaults, source mapping, or global/private field management.
- It should be stored as a **packet-document-specific annotation** with page/position/size/content.

A strikethrough is purely a graphical/document annotation with no semantic reusable-field meaning.

**Reuse existing annotation architecture.** Typed-signature work already introduced `packet_form_annotations` (persisted positioning/sizing, PDF embedding, soft deletion, creator attribution). The preferred direction is to **extend that annotation architecture where it fits**, rather than forcing markup into the reusable field system or inventing an unnecessary parallel concept.

Possible future annotation concepts (names not finalized as database enums): typed signature, typed initial, free text, strikethrough, signer initial field, signer signature field. Preserve the distinction between a **placed** annotation and an **uncompleted signer field**. Authoritative types in production today remain `typed_signature` and `date_signed` only.

## Deferred Product Work

Smaller / optional items (not the two major roadmap areas above):

- Optional multi-HOA Property UI / primary-HOA designation
- Listing addendum forms 21–23 remain separate from the condo sales contract path
- Optional Listing inverse-checkbox automation
- Possible future dedicated Listing transaction model (only if a real business need emerges)
- Optional resolver-catalog cleanup / unification
- Buyer Rep preference/default architecture review if still relevant
- Dependency upgrades before broader multi-user exposure if advisories remain
- Personal placement overrides / Restore Global position (deferred)
- Organization Admin membership/settings UI (outside Map Fields); Global Admin / Org Admin terminology polish
- Scoped source-mapping overrides without duplicating Global PDFs
- Optional cross-form defaults dashboard
- Refresh Values before/after field-diff preview
- Optional Unknown legacy provenance wording improvement
- Uploaded signature images remain deferred; native Signing design now includes typed/drawn adoption and one optional reusable signature/initials preset for authenticated Users (2026-09-06)

## Known Issues (non-blocking)

- Create Signing defaults its title to "DEV QA Test Signing" (`components/signings/signings-list-page.tsx`). Tracked as post-launch improvement #1, the highest-priority application fix; until then, senders should replace the title before sending
- Yahoo filed the first Native Signing invitations as Spam despite passing DKIM, SPF and DMARC; Gmail delivered to the Inbox. Recipients are told to check Spam or Junk (launch operating conditions)
- Signature / initials fields may appear but are not editable as preference defaults
- Multi-organization users need a valid `profiles.primary_organization_id` with ACTIVE membership for Organization defaults
- `listing-packet-kind.test.ts` has a pre-existing bare-Node `@/lib` import-resolution problem
- Occasional Next.js hydration warning around `AdminSectionNav` / packet page — the admin-page cause (runtime-locale timestamps, React #418) is fixed by `lib/format-timestamp.ts` (2026-10-02); packet pages' `formatDateTime` was audited 2026-10-02 and is not a hydration source (rendered only client-side after data load); its separate UTC-date / local-time display defect was fixed 2026-10-02 (PR #52, Central time with CDT/CST)
- Specialized PDF editor dialogs lack full focus-trap behavior of confirm/info dialogs
- Repo-wide `npm run lint` can fail when ESLint scans `.next` artifacts; targeted lint of source files is preferred

---

## Development Machine Checklist

Before making changes:

1. Clone or pull the GitHub repository; `git fetch --all --prune`
2. Check out `main` and confirm it matches `origin/main`; clean working tree
3. Use the Node version and package manager declared by the repo; clean install
4. Restore `.env.local` securely (never commit). For production ops tooling only, use gitignored `.env.ops.production` (never `.env.production.local` — Next.js auto-loads that name during `next build`)
5. Confirm local Supabase targets **`harbaugh-forms-dev`** (`ewxsxwzezhkeawnjvigx`) unless an explicit production-ops task says otherwise
6. Confirm Supabase CLI auth/link; compare migration history before applying migrations
7. Do not run `supabase db reset`, reckless `db push`, or migration-repair until target and history are verified
8. Confirm GitHub and Vercel access when needed (`harbaugh-forms` project only for this app)
9. Run `npx tsc --noEmit`, relevant tests, and `npm run build:validate` for feature-branch validation
10. Do not reset or edit already-applied migrations; do not run destructive SQL against environments with real business data

## Required Local Environment Variables

Document names only; never store values in Git.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` / `SUPABASE_SECRET_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`
- Existing Supabase + site URL vars (see environment files; not committed)

Confirm additional names from `.env.example` and code before work on a new machine.

---

## Durable Decision Pointers

See `decisions.md` for architectural decisions. Highlights:

- Separate production and development Supabase projects; credentials isolated
- Primary domain `forms.harbaughrealestate.com`; Vercel URL is fallback
- Selective allowlist migration; rollout-baseline counts are historical evidence only
- Packet snapshots immutable on ordinary open; scoped defaults own preferences
- Listing packets are collection-based; Buyer Rep remains; `property_hoas` authoritative
- TypeScript custom resolvers remain accepted
- Invitation-only access; invite confirmation uses token-hash `verifyOtp` (PKCE preserved separately); HostPapa DNS changes limited to intended subdomain records
- Packet-form annotations (`typed_signature`, `date_signed`) are packet-document-specific agent markup, not catalog fields and not Native Signing evidence; future Fill Form markup should extend that annotation model, while ceremony signer fields belong to Signing-owned tables
- Native e-signature is planned in-app; Authentisign remains prior research / current inventory-exclusion policy, not a committed vendor
- Native e-signature architecture decisions are in `decisions.md`. Native Signing (all stages, finalization, completed-package delivery) is live in production since 2026-10-28, under the launch operating conditions and the emergency-suspension procedure
- Signing development must preserve the verified F1–F11 security baseline and R12 Stage 1 deny-by-default tests before each stage is complete
- One-off imported packet PDFs should not require the reusable form-library workflow; quick PDF annotations are not reusable fields
- Packet existing-property search shows matches only after the user types; a blank query does not list all properties, and the selected property stays independent of the search box
- Packet assigned property is independent of the property-entry UI mode; toggling Select existing / Create new does not clear or replace the assignment
- Production Vercel deployments should be validated at the unique deployment URL before manual custom-domain promotion; automatic custom-domain assignment should remain disabled

---

## Git State (documentation sync)

- Feature documentation updates for production status land via focused PRs into `main`
- Pre-launch merge tip for storage tooling: `db3a3f2` (PR #15) — subsequent commits may document launch status
- 2026-10-28: the Gate A–E rollout, credential rotation, DKIM, synthetic Signing tests and Native Signing launch documentation was consolidated from the `harbaugh-forms-main-docs` worktree and committed in one documentation-only PR. That PR also added `Harbaugh_Forms_Post_Launch_Improvements.md` to the repository as the canonical backlog
- Private records stay outside Git: `security.md`, env files, backups, audit temporary files

## Historical Session Log

Detailed day-by-day session notes from June–July 2026 development (defaults UI, containment repairs, Listing/Contract cleanup, etc.) remain in Git history prior to the 2026-07-24 production-status documentation update. Statements in those historical entries about “no production environment” reflected the state **at the time of that session**, not the current live deployment.

---

## Security remediation — F6 admin reader authorization (2026-09-11)

Completed the F6 repair from the security report. Each affected administrator page now verifies Global Admin authorization before loading page data, and every exposed service-role reader independently verifies authorization before creating its privileged client. The affected readers cover administrator users, organizations, memberships, directory users, audit settings, and audit events.

`getAuditSettings` is administrator-only. Ordinary audit-event recording uses a private settings loader so routine audit logging remains available to non-administrator application flows.

Validation passed: targeted ESLint, `npx tsc --noEmit`, admin-audit (14), admin-organization (4), and admin-user-lifecycle (23) tests. In a local development role-matrix check, ordinary HTML and RSC requests emitted a Next redirect instruction before protected data and did not contain a synthetic administrator marker; an administrator response contained that marker. Repository-wide lint remains unsuitable as a gate because it scans existing generated `.next` output and unrelated debug scripts.

Deployment: commit `39ca2f4` passed its Vercel deployment checks and was manually promoted to `forms.harbaughrealestate.com` on 2026-09-12. A manual smoke test confirmed the live site remained functional.

---

## Workstream boundary — security and Native Signing (2026-09-12)

### Security remediation — active

F1, F2/F8, F3/F4, F5, F6, F7, F9, F10, and F11 are deployed and passed their respective validation. The remaining security findings are tracked outside this repository in the private audit record; security work must remain a separate remediation stream.

### Native Signing — Stage 1 foundation in development

Stage 1 schema + private `signing-artifacts` bucket + deny-by-default browser access landed on `feat/native-signing-stage-1` and was applied only to `harbaugh-forms-dev`. Feature gate remains off. Security remediation and Signing remain separate workstreams: Signing must not weaken F1–F11 controls. Production Signing migration is not authorized by Stage 1 alone.

---

## Security remediation — F1 framework dependency update (2026-09-12)

Updated the locked Next.js release from 16.2.10 to 16.3.5 and changed the application dependency from the unpinned `latest` tag to `^16.3.5`. The regenerated lockfile also updates the related Next.js packages and their transitive runtime dependencies.

Validation passed: `npx tsc --noEmit`, the administrator-audit suite (14 tests), the TXR-1957 manifest suite (11 tests), and the production build. On 2026-09-14, a compatible lockfile refresh updated `brace-expansion`, `browserslist`, `js-yaml`, and `baseline-browser-mapping`; the current lockfile-only audit reports zero vulnerabilities. The full optimized build, TypeScript, ESLint, focused security suites, and every development security validator passed after that refresh.

Deployment: commit `adb8f07` passed its isolated Vercel deployment check and was promoted to `forms.harbaughrealestate.com` on 2026-09-12. The production deployment is `2Q4H8jfQV`; the public login page loaded successfully before promotion. Follow up with ordinary-user and administrator smoke checks using normal, non-production test accounts.

**Dependency refresh rollout:** Vercel deployment `2CMdac6EViudwyp6TgoQbHf8htiM` for commit `348d309` was Ready, its isolated login page loaded, and it was manually promoted to both production domains on 2026-09-14. The live primary domain then loaded the expected login page.

---

## Security remediation — F2/F8 trusted form publication and lifecycle evidence (2026-09-12)

**Status:** Complete in development and production.

The original secure-publish RPC was already restricted to the trusted server pathway, but a normal authenticated table update could still make an `ACTIVE + DRAFT` form `PUBLISHED`. Browser clients could also insert forged rows in `form_state_events`. The new forward-only migration removes browser write privileges and write policies from lifecycle evidence, revokes direct execution of its event-insert helper, and allows a publish transition only when the service-role-only publish operation has supplied its verified transaction actor.

Development validation used disposable records and a normal authenticated browser session. Direct publication was rejected, direct lifecycle-event insertion was rejected, the form remained DRAFT after the failed bypass, and the trusted publish operation still succeeded with a correctly attributed `FORM_PUBLISHED` event. All disposable forms, packet forms, packets, and test storage objects were cleaned up.

**Validation:** `npm run validate:secure-publish-dev`; `npm run test:secure-publish` (12); `npm run test:form-lifecycle` (47); `npx tsc --noEmit`; migration diff check.

**Production rollout:** migration `20260912150000_secure_form_lifecycle_writes.sql` applied successfully after migration-history preflight. Vercel deployment `5PgDepMTRHsDDVweqwDespBdfZK5` for commit `27d0d1b` was manually promoted to `forms.harbaughrealestate.com` on 2026-09-12. The live sign-in page loaded successfully after promotion.

**Related files:**

* `supabase/migrations/20260912150000_secure_form_lifecycle_writes.sql`
* `lib/forms/secure-publish.test.ts`
* `scripts/validate-secure-publish-dev.ts`

---

## Security remediation — F5 finalized document and published template immutability (2026-09-13)

**Status:** Complete in development and production.

The database and Storage policies now enforce the packet-form lifecycle independently of the browser. Authenticated users can create, edit, replace, or remove an annotation or generated PDF only for their active DRAFT packet form. FINAL, SIGNED, and VOID forms block those mutations. Reopening a FINAL form through the existing owner-authorized lifecycle restores normal DRAFT editing.

Published form-template source PDFs are also immutable to authenticated clients, including Global Admin browser sessions. An active DRAFT form remains editable. Privileged maintenance continues to use service-role operations rather than a browser session.

Development validation created disposable records with an authenticated browser session. It confirmed that DRAFT template and packet-document edits succeed; published-template replacement/removal, FINAL annotation changes, and FINAL generated-PDF replacement/removal leave protected content unchanged; and an intentional reopen restores DRAFT edits. Disposable records and objects are cleaned up by the validator.

**Validation:** `npm run validate:final-document-immutability-dev`; `npm run test:packet-form-lifecycle` (7); ESLint; migration diff check.

**Production rollout:** Preflight confirmed that `20260913120000` was the only pending migration and that the required helpers, table columns, policies, and private buckets were present. The migration then applied successfully to `harbaugh-forms-prod` (`eetonalyyyssvkyfdoxh`). Vercel deployment `CwPBQ82NsD8bgafXpQfZAcz7Evxv` for commit `4ee764f` was Ready, its isolated URL loaded the login page, and it was manually promoted to `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` on 2026-09-13. The live domain loaded the expected login page after promotion.

**Related files:**

* `supabase/migrations/20260913120000_enforce_final_document_immutability.sql`
* `scripts/validate-final-document-immutability-dev.ts`

---

## Security remediation — F7 packet reference ownership (2026-09-13)

**Status:** Complete in development and production.

Packets now validate property, representation-agreement, and collection references against the packet owner at the database boundary. A property or agreement must be active and owned by the packet owner. A collection must be active and either Global, owned by that user, or organization-scoped for an active membership in an active organization.

The privileged field resolver independently applies the same owner boundary to properties and representation agreements. This prevents a legacy or maintenance-created mismatched reference from being materialized into packet field instances when an administrator processes the packet.

Development validation created a disposable foreign-owned property and agreement. Authenticated attempts to attach either to Lee’s packet were rejected, and a deliberately injected legacy mismatch was ignored by the privileged resolver. The validator cleans up its packet, source rows, and temporary Auth user.

**Validation:** `npm run validate:packet-reference-ownership-dev`; `npm run test:field-instance-sync` (17); `npx tsc --noEmit`; ESLint; migration diff check.

**Production rollout:** Preflight confirmed that `20260913130000` was the only pending migration and that the required packet columns, policies, and authorization helpers were present. The migration then applied successfully to `harbaugh-forms-prod` (`eetonalyyyssvkyfdoxh`). Vercel deployment `AVBgf1WhfGBWj7mQiS1nn637GAa1` for commit `d34ab99` was Ready, its isolated URL loaded the login page, and it was manually promoted to `forms.harbaughrealestate.com` and `harbaugh-forms.vercel.app` on 2026-09-13. The live domain loaded the expected login page after promotion.

**Related files:**

* `supabase/migrations/20260913130000_enforce_packet_reference_ownership.sql`
* `lib/field-resolver.ts`
* `scripts/validate-packet-reference-ownership-dev.ts`

---

## Security remediation — F9 mandatory audit evidence (2026-09-13)

**Status:** Complete in development and production.

The ordinary audit-logging setting is no longer writable by a browser session. The administrator server action now calls a service-role-only database operation that updates the setting and inserts its mandatory `audit_logging_enabled` or `audit_logging_disabled` event in the same transaction. If the evidence insert fails, the setting change rolls back.

A database-level capability guard and restrictive browser policy provide defense in depth. The audit-settings table is server-only; authenticated browser clients cannot read or mutate it directly. The trusted operation verifies that its named actor is an active Global Admin, records the old and new values in the event metadata, and remains the only supported write path.

**Validation:** `npm run validate:audit-logging-atomic-dev` confirmed that an authenticated Lee browser session is denied a direct update, the trusted operation changes the setting and creates the matching mandatory event, and cleanup restores the original setting through that same operation. `npm run test:admin-audit` (20); `npx tsc --noEmit`; migration diff check.

**Production rollout:** Migrations `20260913140000` through `20260913190000` applied to `harbaugh-forms-prod` (`eetonalyyyssvkyfdoxh`). Vercel deployment `CwLA3RgxSaqDs5uPZj6yDZ3uubH2` for commit `8d35dbc` was Ready, passed its isolated login-page check, and was manually promoted to both production domains on 2026-09-13. The live domain loaded the expected login page after promotion.

**Operational note:** The local Supabase CLI was still linked to production when the initial migration command was run. The database migrations were therefore applied there before the intended development validation. The compatible server implementation was pushed and promoted immediately; no customer data was changed. The CLI was then relinked to development, where the complete live validation passed. Future preflights must explicitly confirm the linked project reference before any database push.

**Related files:**

* `supabase/migrations/20260913140000_make_audit_logging_changes_atomic.sql`
* `supabase/migrations/20260913180000_capability_guard_audit_setting_writes.sql`
* `supabase/migrations/20260913190000_block_browser_audit_setting_access.sql`
* `lib/audit/record.ts`
* `scripts/validate-audit-logging-atomic-dev.ts`

---

## Security remediation — F10 organization-scoped brokerage settings (2026-09-13)

**Status:** Complete in development and production.

The active brokerage profile is now assigned to **Davey Goosmann Realty**. The database permits a browser user to read brokerage settings only when they hold an active membership in that organization; Global Admin access remains available for administration. Each active organization can have only one active brokerage profile.

The Settings page resolves the signed-in user’s primary organization before loading or saving its profile. Packet field resolution resolves brokerage values from the packet owner’s active primary organization, rather than from the administrator or other viewer opening the packet. A packet owned by an organization with no brokerage profile receives blank brokerage values.

**Development validation:** `npm run validate:brokerage-settings-organization-dev` created and removed a temporary ordinary user and packet. It verified that a New Test Org member could not read Davey Goosmann Realty’s profile, that the same user could read it only after becoming a Davey member, and that packet resolution followed the packet owner’s organization. `npx tsc --noEmit --incremental false`, ESLint, the organization-admin tests, and migration diff checks passed.

**Production rollout:** Preflight confirmed the single active Davey Goosmann Realty organization and one active legacy brokerage profile. Migration `20260913200000_scope_brokerage_settings_to_organization.sql` then applied successfully to `harbaugh-forms-prod` (`eetonalyyyssvkyfdoxh`), assigning that profile to Davey Goosmann Realty. Vercel deployment `Buf16cJ567deHtzvuiEZ1kan4NqJ` for commit `eb98228` was Ready, its isolated login page loaded, and it was manually promoted to both production domains on 2026-09-13. The live primary domain loaded the expected login page after promotion.

**Related files:**

* `supabase/migrations/20260913200000_scope_brokerage_settings_to_organization.sql`
* `components/settings/settings-page.tsx`
* `lib/field-resolver.ts`
* `lib/types/brokerage-settings.ts`
* `scripts/validate-brokerage-settings-organization-dev.ts`

---

## Security remediation — F11 authentication redirect validation (2026-09-14)

**Status:** Complete in development and production.

Authentication confirmation now rejects control characters and their encoded forms before handling a caller-supplied `next` destination. It parses accepted values against a fixed internal origin, requires that exact origin, and returns only the normalized internal pathname, query, and fragment. This closes the tab-character normalization path that could otherwise turn a relative-looking destination into an external redirect after a valid magic-link, invite, or recovery flow.

**Validation:** `npm run test:auth-confirm` (30), including a completed valid magic-link flow containing the reproduced tab payload; `npx tsc --noEmit --incremental false`; ESLint; and diff checks all passed.

**Production rollout:** Vercel deployment `13qMk1swTYk1zipwj4x1ujsH79EL` for commit `4e7fb74` was Ready, its isolated login page loaded, and it was manually promoted to both production domains on 2026-09-14. The live primary domain loaded the expected login page after promotion.

**Related files:**

* `lib/auth/email-otp.ts`
* `lib/auth/auth-confirm.test.ts`

---

## Security verification — Phase 2 development regression pass (2026-09-14)

**Status:** Complete for the targeted remediation boundaries. No application behavior or production database state changed in this verification pass.

Development-only runtime validators confirmed the trusted publication and lifecycle boundary (F2/F8), account-state enforcement (F3/F4), finalized-document and published-template immutability (F5), packet-reference isolation (F7), mandatory audit evidence (F9), and brokerage organization isolation (F10). Auth-confirmation regression tests confirmed F11. Each remote validator targets only `harbaugh-forms-dev` and removes its disposable records.

The account-state validator now verifies that an active account has its intended access, while forced-password and disabled sessions cannot read or alter their own packet. It also verifies that an inactive organization loses its membership authorization predicate.

**Validation:** `npm run validate:secure-publish-dev`; `npm run validate:account-state-dev`; `npm run validate:final-document-immutability-dev`; `npm run validate:packet-reference-ownership-dev`; `npm run validate:audit-logging-atomic-dev`; `npm run validate:brokerage-settings-organization-dev`; `npm run test:auth-confirm` (30); `npm run test:auth-bootstrap` (7); `npm run test:admin-invite` (37); `npm run test:admin-orgs` (4); `npm run test:admin-audit` (20); `npx tsc --noEmit --incremental false`; and ESLint all passed.

**Next verification:** Run a safe authenticated DAST pass against development with ordinary, disabled, inactive-organization, administrator, and Global Admin sessions after Native Signing implementation begins and before its production rollout (see private `security.md` R11). Until then, every Signatures implementation stage must re-run the applicable F1–F11 regression matrix and add tests for any new Signing security boundary it introduces.

**Related files:**

* `scripts/validate-account-state-dev.ts`
