# User manual — v1.0.0

## First use
Open index.html or the published Pages link. The first visit loads fictional records dated relative to the device calendar. The top location selector filters the dashboard, all module tables and CSV exports. Choose All locations for a combined view. Click Data & settings > Clear all records to begin a blank workspace (after optional backup).

## Daily workflow
1. **Locations:** Add each office, factory, branch or warehouse. Name must be unique. A location cannot be deleted while records refer to it.
2. **Assets:** Add equipment, unique asset code, category and status. Enter optional purchase date and INR value. Linked maintenance records prevent deletion or location change until unlinked.
3. **Preventive maintenance:** Add task, location, responsible person, date, frequency and optionally choose an asset from that site. Update status as work progresses. After completion, create a new task for the next cycle or edit the next due date/status; recurrence is not automatic.
4. **Vendors:** Store provider name, site, category, contact and status. Add vendors before linking them to AMC contracts. One record is site-specific. A vendor linked to AMC cannot be deleted or moved until unlinked.
5. **AMC contracts:** Enter service, optional vendor, start/expiry, value and status. Use the expiry date for renewals.
6. **Complaints:** Record issue, priority, reported date, assignment and target resolution date. Change status to resolved or closed when finished.
7. **Inspections:** Select a planned inspection date, inspector and six generic checklist items. Mark complete only after all items are checked; record deficiencies in notes. This checklist is not a regulatory certificate.
8. **Budget & expenses:** Record the month, planned amount and actual spend in INR. Use one row per planned expense line; avoid recording the plan twice. Dashboard displays current calendar month; the filtered table shows totals for every matching row.
9. **Statutory compliance:** Enter your own certificate/obligation, responsible person, authority/reference and renewal or review date. Configure requirements based on applicable rules. Compliant items still appear as expiry reminders within 30 days.

## Navigation and record actions
Use the sidebar or mobile menu. Search matches visible and non-visible descriptive fields. The status or period filter narrows records, and due filters include overdue and upcoming within 30 days. Tables paginate 25 records per page. Edit opens the record; Delete requests confirmation. Locations, assets and vendor relationships prevent orphaned references. Dashboard includes the first seven urgent upcoming or overdue records; open relevant modules to see all.
The month and dates are device-local. Overdue means before today's date and not completed/closed (compliant items still carry renewal dates). Due soon means today through 30 days ahead.

## Backup and export
Use Backup (top bar) or Data & settings > Download JSON backup. Store the file securely. To restore, choose a toolkit version 1 JSON backup and confirm replacement; invalid files are rejected. Export CSV from each module, respecting selected location, search and filter, with all matching pages. Spreadsheet text is escaped and formula-like cells receive a leading apostrophe. CSV is a report, not an import format. Use JSON for restoring.
 
## Operational limits
No login, shared multi-user database, automatic email/SMS reminders, legal certification, audit trail, cloud sync or automatic recurrence. Use one browser tab; keep regularly dated backups. Do not publish private data. For local use prefer localhost or HTTPS. See SECURITY.md.
