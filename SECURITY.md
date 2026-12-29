# Security and operating limitations

The application has no backend or telemetry. It uses browser storage for operational data and serves static source files. Hosting providers may log website requests. LocalStorage and downloaded CSV/JSON are **not encrypted by this app** and can be accessed by other users of the same browser profile or scripts with the same origin. GitHub Pages projects on the same user domain share an origin, so do not use this release for sensitive records. Use a dedicated origin/profile for non-sensitive evaluation and retain backups outside the browser.

- No sign-in, roles, shared database, access control, external notifications, tamper-evident audit log, attachment or encryption features.
- Records are overwritten when edited; backups replace the entire workspace. Simultaneous tabs are not supported; reload when another tab changes data.
- Private browsing, storage quotas, browser resets, clearing site data and different origins/devices can cause lost or separate data. File URL storage behavior varies by browser. Prefer HTTPS or localhost.
- Compliance fields are user-entered reminders, not rules, certification or legal advice. A status of Compliant is not verified. Check applicable obligations with competent personnel; this tool does not certify safety.
- AMC and maintenance cycles are manually entered and updated; no automatic recurring task generation. An inspection checklist is a generic operational aid, not a safety certification.
- CSV export contains currently filtered records; formula-like values are prefixed with an apostrophe. JSON is the only supported restore format. CSV exports and backups may contain sensitive information; never upload actual records to GitHub.
- Budget values are simple planned/actual sums, not financial records; do not substitute them for accounting controls.
- Restore checks supported fields, data types, dates, IDs, references and basic business rules. Maximum imported file size is 20 MB, with a 20,000-record cap per collection; practical storage capacity is usually much smaller.
- Service worker caches initial app files after the first successful secure load; offline operation is best effort and does not provide data redundancy. On update, close all toolkit tabs, reopen online, and verify the displayed version. Make a backup first.
- No independent security audit or enterprise deployment validation has been performed.

Report security concerns privately to the maintainer through GitHub private vulnerability reporting if enabled. Otherwise open a non-sensitive issue asking for a private contact method; never post exploit details or real records.
