# State legislator roster rollover

Use the General Court's active roster as the long-term source of truth.
A winner may not have taken office, and an appointment or vacancy may not
be reflected in election results.

## Interim 2027–2028 roster

While the General Court feed is stale, the verified 2026 general-election
winners are the interim roster. The December 10 import added 424 roles for
session year 2027 with source `2026_official_general_election_interim`, retired
the previous roles without deleting them, and synchronized
`d1_people.is_current_legislator`. It did not change the legacy roster,
`is_2026_legislator`, candidate outcomes or vote totals. The import manifest
is retained separately in the workspace audit folder.

Current roster lookups use the active state role; the legacy roster is still
used for existing identity joins and matching contact metadata. When the
Court refreshes, compare its roster with the interim roles before promoting
changes. Add verified Court identifiers to new members' existing profiles.

1. Validate the synced General Court roster in staging before refreshing
   production `d1_legislators`; identity joins still read that table.
2. Open **Admin → More tools → Legislator roster check** in the environment
   containing the candidate roster snapshot and the existing people/role data.
   Confirm the upstream refresh date, effective term, and any reported
   vacancies independently. The source table does not record a term year.
3. Resolve unmatched and conflicting identities before promotion. Reuse
   existing people and slugs; use candidate names and election records as
   review evidence, never as automatic identity or service matches.
4. Reconcile the canonical role rows for the approved session and update
   current-person flags together. Preserve past roles, candidate records,
   profile links, and vote history. Use a recovery bookmark and verify chamber
   and district totals, public people profiles, address lookup, and embeds afterward.

The roster check only reads data. It neither stages a roster nor promotes it.
