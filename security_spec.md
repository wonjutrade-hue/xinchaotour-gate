# Security Specification (Firestore Persistent Analytics)

## 1. Data Invariants
1. **Default Deny**: Every unlisted path (including `/test/connection` and any future collection) is strictly denied for all reads and writes.
2. **Global Counter Integrity**: Only `/analytics_totals/global` can be created or read. On creation, every counter is bounded to `0` or `1`, `updatedAt == request.time`, and `lastSessionKey` must reference a freshly created `/analytics_sessions/{sessionKey}` document in the same atomic transaction.
3. **Daily Counter Integrity**: `/analytics_daily/{dateId}` requires `dateId` to match `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`, `date == dateId` (immutable), `updatedAt == request.time`, and `lastSessionKey` prefixed by `dateId`.
4. **Atomic Unique-Visitor Counting**: Public `uv` / `totalUV` increments are strictly `+1` and only succeed when a brand-new `/analytics_sessions/{sessionKey}` document (`!exists(...) && existsAfter(...)`) is created in the same transaction.
5. **Monotonic Public Updates**: Non-admin clients can never decrement counters, jump by more than `+1`, alter `date`, or introduce extra shadow fields.
6. **Immutable Sessions & Events**: `/analytics_sessions/{sessionKey}` and `/analytics_events/{eventId}` reject all `update` calls. Only verified admins may delete them.
7. **No PII & Strict Admin Read**: `/analytics_events` stores zero IP addresses, emails, or phone numbers, and denies `get`/`list` to everyone except verified admins (`email_verified == true` matching `wonjutrade@hanmail.net` or existing `/admins/{uid}`).
8. **Zero Self-Escalation**: Clients cannot create, update, or delete `/admins/{uid}` documents.

## 2. The "Dirty Dozen" Attack Payloads
1. **Counter Inflation on Create** (`analytics_totals/global`): `{ totalUV: 999999, totalPV: 0, totalKakaoClicks: 0, totalPhoneClicks: 0, totalInquiries: 0, lastSessionKey: "2026-12-27_usr-a1", updatedAt: serverTime }` -> `PERMISSION_DENIED` (initial counters must be 0 or 1).
2. **Counter Inflation on Update** (`analytics_totals/global`): `{ totalUV: oldUV + 10 }` -> `PERMISSION_DENIED` (delta must be 0 or 1).
3. **Counter Decrement Attack** (`analytics_daily/2026-12-27`): `{ uv: 0, pv: 0 }` as anonymous visitor -> `PERMISSION_DENIED` (only admin may reset).
4. **Replay Session UV Boost** (`analytics_daily/2026-12-27`): increment `uv` with an already-existing `lastSessionKey` -> `PERMISSION_DENIED` (`!exists(...)` fails).
5. **Orphaned UV Increment Without Session Doc** (`analytics_totals/global`): increment `totalUV` without creating `/analytics_sessions/{lastSessionKey}` -> `PERMISSION_DENIED` (`existsAfter(...)` fails).
6. **Shadow Field Injection** (`analytics_events/{id}`): valid event fields + `{ isAdmin: true }` -> `PERMISSION_DENIED` (`hasOnly` rejects ghost key).
7. **Forged Timestamp** (`analytics_sessions/{key}`): `{ createdAt: Timestamp.fromMillis(1000) }` -> `PERMISSION_DENIED` (`createdAt == request.time` fails).
8. **Path ID Poisoning** (`analytics_daily/not-a-date-or-1kb-string`): write to malformed `dateId` -> `PERMISSION_DENIED` (`isValidDateId` fails).
9. **Immutable Date Tampering** (`analytics_daily/2026-12-27`): update `date` to `"2026-12-28"` -> `PERMISSION_DENIED` (`incoming().date == existing().date`).
10. **Unverified Admin Email Spoof** (`analytics_events`): `request.auth.token.email == "wonjutrade@hanmail.net"` with `email_verified: false` -> `PERMISSION_DENIED`.
11. **Session Listing / Scraping** (`analytics_sessions`): `list` query by any user -> `PERMISSION_DENIED` (`allow list: if false`).
12. **Self-Assigned Admin Escalation** (`admins/{uid}`): create `{ role: "admin", email: "attacker@example.com", createdAt: serverTime }` -> `PERMISSION_DENIED`.
