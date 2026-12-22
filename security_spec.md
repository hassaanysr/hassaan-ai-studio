# Firestore Security Specification

## 1. Data Invariants
- Only the verified site owner (`request.auth.token.email == "hassaan.ysr@gmail.com"` and `request.auth.token.email_verified == true`) may create, update, or delete any document in `/site_content/{sectionId}` or `/site_media/{mediaId}`.
- Document IDs in `/site_content/{sectionId}` must strictly belong to the allowed section set (`profile`, `projects`, `services`, `credentials`, `partners`, `siteConfig`) and match `^[a-zA-Z0-9_\\-]+$`.
- Every `/site_content/{sectionId}` write must contain strictly `['section', 'data', 'updatedAt']`, `section == sectionId`, `updatedAt == request.time`, and `data` must be either a `map` (for `profile`, `credentials`, `partners`, `siteConfig`) or a `list` (for `projects`, `services`) bounded in size.
- Every `/site_media/{mediaId}` write must contain strictly `['id', 'kind', 'dataUrl', 'updatedAt']`, `id == mediaId`, `kind` in `['image', 'pdf']`, bounded `dataUrl` matching `data:image/(jpeg|jpg|png|webp);base64,...` or `data:application/pdf;base64,...`, and `updatedAt == request.time`.
- Public visitors may read individual published content sections (`allow get: if isValidSectionId(sectionId)`), bounded list queries on `site_content`, and individual referenced media assets (`allow get: if isValidId(mediaId)`). Listing `/site_media` is restricted to the site owner. All other collections/paths are denied by default.

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/site_content/profile` or `/site_media/asset_1`.
2. Signed-in non-owner user writing to `/site_content/profile` or `/site_media/asset_1`.
3. Owner email with `email_verified: false` writing to `/site_content/profile`.
4. Shadow field injection (`isVerified: true`) on create or update.
5. Invalid document ID (`/site_content/unknown_section`) write.
6. Mismatched `section` / `id` field written at `/site_content/profile` or `/site_media/asset_1`.
7. Client-forged timestamp (`updatedAt` != `request.time`).
8. Invalid `data` type (`data: "malicious string"` on `/site_content/profile`) or non-image/PDF `dataUrl` (`text/html` XSS payload) in `/site_media`.
9. Missing required key (`updatedAt` omitted) on write.
10. Unbounded list poisoning (`projects` list > 100 items) or oversized media blob (> 920 KB).
11. Arbitrary collection write (`/users/attacker`) or public `list` on `/site_media`.
12. Delete attempt by non-owner on `/site_content/profile` or `/site_media/asset_1`.
