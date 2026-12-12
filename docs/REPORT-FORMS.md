# Rent reports and application reports: forms and moderation

Both are anonymous: no account, no exact address, no free text published. Collected from Phase 1, shown from Phase 2.

## Rent report (房租晒单)

| Field | Values | Why |
| --- | --- | --- |
| City | Outings cities | Grouping |
| Postcode | 5 digits | Area, never the street |
| Size band | <30, 30-45, 45-60, 60-80, 80-100, >100 m2 | Not exact, so a flat cannot be identified |
| Furnished | yes / no | Furnished vs unfurnished gap |
| Rent type | net cold / all-in | Comparable to Mietspiegel or not |
| Rent | EUR per month | The number |
| Year moved in | 2015-now | Old vs new contracts |
| Time-limited contract | yes / no | Temporary flats |
| Language of the reporter | zh / en / de (from the page) | Shows the newcomer gap |

## Application report (找房经验)

| Field | Values |
| --- | --- |
| City | Outings cities |
| Channel that worked | portal, state-owned company, cooperative, sublet/Nachmieter, employer/relocation, friends, other |
| Applications sent | 1-5, 6-20, 21-50, 51-100, >100 |
| Weeks searching | 0-4, 5-12, 13-26, >26 |
| Papers asked for | checklist: payslips, SCHUFA, no-rent-debt letter, work contract, residence permit, guarantor, deposit guarantee |
| Had SCHUFA | yes / no / not asked |

## Moderation and display

- Stored in a private R2 object per day (EU bucket), written by the Worker; no IP addresses kept.
- Rate limit per IP hash per day; drop rents outside 3 x the city median per m2 band.
- A moderator queue like Outings; published numbers are aggregates only.
- Show a postcode (rent) or city (applications) only from 10 accepted reports; show median and middle 50%.
- Privacy page section in zh/en/de before the form goes live.
