# Phase 0: licences and reuse terms

Checked 2026-12-12 (AL-10). "OK" means Allo Home may use it; "Ask" means L sends a request first.

| Data | Use in Allo Home | Terms found | Status |
| --- | --- | --- | --- |
| Berlin street location classes (Wohnlagen einfach / mittel / gut) | Rent check: location class per address | 2024 dataset on the Berlin geoportal: Datenlizenz Deutschland Zero 2.0, no access limits ([record](https://gdi.berlin.de/geonetwork/srv/api/records/2a217be7-80b0-4302-a460-136c638cdd14)). The 2026 record was not found yet; the Senate says every address was reclassified for 2026 ([press release](https://www.berlin.de/sen/sbw/presse/pressemeldungen/pressemitteilung.1674998.php)) | OK once the 2026 dataset is published; until then link to the official address lookup |
| Berlin Mietspiegel 2026 table (ranges per row, feature points) | Rent check: reference range | No open licence found. Some cities state their Mietspiegel is protected and for own use only; whether a Mietspiegel is a free official work (Section 5 UrhG) is not settled | Ask: written OK from the Senate (SenSBW) to compute ranges from the table, with credit. Fallback: show only rules + link to the official calculator |
| inberlinwohnen.de (7 state-owned companies' listings) | Decision 8: new-listing alerts | Terms section 7: no downloading, screenshots, republication or building a database without prior written consent ([terms](https://www.inberlinwohnen.de/nutzungsbedingungen)) | Not allowed. Link to their own free "persönlicher Wohnungsfinder" (needs registration) instead. Asking each company for consent is possible but not planned |
| OpenStreetMap | Address index, Kitas, stops (Phase 2) | ODbL, credit required | OK |
| WBS rules (Berlin) | Where-to-find-a-flat page | Public law and the official service page ([service.berlin.de](https://service.berlin.de/dienstleistung/120671/)) | OK (facts, linked) |

## Facts collected for the rent check (Berlin)

- Mietspiegel 2026 published and in force 28 May 2026, reference date 1 September 2025; qualified Mietspiegel (Section 558d BGB).
- Median net cold rent 7.71 EUR/m2 (2024: 7.21).
- Addresses: 29.4% simple, 49.9% middle, 20.7% good location.
- Method documentation: https://mietspiegel.berlin.de/wp-content/uploads/2026/07/260707-Mietspiegeldokumentation-Berlin-2026.pdf

## Notes

- ssl.stadtentwicklung.berlin.de (Senate WBS income limits) cannot be reached from this cloud session; the limits must be copied from there by hand or after the host is allowed.
